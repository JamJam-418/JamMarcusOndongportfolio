"use client";

import { useEffect, useRef } from "react";

type PointerPosition = { x: number; y: number; time: number };

type WakeTrail = {
  x: number;
  y: number;
  directionX: number;
  directionY: number;
  speed: number;
  age: number;
  lifetime: number;
};

type MicroBubble = {
  x: number;
  y: number;
  velocityX: number;
  velocityY: number;
  size: number;
  phase: number;
  age: number;
  lifetime: number;
};

type Swirl = {
  x: number;
  y: number;
  directionX: number;
  directionY: number;
  side: number;
  angle: number;
  radius: number;
  age: number;
  lifetime: number;
};

type Surge = {
  x: number;
  y: number;
  angle: number;
  age: number;
  lifetime: number;
};

type WaterColors = {
  trail: string;
  highlight: string;
  bubble: string;
  glow: string;
};

function getWaterColors(): WaterColors {
  const dark = document.documentElement.classList.contains("dark");

  return dark
    ? {
        trail: "rgba(103, 232, 249, 0.78)",
        highlight: "rgba(167, 243, 208, 0.9)",
        bubble: "rgba(207, 250, 254, 0.92)",
        glow: "rgba(34, 211, 238, 0.2)",
      }
    : {
        trail: "rgba(11, 47, 138, 0.62)",
        highlight: "rgba(13, 148, 136, 0.78)",
        bubble: "rgba(15, 118, 110, 0.78)",
        glow: "rgba(11, 47, 138, 0.12)",
      };
}

function drawWake(
  context: CanvasRenderingContext2D,
  wake: WakeTrail,
  colors: WaterColors
) {
  const fade = 1 - wake.age / wake.lifetime;
  const length = 20 + wake.speed * 18;
  const spread = 7 + wake.speed * 5;
  const tailX = wake.x - wake.directionX * length;
  const tailY = wake.y - wake.directionY * length;
  const perpendicularX = -wake.directionY;
  const perpendicularY = wake.directionX;
  const gradient = context.createLinearGradient(wake.x, wake.y, tailX, tailY);
  gradient.addColorStop(0, colors.highlight);
  gradient.addColorStop(0.35, colors.trail);
  gradient.addColorStop(1, "rgba(34, 211, 238, 0)");

  context.save();
  context.globalAlpha = fade * 0.78;
  context.strokeStyle = gradient;
  context.lineWidth = 0.8 + wake.speed * 0.45;
  context.lineCap = "round";
  context.shadowColor = colors.glow;
  context.shadowBlur = 9;
  context.beginPath();
  context.moveTo(wake.x, wake.y);
  context.quadraticCurveTo(
    wake.x - wake.directionX * length * 0.42 + perpendicularX * spread * 0.18,
    wake.y - wake.directionY * length * 0.42 + perpendicularY * spread * 0.18,
    tailX + perpendicularX * spread,
    tailY + perpendicularY * spread
  );
  context.moveTo(wake.x, wake.y);
  context.quadraticCurveTo(
    wake.x - wake.directionX * length * 0.42 - perpendicularX * spread * 0.18,
    wake.y - wake.directionY * length * 0.42 - perpendicularY * spread * 0.18,
    tailX - perpendicularX * spread,
    tailY - perpendicularY * spread
  );
  context.stroke();
  context.restore();
}

function drawSwirl(
  context: CanvasRenderingContext2D,
  swirl: Swirl,
  delta: number,
  colors: WaterColors
) {
  swirl.angle += delta * 3 * swirl.side;

  const fade = 1 - swirl.age / swirl.lifetime;
  const centerX =
    swirl.x -
    swirl.directionX * 12 -
    swirl.directionY * swirl.side * swirl.radius * 1.5;
  const centerY =
    swirl.y -
    swirl.directionY * 12 +
    swirl.directionX * swirl.side * swirl.radius * 1.5;

  context.save();
  context.globalAlpha = fade * 0.55;
  context.strokeStyle = colors.highlight;
  context.lineWidth = 0.8;
  context.shadowColor = colors.glow;
  context.shadowBlur = 6;
  context.beginPath();
  context.arc(
    centerX,
    centerY,
    swirl.radius,
    swirl.angle,
    swirl.angle + swirl.side * Math.PI * 1.25,
    swirl.side < 0
  );
  context.stroke();
  context.restore();
}

function drawBubble(
  context: CanvasRenderingContext2D,
  bubble: MicroBubble,
  delta: number,
  colors: WaterColors
) {
  bubble.phase += delta * 4;
  bubble.velocityY -= delta * 5;
  bubble.x += (bubble.velocityX + Math.sin(bubble.phase) * 4) * delta;
  bubble.y += bubble.velocityY * delta;

  const fade = 1 - bubble.age / bubble.lifetime;
  context.save();
  context.globalAlpha = fade * 0.78;
  context.strokeStyle = colors.bubble;
  context.fillStyle = colors.highlight;
  context.lineWidth = 0.8;
  context.shadowColor = colors.glow;
  context.shadowBlur = 5;
  context.beginPath();
  context.arc(bubble.x, bubble.y, bubble.size, 0, Math.PI * 2);
  context.stroke();
  context.beginPath();
  context.arc(
    bubble.x - bubble.size * 0.28,
    bubble.y - bubble.size * 0.28,
    Math.max(0.35, bubble.size * 0.22),
    0,
    Math.PI * 2
  );
  context.fill();
  context.restore();
}

function drawSurge(
  context: CanvasRenderingContext2D,
  surge: Surge,
  colors: WaterColors
) {
  const progress = surge.age / surge.lifetime;
  const fade = 1 - progress;
  const reach = 20 + progress * 62;
  const glow = context.createRadialGradient(
    surge.x,
    surge.y,
    0,
    surge.x,
    surge.y,
    reach
  );
  glow.addColorStop(0, colors.glow);
  glow.addColorStop(1, "rgba(34, 211, 238, 0)");

  context.save();
  context.globalAlpha = fade * 0.72;
  context.fillStyle = glow;
  context.beginPath();
  context.arc(surge.x, surge.y, reach, 0, Math.PI * 2);
  context.fill();

  const gradient = context.createLinearGradient(
    surge.x,
    surge.y,
    surge.x + Math.cos(surge.angle) * reach,
    surge.y + Math.sin(surge.angle) * reach
  );
  gradient.addColorStop(0, colors.highlight);
  gradient.addColorStop(1, colors.trail);
  context.globalAlpha = fade * 0.9;
  context.strokeStyle = gradient;
  context.lineWidth = 1.2;
  context.lineCap = "round";
  context.shadowColor = colors.glow;
  context.shadowBlur = 12;

  for (let i = 0; i < 7; i++) {
    const angle = surge.angle + (i / 7) * Math.PI * 2;
    const directionX = Math.cos(angle);
    const directionY = Math.sin(angle);
    const tangentX = -directionY;
    const tangentY = directionX;
    const startRadius = 5 + progress * 8;
    const endRadius = 14 + progress * 68;
    const bend = Math.sin(angle * 2 + progress * 4) * (8 + progress * 5);

    context.beginPath();
    context.moveTo(
      surge.x + directionX * startRadius,
      surge.y + directionY * startRadius
    );
    context.quadraticCurveTo(
      surge.x + directionX * endRadius * 0.52 + tangentX * bend,
      surge.y + directionY * endRadius * 0.52 + tangentY * bend,
      surge.x + directionX * endRadius,
      surge.y + directionY * endRadius
    );
    context.stroke();
  }
  context.restore();
}

export default function WaterWakeCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (
      !canvas ||
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const context = canvas.getContext("2d");
    if (!context) return;

    let animationFrame = 0;
    let previousFrameTime = 0;
    let pendingPointer: PointerPosition | null = null;
    let lastPointer: PointerPosition | null = null;
    let lastTrailTime = 0;
    let lastDirectionX = 1;
    let lastDirectionY = 0;
    const wakes: WakeTrail[] = [];
    const swirls: Swirl[] = [];
    const bubbles: MicroBubble[] = [];
    const surges: Surge[] = [];

    const resizeCanvas = () => {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * pixelRatio);
      canvas.height = Math.round(window.innerHeight * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const addBubbles = (x: number, y: number, count: number, burst = false) => {
      for (let i = 0; i < count; i++) {
        bubbles.push({
          x: x + (Math.random() - 0.5) * (burst ? 34 : 14),
          y: y + (Math.random() - 0.5) * (burst ? 28 : 10),
          velocityX: burst
            ? (Math.random() - 0.5) * 90
            : -lastDirectionX * (5 + Math.random() * 12) +
              (Math.random() - 0.5) * 10,
          velocityY: burst
            ? -(30 + Math.random() * 78)
            : -(10 + Math.random() * 20),
          size: burst ? 1.4 + Math.random() * 2.4 : 0.9 + Math.random() * 1.5,
          phase: Math.random() * Math.PI * 2,
          age: 0,
          lifetime: burst ? 0.8 + Math.random() * 0.65 : 0.55 + Math.random() * 0.4,
        });
      }
    };

    const processPointer = () => {
      const current = pendingPointer;
      pendingPointer = null;
      if (!current) return;

      const previous = lastPointer;
      lastPointer = current;
      if (!previous) return;

      const deltaX = current.x - previous.x;
      const deltaY = current.y - previous.y;
      const distance = Math.hypot(deltaX, deltaY);
      if (distance < 3 || current.time - lastTrailTime < 24) return;

      const directionX = deltaX / distance;
      const directionY = deltaY / distance;
      const speed = Math.min(
        2.5,
        distance / Math.max(16, current.time - previous.time)
      );
      const steps = Math.min(3, Math.max(1, Math.ceil(distance / 28)));
      lastDirectionX = directionX;
      lastDirectionY = directionY;

      for (let i = 1; i <= steps; i++) {
        const progress = i / steps;
        const x = previous.x + deltaX * progress;
        const y = previous.y + deltaY * progress;
        wakes.push({
          x,
          y,
          directionX,
          directionY,
          speed,
          age: 0,
          lifetime: 0.46 + Math.random() * 0.2,
        });

        if (i === steps || i % 2 === 0) {
          addBubbles(x, y, 1);
          swirls.push({
            x,
            y,
            directionX,
            directionY,
            side: Math.random() < 0.5 ? -1 : 1,
            angle: Math.random() * Math.PI * 2,
            radius: 2 + Math.random() * 3,
            age: 0,
            lifetime: 0.45 + Math.random() * 0.25,
          });
        }
      }

      lastTrailTime = current.time;
    };

    const renderFrame = (time: number) => {
      animationFrame = 0;
      const delta = previousFrameTime
        ? Math.min((time - previousFrameTime) / 1000, 0.05)
        : 0.016;
      previousFrameTime = time;
      processPointer();

      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      const colors = getWaterColors();

      for (let i = wakes.length - 1; i >= 0; i--) {
        const wake = wakes[i];
        wake.age += delta;
        if (wake.age >= wake.lifetime) {
          wakes.splice(i, 1);
          continue;
        }
        drawWake(context, wake, colors);
      }

      for (let i = swirls.length - 1; i >= 0; i--) {
        const swirl = swirls[i];
        swirl.age += delta;
        if (swirl.age >= swirl.lifetime) {
          swirls.splice(i, 1);
          continue;
        }
        drawSwirl(context, swirl, delta, colors);
      }

      for (let i = bubbles.length - 1; i >= 0; i--) {
        const bubble = bubbles[i];
        bubble.age += delta;
        if (bubble.age >= bubble.lifetime) {
          bubbles.splice(i, 1);
          continue;
        }
        drawBubble(context, bubble, delta, colors);
      }

      for (let i = surges.length - 1; i >= 0; i--) {
        const surge = surges[i];
        surge.age += delta;
        if (surge.age >= surge.lifetime) {
          surges.splice(i, 1);
          continue;
        }
        drawSurge(context, surge, colors);
      }

      if (wakes.length || swirls.length || bubbles.length || surges.length) {
        animationFrame = window.requestAnimationFrame(renderFrame);
      } else {
        previousFrameTime = 0;
      }
    };

    const requestFrame = () => {
      if (!animationFrame) {
        animationFrame = window.requestAnimationFrame(renderFrame);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pendingPointer = {
        x: event.clientX,
        y: event.clientY,
        time: performance.now(),
      };
      requestFrame();
    };

    const onPointerDown = (event: PointerEvent) => {
      if (
        (event.pointerType !== "mouse" && event.pointerType !== "pen") ||
        event.button !== 0
      ) {
        return;
      }

      surges.push({
        x: event.clientX,
        y: event.clientY,
        angle: Math.atan2(lastDirectionY, lastDirectionX),
        age: 0,
        lifetime: 0.8,
      });
      addBubbles(event.clientX, event.clientY, 18, true);
      for (let i = 0; i < 4; i++) {
        swirls.push({
          x: event.clientX,
          y: event.clientY,
          directionX: lastDirectionX,
          directionY: lastDirectionY,
          side: i % 2 === 0 ? -1 : 1,
          angle: (i / 4) * Math.PI * 2,
          radius: 4 + i,
          age: 0,
          lifetime: 0.65 + Math.random() * 0.2,
        });
      }
      requestFrame();
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="water-wake-canvas"
    />
  );
}
