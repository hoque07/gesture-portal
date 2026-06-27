import { useEffect, useRef } from 'react';
import type { FingerPoint, GestureName, PortalTheme } from '../types/gesture';

type ParticleCanvasProps = {
  gesture: GestureName;
  theme: PortalTheme;
  fingerPoint: FingerPoint;
  victoryPulse: number;
};

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  energy: number;
};

type Confetti = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  size: number;
  color: string;
};

const cyanPalette = {
  core: 'rgba(34, 211, 238, 0.95)',
  glow: 'rgba(34, 211, 238, 0.20)',
  line: 'rgba(125, 249, 255, 0.18)',
  orb: 'rgba(103, 232, 249, 0.98)'
};

const bluePalette = {
  core: 'rgba(96, 165, 250, 0.95)',
  glow: 'rgba(59, 130, 246, 0.22)',
  line: 'rgba(147, 197, 253, 0.18)',
  orb: 'rgba(56, 189, 248, 0.98)'
};

function createParticles(width: number, height: number): Particle[] {
  const count = Math.min(180, Math.max(90, Math.floor((width * height) / 7600)));

  return Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.8,
    vy: (Math.random() - 0.5) * 0.8,
    size: Math.random() * 2.4 + 1.2,
    energy: Math.random() * 0.6 + 0.4
  }));
}

function createConfetti(width: number, height: number): Confetti[] {
  const colors = ['#22d3ee', '#60a5fa', '#a78bfa', '#f0abfc', '#ffffff'];
  return Array.from({ length: 90 }, () => ({
    x: width * 0.5,
    y: height * 0.45,
    vx: (Math.random() - 0.5) * 9,
    vy: (Math.random() - 0.8) * 9,
    life: Math.random() * 60 + 55,
    size: Math.random() * 4 + 2,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));
}

export default function ParticleCanvas({ gesture, theme, fingerPoint, victoryPulse }: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const confettiRef = useRef<Confetti[]>([]);
  const gestureRef = useRef(gesture);
  const themeRef = useRef(theme);
  const pointRef = useRef<FingerPoint>(fingerPoint);
  const animationRef = useRef<number | null>(null);
  const orbRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    gestureRef.current = gesture;
  }, [gesture]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    pointRef.current = fingerPoint;
  }, [fingerPoint]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    confettiRef.current.push(...createConfetti(canvas.width, canvas.height));
  }, [victoryPulse]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = window.devicePixelRatio || 1;
      canvas.width = Math.floor(rect.width * ratio);
      canvas.height = Math.floor(rect.height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      particlesRef.current = createParticles(rect.width, rect.height);
      orbRef.current = { x: rect.width * 0.5, y: rect.height * 0.38 };
    };

    resize();

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      const currentGesture = gestureRef.current;
      const currentTheme = themeRef.current === 'blue' ? bluePalette : cyanPalette;
      const centerX = width / 2;
      const centerY = height / 2;

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = 'rgba(2, 6, 23, 0.52)';
      ctx.fillRect(0, 0, width, height);

      const gradient = ctx.createRadialGradient(centerX, centerY, 20, centerX, centerY, Math.max(width, height) * 0.75);
      gradient.addColorStop(0, currentTheme.glow);
      gradient.addColorStop(1, 'rgba(2, 6, 23, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < particlesRef.current.length; i += 1) {
        const particle = particlesRef.current[i];
        const dx = particle.x - centerX;
        const dy = particle.y - centerY;
        const distance = Math.max(Math.sqrt(dx * dx + dy * dy), 1);

        if (currentGesture !== 'Closed_Fist') {
          let speed = 1;

          if (currentGesture === 'Open_Palm') {
            speed = 2.35;
            particle.vx += (dx / distance) * 0.012;
            particle.vy += (dy / distance) * 0.012;
          }

          particle.x += particle.vx * speed;
          particle.y += particle.vy * speed;
          particle.vx *= 0.996;
          particle.vy *= 0.996;
        }

        if (particle.x < -20) particle.x = width + 20;
        if (particle.x > width + 20) particle.x = -20;
        if (particle.y < -20) particle.y = height + 20;
        if (particle.y > height + 20) particle.y = -20;

        ctx.beginPath();
        ctx.shadowBlur = 18;
        ctx.shadowColor = currentTheme.core;
        ctx.fillStyle = currentTheme.core;
        ctx.arc(particle.x, particle.y, particle.size * particle.energy, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        for (let j = i + 1; j < particlesRef.current.length; j += 1) {
          const other = particlesRef.current[j];
          const lineDx = particle.x - other.x;
          const lineDy = particle.y - other.y;
          const lineDistance = Math.sqrt(lineDx * lineDx + lineDy * lineDy);

          if (lineDistance < 92) {
            ctx.strokeStyle = currentTheme.line;
            ctx.lineWidth = 1 - lineDistance / 92;
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        }
      }

      const point = pointRef.current;
      if (currentGesture === 'Pointing_Up' && point) {
        orbRef.current.x += (point.x * width - orbRef.current.x) * 0.18;
        orbRef.current.y += (point.y * height - orbRef.current.y) * 0.18;
      } else {
        orbRef.current.x += (centerX - orbRef.current.x) * 0.025;
        orbRef.current.y += (height * 0.38 - orbRef.current.y) * 0.025;
      }

      const orbGradient = ctx.createRadialGradient(
        orbRef.current.x,
        orbRef.current.y,
        0,
        orbRef.current.x,
        orbRef.current.y,
        82
      );
      orbGradient.addColorStop(0, currentTheme.orb);
      orbGradient.addColorStop(0.28, currentTheme.glow);
      orbGradient.addColorStop(1, 'rgba(2, 6, 23, 0)');
      ctx.fillStyle = orbGradient;
      ctx.beginPath();
      ctx.arc(orbRef.current.x, orbRef.current.y, 82, 0, Math.PI * 2);
      ctx.fill();

      ctx.shadowBlur = 32;
      ctx.shadowColor = currentTheme.core;
      ctx.fillStyle = currentTheme.orb;
      ctx.beginPath();
      ctx.arc(orbRef.current.x, orbRef.current.y, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      confettiRef.current = confettiRef.current.filter((piece) => piece.life > 0);
      confettiRef.current.forEach((piece) => {
        piece.x += piece.vx;
        piece.y += piece.vy;
        piece.vy += 0.12;
        piece.life -= 1;

        ctx.globalAlpha = Math.max(piece.life / 90, 0);
        ctx.fillStyle = piece.color;
        ctx.fillRect(piece.x, piece.y, piece.size * 2.4, piece.size);
        ctx.globalAlpha = 1;
      });

      ctx.strokeStyle = currentTheme.line;
      ctx.lineWidth = 1;
      for (let ring = 1; ring <= 4; ring += 1) {
        ctx.beginPath();
        ctx.arc(centerX, centerY, ring * 75 + Math.sin(performance.now() / 800 + ring) * 6, 0, Math.PI * 2);
        ctx.stroke();
      }

      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      observer.disconnect();
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
    <article className="relative min-h-[430px] overflow-hidden rounded-[2rem] border border-cyan-300/15 bg-white/[0.055] p-4 shadow-glow backdrop-blur-2xl lg:min-h-[620px]">
      <div className="relative z-10 mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">Portal Canvas</h2>
          <p className="mt-1 text-sm text-slate-400">Particles react to detected gestures in real time.</p>
        </div>
        <div className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-cyan-100">
          {theme} mode
        </div>
      </div>
      <canvas
        ref={canvasRef}
        className="relative z-10 h-[calc(100%-5rem)] min-h-[340px] w-full rounded-[1.5rem] border border-white/10 bg-slate-950/80"
      />
    </article>
  );
}
