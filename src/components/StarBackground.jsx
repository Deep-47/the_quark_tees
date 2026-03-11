import React, { useEffect, useRef } from 'react';

const STAR_COUNT = 130;
const IDLE_SPEED = 0.06;
const ACTIVE_SPEED = 0.54;

const StarBackground = () => {
  const canvasRef = useRef(null);
  const animationFrameIdRef = useRef(null);
  const starsRef = useRef([]);
  const speedRef = useRef(0);
  const lastMouseMoveRef = useRef(performance.now());

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = 0;
    let height = 0;

    const random = (min, max) => Math.random() * (max - min) + min;

    const createStars = () => {
      const stars = [];

      const layers = [
        {
          name: 'far',
          count: Math.round(STAR_COUNT * 0.45),
          radiusRange: [0.3, 0.6],
          opacityRange: [0.15, 0.35],
          speedFactor: 0.35,
          parallaxFactor: 0.4,
          tintChance: 0.03 // far layer: almost all white
        },
        {
          name: 'mid',
          count: Math.round(STAR_COUNT * 0.35),
          radiusRange: [0.4, 0.9],
          opacityRange: [0.25, 0.6],
          speedFactor: 0.75,
          parallaxFactor: 0.8,
          tintChance: 0.15 // mid layer: some subtle color
        },
        {
          name: 'near',
          count: STAR_COUNT - Math.round(STAR_COUNT * 0.45) - Math.round(STAR_COUNT * 0.35),
          radiusRange: [0.7, 1.2],
          opacityRange: [0.35, 0.85],
          speedFactor: 1.4,
          parallaxFactor: 1.2,
          tintChance: 0.2 // near layer: slightly more colored, still subtle
        }
      ];

      const tints = ['#c7f9ff', '#d7d4ff', '#9ae6ff'];

      layers.forEach((layer) => {
        const [rMin, rMax] = layer.radiusRange;
        const [oMin, oMax] = layer.opacityRange;

        for (let i = 0; i < layer.count; i += 1) {
          const useTint = Math.random() < layer.tintChance;
          const color = useTint
            ? tints[Math.floor(Math.random() * tints.length)]
            : '#ffffff';

          const useTwinkle =
            Math.random() <
            (layer.name === 'far'
              ? 0.42
              : layer.name === 'mid'
                ? 0.36
                : 0.55); // near layer twinkles more frequently

          const strengthRange =
            layer.name === 'near' ? [0.26, 0.42] : [0.22, 0.36];

          stars.push({
            x: random(0, width),
            y: random(0, height),
            radius: random(rMin, rMax),
            opacity: random(oMin, oMax),
            vx: random(-1, 1),
            vy: random(-1, 1),
            speedFactor: layer.speedFactor,
            parallaxFactor: layer.parallaxFactor,
            color,
            twinkleSeed: useTwinkle ? random(0, Math.PI * 2) : 0,
            twinkleStrength: useTwinkle
              ? random(strengthRange[0], strengthRange[1])
              : 0
          });
        }
      });

      starsRef.current = stars;
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      createStars();
    };

    resize();

    let lastTime = performance.now();

    const step = (now) => {
      const delta = now - lastTime;
      lastTime = now;

      const timeSinceMouse = now - lastMouseMoveRef.current;
      if (timeSinceMouse > 150) {
        const target = 0;
        const current = speedRef.current;
        const decay = 0.02;
        speedRef.current = current + (target - current) * decay;
      }

      const activity = Math.min(1, Math.max(0, speedRef.current));
      const stars = starsRef.current;

      ctx.clearRect(0, 0, width, height);

      const baseSpeed = IDLE_SPEED + (ACTIVE_SPEED - IDLE_SPEED) * activity;

      for (let i = 0; i < stars.length; i += 1) {
        const star = stars[i];

        const layerSpeed =
          baseSpeed * star.speedFactor * (1 + activity * star.parallaxFactor);

        star.x += star.vx * layerSpeed;
        star.y += star.vy * layerSpeed;

        if (star.x < 0) star.x = width;
        if (star.x > width) star.x = 0;
        if (star.y < 0) star.y = height;
        if (star.y > height) star.y = 0;

        // subtle twinkle based on time
        let opacity = star.opacity;
        if (star.twinkleStrength && star.twinkleStrength > 0) {
          const t = now * 0.001 + star.twinkleSeed; // slightly faster oscillation
          const osc = (Math.sin(t) + 1) * 0.5; // 0..1
          const factor = 1 - star.twinkleStrength / 2 + star.twinkleStrength * osc;
          opacity *= factor;
        }

        ctx.globalAlpha = opacity;
        ctx.fillStyle = star.color;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameIdRef.current = requestAnimationFrame(step);
    };

    animationFrameIdRef.current = requestAnimationFrame(step);

    const handleMouseMove = () => {
      lastMouseMoveRef.current = performance.now();
      const current = speedRef.current;
      const target = 1;
      speedRef.current = Math.min(target, current + 0.35);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full z-10 pointer-events-none"
    />
  );
};

export default StarBackground;

