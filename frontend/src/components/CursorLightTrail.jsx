import React, { useEffect, useRef } from 'react';

/**
 * Smooth glowing prism light trail that follows the user's mouse cursor on laptop/desktop.
 * Automatically skips rendering on coarse-pointer (touch-only) devices.
 */
export default function CursorLightTrail() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const points = [];
    const MAX_POINTS = 26;
    const mouse = { x: -200, y: -200, active: false };
    const smooth = { x: -200, y: -200 };

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!mouse.active) {
        smooth.x = mouse.x;
        smooth.y = mouse.y;
        mouse.active = true;
      }
    };

    const onMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    let rafId;
    let hue = 18;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (mouse.active) {
        smooth.x += (mouse.x - smooth.x) * 0.28;
        smooth.y += (mouse.y - smooth.y) * 0.28;
        points.push({ x: smooth.x, y: smooth.y, alpha: 1 });
        if (points.length > MAX_POINTS) points.shift();
      } else if (points.length > 0) {
        points.shift();
      }

      hue = (hue + 0.6) % 360;

      // Soft ambient prism glow at cursor tip
      if (mouse.active && points.length > 0) {
        const head = points[points.length - 1];
        const grad = ctx.createRadialGradient(head.x, head.y, 2, head.x, head.y, 56);
        grad.addColorStop(0, 'rgba(251, 113, 59, 0.24)');
        grad.addColorStop(0.5, 'rgba(168, 85, 247, 0.11)');
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(head.x, head.y, 56, 0, Math.PI * 2);
        ctx.fill();
      }

      // Silky fading light ribbon
      if (points.length > 2) {
        for (let i = 1; i < points.length; i++) {
          const p0 = points[i - 1];
          const p1 = points[i];
          const t = i / points.length;

          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = `hsla(${(22 + i * 7) % 360}, 92%, 64%, ${t * 0.55})`;
          ctx.lineWidth = t * 10;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.stroke();
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 9999,
      }}
    />
  );
}
