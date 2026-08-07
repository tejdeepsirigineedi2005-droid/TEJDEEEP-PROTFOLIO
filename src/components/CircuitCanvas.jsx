import React, { useEffect, useRef } from 'react';

const CircuitCanvas = () => {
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
    };

    window.addEventListener('resize', handleResize);

    // Mouse interactive tracking
    let mouse = { x: width / 2, y: height / 2, radius: 150 };
    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Particle nodes
    const particleCount = Math.min(Math.floor(width / 18), 70);
    const particles = [];
    const colors = ['#3b82f6', '#8b5cf6', '#06b6d4', '#7c3aed'];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        radius: Math.random() * 2 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.5 + 0.3,
        pulse: Math.random() * 0.02 + 0.005,
        isLogicGate: Math.random() > 0.7
      });
    }

    // Circuit grid traces
    const gridLines = [];
    const gridSpacing = 80;
    for (let x = 0; x < width; x += gridSpacing) {
      gridLines.push({ type: 'v', pos: x });
    }
    for (let y = 0; y < height; y += gridSpacing) {
      gridLines.push({ type: 'h', pos: y });
    }

    // Render loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw faint cyber grid background
      ctx.strokeStyle = 'rgba(99, 102, 241, 0.04)';
      ctx.lineWidth = 1;
      gridLines.forEach(line => {
        ctx.beginPath();
        if (line.type === 'v') {
          ctx.moveTo(line.pos, 0);
          ctx.lineTo(line.pos, height);
        } else {
          ctx.moveTo(0, line.pos);
          ctx.lineTo(width, line.pos);
        }
        ctx.stroke();
      });

      // Update & render particles & connections
      particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        p.alpha += Math.sin(Date.now() * 0.003 + idx) * 0.005;
        p.alpha = Math.max(0.2, Math.min(0.8, p.alpha));

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Draw logic gate square nodes for VLSI feel
        if (p.isLogicGate) {
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 1;
          ctx.strokeRect(p.x - 4, p.y - 4, 8, 8);
        }

        // Mouse interaction line
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < mouse.radius) {
          const force = (1 - dist / mouse.radius);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = '#06b6d4';
          ctx.globalAlpha = force * 0.35;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }

        // Inter-particle PCB circuit connections
        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const pdx = p2.x - p.x;
          const pdy = p2.y - p.y;
          const pdist = Math.sqrt(pdx * pdx + pdy * pdy);

          if (pdist < 130) {
            ctx.beginPath();
            // PCB-style right-angle trace routing
            if (idx % 2 === 0) {
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p.y);
              ctx.lineTo(p2.x, p2.y);
            } else {
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p.x, p2.y);
              ctx.lineTo(p2.x, p2.y);
            }
            const alpha = (1 - pdist / 130) * 0.2;
            ctx.strokeStyle = p.color;
            ctx.globalAlpha = alpha;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      });

      ctx.globalAlpha = 1.0;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.85 }}
    />
  );
};

export default CircuitCanvas;
