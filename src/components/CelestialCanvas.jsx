import React, { useEffect, useRef } from 'react';

export default function CelestialCanvas({ starlightBoost = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initStars();
    };

    window.addEventListener('resize', handleResize);

    // Mouse interactive coordinates
    let mouse = { x: width / 2, y: height / 2, targetX: width / 2, targetY: height / 2 };

    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Star collection
    let stars = [];
    const starCount = Math.min(180, Math.floor((width * height) / 9000));

    // Constellations lines: connect nearby stars
    const maxLineDist = 130;

    const initStars = () => {
      stars = [];
      const colors = ['#E0E6ED', '#E6C280', '#48CAE4', '#F7E4B6', '#B38043'];
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 1.6 + 0.4,
          baseAlpha: Math.random() * 0.7 + 0.2,
          alpha: Math.random() * 0.7 + 0.2,
          twinkleSpeed: (Math.random() * 0.02 + 0.005) * (Math.random() > 0.5 ? 1 : -1),
          vx: (Math.random() - 0.5) * 0.2,
          vy: (Math.random() - 0.5) * 0.2,
          color: colors[Math.floor(Math.random() * colors.length)],
          isConstellation: Math.random() > 0.45
        });
      }
    };

    initStars();

    // Shooting stars
    let shootingStars = [];
    const spawnShootingStar = () => {
      if (Math.random() < 0.015 && shootingStars.length < 3) {
        shootingStars.push({
          x: Math.random() * width * 0.8,
          y: Math.random() * height * 0.4,
          len: Math.random() * 80 + 50,
          speed: Math.random() * 6 + 7,
          angle: Math.PI / 4 + (Math.random() - 0.5) * 0.3,
          alpha: 1,
          color: Math.random() > 0.5 ? '#E6C280' : '#48CAE4'
        });
      }
    };

    const render = () => {
      // Smooth mouse interpolation for subtle parallax
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      const parallaxX = (mouse.x - width / 2) * 0.025;
      const parallaxY = (mouse.y - height / 2) * 0.025;

      ctx.clearRect(0, 0, width, height);

      // Deep celestial radial background gradients
      const radialGrad = ctx.createRadialGradient(
        width * 0.5 + parallaxX * 2,
        height * 0.3 + parallaxY * 2,
        50,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.85
      );
      radialGrad.addColorStop(0, '#0F1D38');
      radialGrad.addColorStop(0.45, '#0B132B');
      radialGrad.addColorStop(1, '#050811');
      ctx.fillStyle = radialGrad;
      ctx.fillRect(0, 0, width, height);

      // Celestial Lumos Cyan Nebula highlight
      const lumosGrad = ctx.createRadialGradient(
        width * 0.85 + parallaxX * 3,
        height * 0.2 + parallaxY * 3,
        10,
        width * 0.85,
        height * 0.2,
        width * 0.4
      );
      lumosGrad.addColorStop(0, starlightBoost ? 'rgba(72, 202, 228, 0.12)' : 'rgba(72, 202, 228, 0.06)');
      lumosGrad.addColorStop(1, 'rgba(11, 19, 43, 0)');
      ctx.fillStyle = lumosGrad;
      ctx.fillRect(0, 0, width, height);

      // Constellation connections
      ctx.lineWidth = 0.5;
      for (let i = 0; i < stars.length; i++) {
        if (!stars[i].isConstellation) continue;
        for (let j = i + 1; j < stars.length; j++) {
          if (!stars[j].isConstellation) continue;
          const dx = stars[i].x - stars[j].x;
          const dy = stars[i].y - stars[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxLineDist) {
            const alpha = (1 - dist / maxLineDist) * 0.16 * (starlightBoost ? 1.6 : 1);
            ctx.strokeStyle = `rgba(230, 194, 128, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(stars[i].x + parallaxX, stars[i].y + parallaxY);
            ctx.lineTo(stars[j].x + parallaxX, stars[j].y + parallaxY);
            ctx.stroke();
          }
        }
      }

      // Draw and update stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];

        // Twinkle
        s.alpha += s.twinkleSpeed;
        if (s.alpha > 0.95 || s.alpha < 0.15) {
          s.twinkleSpeed = -s.twinkleSpeed;
        }

        // Float
        s.x += s.vx;
        s.y += s.vy;
        if (s.x < 0) s.x = width;
        if (s.x > width) s.x = 0;
        if (s.y < 0) s.y = height;
        if (s.y > height) s.y = 0;

        const renderX = s.x + parallaxX * (s.radius > 1.2 ? 1.4 : 0.8);
        const renderY = s.y + parallaxY * (s.radius > 1.2 ? 1.4 : 0.8);

        ctx.save();
        ctx.globalAlpha = Math.min(1, s.alpha * (starlightBoost ? 1.35 : 1));
        ctx.fillStyle = s.color;
        ctx.shadowColor = s.color;
        ctx.shadowBlur = s.radius > 1.2 ? 8 : 4;

        ctx.beginPath();
        ctx.arc(renderX, renderY, s.radius * (starlightBoost ? 1.2 : 1), 0, Math.PI * 2);
        ctx.fill();

        // Extra twinkle cross on brightest stars
        if (s.radius > 1.4 && s.alpha > 0.7) {
          ctx.strokeStyle = s.color;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(renderX - 4, renderY);
          ctx.lineTo(renderX + 4, renderY);
          ctx.moveTo(renderX, renderY - 4);
          ctx.lineTo(renderX, renderY + 4);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Draw shooting stars
      spawnShootingStar();
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const ss = shootingStars[i];
        ss.x += Math.cos(ss.angle) * ss.speed;
        ss.y += Math.sin(ss.angle) * ss.speed;
        ss.alpha -= 0.02;

        if (ss.alpha <= 0 || ss.x > width || ss.y > height) {
          shootingStars.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = ss.alpha;
        const tailX = ss.x - Math.cos(ss.angle) * ss.len;
        const tailY = ss.y - Math.sin(ss.angle) * ss.len;

        const grad = ctx.createLinearGradient(tailX, tailY, ss.x, ss.y);
        grad.addColorStop(0, 'rgba(230, 194, 128, 0)');
        grad.addColorStop(0.7, ss.color);
        grad.addColorStop(1, '#FFF');

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(ss.x, ss.y);
        ctx.stroke();

        ctx.fillStyle = '#FFF';
        ctx.shadowColor = ss.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(ss.x, ss.y, 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [starlightBoost]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.95 }}
    />
  );
}
