"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const framePaths = Array.from({ length: 200 }, (_, index) =>
  `/sequences/intro/frame-${String(index + 1).padStart(3, "0")}.webp`,
);

export function ScrollFilm() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const progress = progressRef.current;
    const counter = counterRef.current;
    const context = canvas?.getContext("2d", { alpha: false });
    if (!section || !stage || !canvas || !context) return;

    gsap.registerPlugin(ScrollTrigger);
    let currentFrame = -1;
    const frames = framePaths.map((path) => {
      const image = new Image();
      image.src = path;
      return image;
    });

    const resizeCanvas = () => {
      const bounds = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(bounds.width * dpr));
      canvas.height = Math.max(1, Math.round(bounds.height * dpr));
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (currentFrame >= 0) drawFrame(currentFrame);
    };

    const drawFrame = (index: number) => {
      const image = frames[index];
      if (!image?.complete || !image.naturalWidth) return;
      currentFrame = index;
      const width = stage.clientWidth;
      const height = stage.clientHeight;
      const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
      const drawWidth = image.naturalWidth * scale;
      const drawHeight = image.naturalHeight * scale;
      const x = (width - drawWidth) / 2;
      const y = (height - drawHeight) / 2;
      context.fillStyle = "#101210";
      context.fillRect(0, 0, width, height);
      context.drawImage(image, x, y, drawWidth, drawHeight);
      if (progress) progress.style.width = `${(index / (frames.length - 1)) * 100}%`;
      if (counter) counter.textContent = `${String(index + 1).padStart(2, "0")} / ${String(frames.length).padStart(2, "0")}`;
    };

    const onFrameReady = () => {
      if (currentFrame < 0) drawFrame(0);
    };
    frames.forEach((image) => image.addEventListener("load", onFrameReady));
    resizeCanvas();
    drawFrame(0);

    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(stage);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const trigger = prefersReducedMotion ? null : ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      pin: stage,
      scrub: 0.65,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const frameIndex = Math.min(frames.length - 1, Math.round(self.progress * (frames.length - 1)));
        if (frameIndex !== currentFrame) drawFrame(frameIndex);
      },
    });

    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 250);

    return () => {
      window.clearTimeout(refresh);
      resizeObserver.disconnect();
      trigger?.kill();
      frames.forEach((image) => image.removeEventListener("load", onFrameReady));
      context.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, []);

  return (
    <section className="cinematic-sequence" ref={sectionRef} aria-label="Scroll-controlled cinematic sequence">
      <div className="cinematic-stage" ref={stageRef}>
        <canvas ref={canvasRef} className="cinematic-canvas" aria-label="A futuristic engineering workspace transforms as you scroll" />
        <div className="cinematic-vignette" />
        <div className="cinematic-copy">
          <p className="eyebrow"><span className="availability-dot" /> SCROLL-DRIVEN SEQUENCE</p>
          <h2>Ideas take<br /><em>form.</em></h2>
          <p className="cinematic-description">A system comes to life, one layer at a time.</p>
        </div>
        <div className="cinematic-bottomline">
          <span>AN ENGINEERING MINDSET / IN MOTION</span>
          <span className="cinematic-counter" ref={counterRef}>001 / 200</span>
        </div>
        <div className="cinematic-progress-track"><span ref={progressRef} /></div>
        <div className="cinematic-scroll-cue">KEEP SCROLLING <span>↓</span></div>
      </div>
    </section>
  );
}
