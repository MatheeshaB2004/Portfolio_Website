import React, { useEffect, useRef } from 'react';

interface ParticleBackgroundProps {
  darkMode: boolean;
}

interface Star {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  radius: number;
  opacity: number;
  baseOpacity: number;
  twinkleSpeed: number;
  twinkleOffset: number;
  color: string;         // RGB string
  parallaxFactor: number; // 0.3 = far/slow, 1.5 = near/fast
  layer: 'near' | 'far';
}

interface NebulaBlob {
  x: number;
  y: number;
  r: number;
  color: string;         // RGBA string
  vx: number;
  vy: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  opacity: number;
  life: number;
  width: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  opacity: number;
}

// ── STAR COLOR PALETTE ─────────────────────────────────────────────────────
// Mimics real stellar spectral classes
const STAR_COLORS = [
  '255, 255, 255',     // O/B — pure white hot (most common)
  '255, 255, 255',
  '255, 255, 255',
  '200, 220, 255',     // B — pale blue-white
  '200, 220, 255',
  '180, 200, 255',     // A — cool blue-white
  '255, 248, 200',     // G — warm yellow (solar-type)
  '255, 230, 160',     // G/K — amber yellow
  '255, 200, 120',     // K — orange
  '220, 210, 255',     // M giant — pale violet glow
  '255, 180, 100',     // M — dim red-orange
];

// ── NEBULA PALETTE ─────────────────────────────────────────────────────────
const NEBULA_COLORS = [
  'rgba(88,  28, 135, 0.055)',  // deep purple
  'rgba(30,  58, 138, 0.050)',  // cosmic blue
  'rgba(109, 40, 217, 0.045)',  // violet
  'rgba(15, 118, 110, 0.040)',  // teal nebula
  'rgba(157, 23,  77, 0.035)',  // dusty rose
];

// ── SPAWN SHOOTING STAR ────────────────────────────────────────────────────
function spawnShootingStar(canvasW: number, canvasH: number): ShootingStar {
  const angle = (10 + Math.random() * 35) * (Math.PI / 180);
  const speed = 10 + Math.random() * 8;
  return {
    x:      Math.random() * canvasW * 0.85,
    y:      Math.random() * canvasH * 0.35,
    vx:     Math.cos(angle) * speed,
    vy:     Math.sin(angle) * speed,
    length: 100 + Math.random() * 80,
    opacity: 1.0,
    life:    1.0,
    width:   1.2 + Math.random() * 1.2,
  };
}

export const ParticleBackground: React.FC<ParticleBackgroundProps> = React.memo(({ darkMode }) => {
  const canvasRef            = useRef<HTMLCanvasElement>(null);
  const animFrameRef         = useRef<number>(0);
  const mouseRef             = useRef<{ x: number; y: number; active: boolean }>({ x: -9999, y: -9999, active: false });
  const smoothMouseRef       = useRef<{ x: number; y: number }>({ x: -9999, y: -9999 });
  const starsRef             = useRef<Star[]>([]);
  const milkyWayRef          = useRef<Star[]>([]);   // static micro-stars for MW band
  const shootingStarsRef     = useRef<ShootingStar[]>([]);
  const ripplesRef           = useRef<Ripple[]>([]);
  const nebulasRef           = useRef<NebulaBlob[]>([]);
  const frameRef             = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // ── CONSTANTS ─────────────────────────────────────────────────────────
    const NEAR_COUNT       = 80;    // larger, parallax-heavy stars
    const FAR_COUNT        = 220;   // tiny distant stars
    const MW_COUNT         = 420;   // Milky Way band micro-stars
    const REPEL_RADIUS     = 140;
    const REPEL_FORCE      = 1.25;
    const SWIRL_RADIUS     = 180;
    const SWIRL_FORCE      = 0.55;
    const RETURN_SPEED     = 0.02;
    const CURSOR_LINE_DIST = 210;

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const makeNebulas = () => {
      nebulasRef.current = NEBULA_COLORS.map((color, i) => ({
        x:  (canvas.width  / (NEBULA_COLORS.length + 1)) * (i + 1) + (Math.random() - 0.5) * 300,
        y:  canvas.height * (0.15 + Math.random() * 0.7),
        r:  250 + Math.random() * 200,
        color,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.08,
      }));
    };

    const makeStars = () => {
      const makeOne = (layer: 'near' | 'far'): Star => {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const baseOpacity = layer === 'near'
          ? 0.5 + Math.random() * 0.5
          : 0.15 + Math.random() * 0.5;
        return {
          x, y, baseX: x, baseY: y,
          radius: layer === 'near'
            ? 0.8 + Math.random() * 1.6
            : 0.2 + Math.random() * 0.7,
          opacity: baseOpacity,
          baseOpacity,
          twinkleSpeed:  0.004 + Math.random() * 0.018,
          twinkleOffset: Math.random() * Math.PI * 2,
          color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
          parallaxFactor: layer === 'near' ? 1.2 + Math.random() * 0.6 : 0.25 + Math.random() * 0.3,
          layer,
        };
      };
      starsRef.current = [
        ...Array.from({ length: NEAR_COUNT }, () => makeOne('near')),
        ...Array.from({ length: FAR_COUNT  }, () => makeOne('far')),
      ];

      // Milky Way — diagonal band of micro-stars
      milkyWayRef.current = Array.from({ length: MW_COUNT }, () => {
        // band runs diagonally across screen
        const t    = Math.random();
        const bandX = canvas.width * t;
        const bandY = canvas.height * 0.2 + t * canvas.height * 0.6 + (Math.random() - 0.5) * 200;
        return {
          x: bandX, y: bandY, baseX: bandX, baseY: bandY,
          radius: 0.15 + Math.random() * 0.45,
          opacity: 0.08 + Math.random() * 0.25,
          baseOpacity: 0.08 + Math.random() * 0.25,
          twinkleSpeed:  0.003 + Math.random() * 0.008,
          twinkleOffset: Math.random() * Math.PI * 2,
          color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
          parallaxFactor: 0.1,
          layer: 'far' as const,
        };
      });
    };

    resize();
    makeNebulas();
    makeStars();
    window.addEventListener('resize', () => { resize(); makeNebulas(); makeStars(); });

    // ── EVENT HANDLERS ────────────────────────────────────────────────────
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY, active: true };
    };
    const handleMouseLeave = () => { mouseRef.current.active = false; };
    const handleClick = (e: MouseEvent) => {
      ripplesRef.current.push({ x: e.clientX, y: e.clientY, radius: 0, opacity: 0.7 });
      ripplesRef.current.push({ x: e.clientX, y: e.clientY, radius: 0, opacity: 0.4 });
      // Meteor shower burst on click: spawn 3-5 shooting stars
      const burst = 3 + Math.floor(Math.random() * 3);
      for (let i = 0; i < burst; i++) {
        setTimeout(() => {
          shootingStarsRef.current.push(spawnShootingStar(canvas.width, canvas.height));
        }, i * 120);
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('click', handleClick);

    // ── DRAW LOOP ─────────────────────────────────────────────────────────
    const draw = () => {
      animFrameRef.current = requestAnimationFrame(draw);

      // Skip heavy drawing if tab is completely hidden
      if (document.hidden) return;

      frameRef.current++;
      const t = frameRef.current;
      const isDark = document.documentElement.classList.contains('dark');

      // ── BACKGROUND ─────────────────────────────────────────────────────
      ctx.fillStyle = isDark ? '#000005' : '#f0f4ff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (!isDark) {
        const mouse = mouseRef.current;
        const smoothMouse = smoothMouseRef.current;
        if (mouse.active) {
          smoothMouse.x += (mouse.x - smoothMouse.x) * 0.14;
          smoothMouse.y += (mouse.y - smoothMouse.y) * 0.14;
        }

        // Update star positions — same cursor repulsion + spring return
        for (const s of starsRef.current) {
          if (mouse.active) {
            const dx = s.x - smoothMouse.x;
            const dy = s.y - smoothMouse.y;
            const dist = Math.hypot(dx, dy);
            if (dist < REPEL_RADIUS && dist > 0) {
              const push = (1 - dist / REPEL_RADIUS) * REPEL_FORCE * s.parallaxFactor;
              s.x += (dx / dist) * push;
              s.y += (dy / dist) * push;
            }
            if (dist < SWIRL_RADIUS && dist > 0) {
              const swirl = (1 - dist / SWIRL_RADIUS) * SWIRL_FORCE * (s.layer === 'near' ? 1 : 0.6);
              const tx = -dy / dist;
              const ty = dx / dist;
              s.x += tx * swirl;
              s.y += ty * swirl;
            }
          }
          s.x += (s.baseX - s.x) * RETURN_SPEED;
          s.y += (s.baseY - s.y) * RETURN_SPEED;
        }

        // Constellation lines — soft indigo
        const nearL = starsRef.current.filter(s => s.layer === 'near');
        for (let i = 0; i < nearL.length; i++) {
          for (let j = i + 1; j < nearL.length; j++) {
            const dist = Math.hypot(nearL[i].x - nearL[j].x, nearL[i].y - nearL[j].y);
            if (dist < 130) {
              const alpha = (1 - dist / 130) * 0.12;
              ctx.beginPath();
              ctx.moveTo(nearL[i].x, nearL[i].y);
              ctx.lineTo(nearL[j].x, nearL[j].y);
              ctx.strokeStyle = `rgba(79, 110, 247, ${alpha})`;
              ctx.lineWidth = 0.7;
              ctx.stroke();
            }
          }
        }

        // Cursor web — lines from cursor to nearby dots
        if (mouse.active) {
          for (const s of starsRef.current) {
            const dist = Math.hypot(s.x - smoothMouse.x, s.y - smoothMouse.y);
            if (dist < CURSOR_LINE_DIST) {
              const alpha = (1 - dist / CURSOR_LINE_DIST) * 0.3;
              const grad = ctx.createLinearGradient(smoothMouse.x, smoothMouse.y, s.x, s.y);
              grad.addColorStop(0, `rgba(79, 110, 247, ${alpha})`);
              grad.addColorStop(1, 'rgba(79, 110, 247, 0)');
              ctx.beginPath();
              ctx.moveTo(smoothMouse.x, smoothMouse.y);
              ctx.lineTo(s.x, s.y);
              ctx.strokeStyle = grad;
              ctx.lineWidth = 0.6;
              ctx.stroke();
            }
          }
          // Cursor glow dot
          const pulse = 16 + (Math.sin(t * 0.05) + 1) * 2.5;
          const cg = ctx.createRadialGradient(smoothMouse.x, smoothMouse.y, 0, smoothMouse.x, smoothMouse.y, pulse);
          cg.addColorStop(0,   'rgba(79, 110, 247, 0.35)');
          cg.addColorStop(0.5, 'rgba(79, 110, 247, 0.08)');
          cg.addColorStop(1,   'rgba(79, 110, 247, 0)');
          ctx.beginPath();
          ctx.arc(smoothMouse.x, smoothMouse.y, pulse, 0, Math.PI * 2);
          ctx.fillStyle = cg;
          ctx.fill();
          ctx.beginPath();
          ctx.arc(smoothMouse.x, smoothMouse.y, 2, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(79, 110, 247, 0.7)';
          ctx.fill();
        }

        // Draw dots — soft indigo, sized by layer
        for (const s of starsRef.current) {
          const r = s.layer === 'near' ? s.radius * 0.8 : s.radius * 0.4;
          ctx.beginPath();
          ctx.arc(s.x, s.y, r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(79, 110, 247, ${s.baseOpacity * 0.5})`;
          ctx.fill();
        }

        // Click ripples
        for (let i = ripplesRef.current.length - 1; i >= 0; i--) {
          const r = ripplesRef.current[i];
          r.radius  += 3;
          r.opacity -= 0.025;
          if (r.opacity <= 0) { ripplesRef.current.splice(i, 1); continue; }
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(79, 110, 247, ${r.opacity * 0.5})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        return;
      }

      const mouse = mouseRef.current;
      const smoothMouse = smoothMouseRef.current;
      if (mouse.active) {
        smoothMouse.x += (mouse.x - smoothMouse.x) * 0.12;
        smoothMouse.y += (mouse.y - smoothMouse.y) * 0.12;
      }

      // ── NEBULA CLOUDS ──────────────────────────────────────────────────
      for (const nb of nebulasRef.current) {
        nb.x += nb.vx;
        nb.y += nb.vy;
        if (nb.x < -nb.r)              nb.x = canvas.width  + nb.r;
        if (nb.x > canvas.width  + nb.r) nb.x = -nb.r;
        if (nb.y < -nb.r)              nb.y = canvas.height + nb.r;
        if (nb.y > canvas.height + nb.r) nb.y = -nb.r;

        const grad = ctx.createRadialGradient(nb.x, nb.y, 0, nb.x, nb.y, nb.r);
        grad.addColorStop(0,    nb.color);
        grad.addColorStop(0.55, nb.color.replace(/[\d.]+\)$/, '0.02)'));
        grad.addColorStop(1,    'rgba(0,0,0,0)');
        ctx.beginPath();
        ctx.arc(nb.x, nb.y, nb.r, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      // ── MILKY WAY BAND ─────────────────────────────────────────────────
      for (const s of milkyWayRef.current) {
        s.opacity = s.baseOpacity + Math.sin(t * s.twinkleSpeed + s.twinkleOffset) * 0.08;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.color}, ${Math.max(0, s.opacity)})`;
        ctx.fill();
      }

      // ── UPDATE & DRAW MAIN STARS ───────────────────────────────────────
      for (const s of starsRef.current) {
        // Twinkling via sin wave per star
        s.opacity = s.baseOpacity + Math.sin(t * s.twinkleSpeed + s.twinkleOffset) * 0.3;
        s.opacity = Math.max(0.02, Math.min(1, s.opacity));

        // Cursor parallax repulsion (layer-aware)
        if (mouse.active) {
          const dx = s.x - smoothMouse.x;
          const dy = s.y - smoothMouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < REPEL_RADIUS && dist > 0) {
            const push = (1 - dist / REPEL_RADIUS) * REPEL_FORCE * s.parallaxFactor;
            s.x += (dx / dist) * push;
            s.y += (dy / dist) * push;
          }
          if (dist < SWIRL_RADIUS && dist > 0) {
            const swirl = (1 - dist / SWIRL_RADIUS) * SWIRL_FORCE * (s.layer === 'near' ? 1 : 0.6) * s.parallaxFactor;
            const tx = -dy / dist;
            const ty = dx / dist;
            s.x += tx * swirl;
            s.y += ty * swirl;
          }
        }

        // Spring return to base
        s.x += (s.baseX - s.x) * RETURN_SPEED;
        s.y += (s.baseY - s.y) * RETURN_SPEED;

        // Very slow ambient drift
        s.baseX += (Math.random() - 0.5) * (s.layer === 'near' ? 0.05 : 0.03);
        s.baseY += (Math.random() - 0.5) * (s.layer === 'near' ? 0.05 : 0.03);
        if (s.baseX < 0)             s.baseX = canvas.width;
        if (s.baseX > canvas.width)  s.baseX = 0;
        if (s.baseY < 0)             s.baseY = canvas.height;
        if (s.baseY > canvas.height) s.baseY = 0;

        // ── SPIKE GLOW on bright near stars ────────────────────────────
        if (s.layer === 'near' && s.radius > 1.2) {
          const spike = s.radius * 5;
          ctx.strokeStyle = `rgba(${s.color}, ${s.opacity * 0.18})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath(); ctx.moveTo(s.x - spike, s.y); ctx.lineTo(s.x + spike, s.y); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(s.x, s.y - spike); ctx.lineTo(s.x, s.y + spike); ctx.stroke();
          // Diagonal spikes for extra sparkle
          const ds = spike * 0.6;
          ctx.beginPath(); ctx.moveTo(s.x - ds, s.y - ds); ctx.lineTo(s.x + ds, s.y + ds); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(s.x + ds, s.y - ds); ctx.lineTo(s.x - ds, s.y + ds); ctx.stroke();
        }

        // Outer glow
        const gGlow = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.radius * (s.layer === 'near' ? 4 : 2));
        gGlow.addColorStop(0, `rgba(${s.color}, ${s.opacity * 0.35})`);
        gGlow.addColorStop(1, `rgba(${s.color}, 0)`);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius * (s.layer === 'near' ? 4 : 2), 0, Math.PI * 2);
        ctx.fillStyle = gGlow;
        ctx.fill();

        // Core dot
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.color}, ${s.opacity})`;
        ctx.fill();
      }

      // ── CONSTELLATION LINES between nearby stars ───────────────────────
      const nearStars = starsRef.current.filter(s => s.layer === 'near');
      for (let i = 0; i < nearStars.length; i++) {
        for (let j = i + 1; j < nearStars.length; j++) {
          const a = nearStars[i], b = nearStars[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 140) {
            const alpha = (1 - dist / 140) * 0.14;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(180, 200, 255, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      // ── CURSOR WEB + GLOW ─────────────────────────────────────────────
      if (mouse.active) {
        for (const s of starsRef.current) {
          const dist = Math.hypot(s.x - smoothMouse.x, s.y - smoothMouse.y);
          if (dist < CURSOR_LINE_DIST) {
            const alpha = (1 - dist / CURSOR_LINE_DIST) * (s.layer === 'near' ? 0.45 : 0.20);
            const grad = ctx.createLinearGradient(smoothMouse.x, smoothMouse.y, s.x, s.y);
            grad.addColorStop(0, `rgba(${s.color}, ${alpha})`);
            grad.addColorStop(1, 'rgba(255,255,255,0)');
            ctx.beginPath();
            ctx.moveTo(smoothMouse.x, smoothMouse.y);
            ctx.lineTo(s.x, s.y);
            ctx.strokeStyle = grad;
            ctx.lineWidth = s.layer === 'near' ? 0.8 : 0.4;
            ctx.stroke();
          }
        }
        // Cursor glow
        const pulse = 18 + (Math.sin(t * 0.05) + 1) * 3;
        const cg = ctx.createRadialGradient(smoothMouse.x, smoothMouse.y, 0, smoothMouse.x, smoothMouse.y, pulse);
        cg.addColorStop(0,   'rgba(180, 200, 255, 0.6)');
        cg.addColorStop(0.4, 'rgba(130, 160, 255, 0.15)');
        cg.addColorStop(1,   'rgba(0,0,0,0)');
        ctx.beginPath();
        ctx.arc(smoothMouse.x, smoothMouse.y, pulse, 0, Math.PI * 2);
        ctx.fillStyle = cg;
        ctx.fill();
        // Tiny bright center dot
        ctx.beginPath();
        ctx.arc(smoothMouse.x, smoothMouse.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(220, 235, 255, 0.9)';
        ctx.fill();
      }

      // ── SHOOTING STARS ─────────────────────────────────────────────────
      // Ambient spawn: ~every 3s ordinarily, ~every 1.5s during active mouse
      if (Math.random() < (mouse.active ? 0.0065 : 0.0045)) {
        shootingStarsRef.current.push(spawnShootingStar(canvas.width, canvas.height));
      }

      const toRemove: number[] = [];
      for (let i = 0; i < shootingStarsRef.current.length; i++) {
        const ss = shootingStarsRef.current[i];
        ss.x += ss.vx;
        ss.y += ss.vy;
        ss.life -= 0.016;
        ss.opacity = ss.life;
        if (ss.life <= 0 || ss.x > canvas.width + 150 || ss.y > canvas.height + 150) {
          toRemove.push(i);
          continue;
        }
        const speed = Math.hypot(ss.vx, ss.vy);
        const tailX = ss.x - (ss.vx / speed) * ss.length;
        const tailY = ss.y - (ss.vy / speed) * ss.length;

        // Wide soft trail
        const trailGrad = ctx.createLinearGradient(tailX, tailY, ss.x, ss.y);
        trailGrad.addColorStop(0,   'rgba(255,255,255,0)');
        trailGrad.addColorStop(0.6, `rgba(220,230,255,${ss.opacity * 0.35})`);
        trailGrad.addColorStop(1,   `rgba(255,255,255,${ss.opacity * 0.9})`);
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(ss.x, ss.y);
        ctx.strokeStyle = trailGrad;
        ctx.lineWidth = ss.width * 2.5; // wide soft glow
        ctx.lineCap = 'round';
        ctx.stroke();
        // Bright core line
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(ss.x, ss.y);
        ctx.strokeStyle = trailGrad;
        ctx.lineWidth = ss.width;
        ctx.stroke();
        // Bright head flare
        const hg = ctx.createRadialGradient(ss.x, ss.y, 0, ss.x, ss.y, 5);
        hg.addColorStop(0, `rgba(255,255,255,${ss.opacity})`);
        hg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.beginPath();
        ctx.arc(ss.x, ss.y, 5, 0, Math.PI * 2);
        ctx.fillStyle = hg;
        ctx.fill();
      }
      for (let i = toRemove.length - 1; i >= 0; i--)
        shootingStarsRef.current.splice(toRemove[i], 1);

      // ── RIPPLES ────────────────────────────────────────────────────────
      for (let i = ripplesRef.current.length - 1; i >= 0; i--) {
        const r = ripplesRef.current[i];
        r.radius  += 3;
        r.opacity -= 0.022;
        if (r.opacity <= 0) { ripplesRef.current.splice(i, 1); continue; }
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(180, 200, 255, ${r.opacity})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('click', handleClick);
    };
  }, [darkMode]);

  return <canvas ref={canvasRef} className="particle-canvas" />;
});
