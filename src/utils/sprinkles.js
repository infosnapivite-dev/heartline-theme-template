/**
 * Minimal Luxury Wedding Sprinkle Particle Emitter
 * Renders delicate golden starlets, glowing micro-dots, and pearl stardust
 * behind the gliding heart on HTML5 Canvas.
 */

export function createSprinkleEmitter(canvas) {
  if (!canvas) return null;

  let ctx = canvas.getContext('2d');
  let particles = [];
  let animId = null;
  let isEmitting = false;
  let width = 0;
  let height = 0;

  const COLORS = ['#C5A059', '#F8E8C8', '#D4AF37', '#FAF7F5', '#8E1520', '#E5C178'];

  function resize() {
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width || canvas.clientWidth || 400;
    height = rect.height || canvas.clientHeight || 800;

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);

    ctx = canvas.getContext('2d');
    ctx.resetTransform?.();
    ctx.scale(dpr, dpr);
  }

  resize();

  function drawStar(c, x, y, r, rotation, color, alpha) {
    c.save();
    c.translate(x, y);
    c.rotate(rotation);
    c.fillStyle = color;
    c.globalAlpha = Math.max(0, Math.min(1, alpha));
    c.beginPath();
    const innerR = r * 0.26;
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI) / 4;
      const dist = i % 2 === 0 ? r : innerR;
      const px = Math.cos(angle) * dist;
      const py = Math.sin(angle) * dist;
      if (i === 0) c.moveTo(px, py);
      else c.lineTo(px, py);
    }
    c.closePath();
    c.fill();
    c.restore();
  }

  function drawDot(c, x, y, r, color, alpha) {
    c.save();
    c.fillStyle = color;
    c.globalAlpha = Math.max(0, Math.min(1, alpha));
    c.beginPath();
    c.arc(x, y, Math.max(0.5, r), 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  function loop() {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life++;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.spin;
      p.vx *= 0.97;
      p.vy *= 0.97;

      const progress = p.life / p.maxLife;
      if (progress >= 1) {
        particles.splice(i, 1);
        continue;
      }

      // Elegant fadeIn then graceful fadeOut
      const alpha = progress < 0.15 ? (progress / 0.15) * 0.95 : (1 - progress) * 0.95;
      const scale = progress < 0.2 ? progress / 0.2 : 1 - (progress - 0.2) * 0.7;
      const currentSize = Math.max(0.6, p.size * scale);

      if (p.isStar) {
        drawStar(ctx, p.x, p.y, currentSize * 1.5, p.rotation, p.color, alpha);
      } else {
        drawDot(ctx, p.x, p.y, currentSize, p.color, alpha);
      }
    }

    if (particles.length > 0 || isEmitting) {
      animId = requestAnimationFrame(loop);
    } else {
      animId = null;
    }
  }

  function emit(x, y, count = 2) {
    if (x === undefined || y === undefined || Number.isNaN(x) || Number.isNaN(y)) return;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.4 + Math.random() * 0.9;
      const isStar = Math.random() > 0.45;

      particles.push({
        x: x + (Math.random() - 0.5) * 6,
        y: y + (Math.random() - 0.5) * 6,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.25, // gentle upward buoyant drift
        size: isStar ? 2.4 + Math.random() * 2.2 : 1.2 + Math.random() * 2.0,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        isStar,
        rotation: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.12,
        life: 0,
        maxLife: 26 + Math.floor(Math.random() * 20), // ~0.5s - 0.75s
      });
    }

    // Limit active particles to preserve luxury minimalism
    if (particles.length > 60) {
      particles.splice(0, particles.length - 60);
    }

    if (!animId) {
      animId = requestAnimationFrame(loop);
    }
  }

  function start() {
    isEmitting = true;
    if (!animId) animId = requestAnimationFrame(loop);
  }

  function stop() {
    isEmitting = false;
  }

  function destroy() {
    isEmitting = false;
    if (animId) cancelAnimationFrame(animId);
    animId = null;
    particles = [];
  }

  return {
    resize,
    emit,
    start,
    stop,
    destroy,
  };
}
