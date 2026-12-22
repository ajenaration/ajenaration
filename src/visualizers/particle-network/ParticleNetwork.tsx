import { useEffect, useRef } from 'react';

export interface ParticleNetworkProps {
  className?: string;
  color?: string;
  particleCount?: number;
  connectionDistance?: number;
  paused?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

const ParticleNetwork = ({
  className = '',
  color = '#22d3ee',
  particleCount = 60,
  connectionDistance = 100,
  paused,
}: ParticleNetworkProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  const updateAnimationRef = useRef<(() => void) | null>(null);
  pausedRef.current = paused;

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const count = Number.isFinite(particleCount)
      ? Math.max(0, Math.floor(particleCount))
      : 60;
    const maxDistance = Number.isFinite(connectionDistance)
      ? Math.max(0, connectionDistance)
      : 100;
    let prefersReducedMotion = motionPreference.matches;
    let animationFrame = 0;
    let width = 0;
    let height = 0;
    let lastFrameTime = 0;
    let particles: Particle[] = [];
    let resizeObserver: ResizeObserver | null = null;

    const createParticles = () => {
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        radius: Math.random() * 1.5 + 1,
      }));
    };

    const draw = (moveParticles: boolean, frameScale = 1) => {
      context.clearRect(0, 0, width, height);

      particles.forEach((particle, index) => {
        if (moveParticles) {
          particle.x += particle.vx * frameScale;
          particle.y += particle.vy * frameScale;

          if (particle.x < 0 || particle.x > width) particle.vx *= -1;
          if (particle.y < 0 || particle.y > height) particle.vy *= -1;
        }

        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fillStyle = color;
        context.fill();

        for (let otherIndex = index + 1; otherIndex < particles.length; otherIndex += 1) {
          const other = particles[otherIndex];
          const dx = particle.x - other.x;
          const dy = particle.y - other.y;
          const distanceSquared = dx * dx + dy * dy;

          if (distanceSquared < maxDistance * maxDistance) {
            const distance = Math.sqrt(distanceSquared);
            context.beginPath();
            context.globalAlpha = 1 - distance / maxDistance;
            context.strokeStyle = color;
            context.lineWidth = 0.6;
            context.moveTo(particle.x, particle.y);
            context.lineTo(other.x, other.y);
            context.stroke();
          }
        }
      });

      context.globalAlpha = 1;
    };

    const animate = (time: number) => {
      const frameScale = lastFrameTime
        ? Math.min((time - lastFrameTime) / (1000 / 60), 2)
        : 1;
      lastFrameTime = time;
      draw(true, frameScale);
      animationFrame = window.requestAnimationFrame(animate);
    };

    const stopAnimation = () => {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      lastFrameTime = 0;
    };

    const render = () => {
      stopAnimation();
      draw(false);
      if (!(pausedRef.current ?? prefersReducedMotion)) {
        animationFrame = window.requestAnimationFrame(animate);
      }
    };

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      createParticles();
      render();
    };

    const handleMotionPreferenceChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion = event.matches;
      render();
    };

    updateAnimationRef.current = render;
    if ('ResizeObserver' in window) {
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(canvas);
    } else {
      window.addEventListener('resize', resize);
    }
    motionPreference.addEventListener('change', handleMotionPreferenceChange);
    resize();

    return () => {
      stopAnimation();
      updateAnimationRef.current = null;
      resizeObserver?.disconnect();
      window.removeEventListener('resize', resize);
      motionPreference.removeEventListener('change', handleMotionPreferenceChange);
    };
  }, [color, connectionDistance, particleCount]);

  useEffect(() => {
    updateAnimationRef.current?.();
  }, [paused]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`particle-network-canvas ${className}`.trim()}
    />
  );
};

export default ParticleNetwork;
