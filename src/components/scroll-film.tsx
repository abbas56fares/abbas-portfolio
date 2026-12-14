"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** A continuous, scroll-scrubbed 3D camera journey. No frame sequence or looping footage. */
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
    if (!section || !stage || !canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" });
    } catch {
      const fallback = stage.querySelector<HTMLElement>(".cinematic-fallback");
      if (fallback) fallback.hidden = false;
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(stage.clientWidth, stage.clientHeight, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#080d0c");
    scene.fog = new THREE.FogExp2("#080d0c", 0.018);
    const camera = new THREE.PerspectiveCamera(48, stage.clientWidth / stage.clientHeight, 0.1, 140);
    camera.position.set(0, 2.2, 17);

    scene.add(new THREE.HemisphereLight(0x9ebbb2, 0x10100d, 1.45));
    const key = new THREE.PointLight(0x8de4c1, 85, 34); key.position.set(0, 3, -7); scene.add(key);
    const warm = new THREE.PointLight(0xe5a96b, 70, 28); warm.position.set(-5, -1, -17); scene.add(warm);
    const rim = new THREE.PointLight(0x65a9bd, 55, 30); rim.position.set(5, 2, -25); scene.add(rim);

    const world = new THREE.Group(); scene.add(world);
    const metal = new THREE.MeshStandardMaterial({ color: 0x293a35, metalness: 0.82, roughness: 0.28 });
    const glass = new THREE.MeshPhysicalMaterial({ color: 0x8acdb8, metalness: 0.35, roughness: 0.12, transmission: 0.35, transparent: true, opacity: 0.72, thickness: 0.6 });
    const mint = new THREE.MeshStandardMaterial({ color: 0x75e0b4, emissive: 0x1b805e, emissiveIntensity: 1.8, metalness: 0.5, roughness: 0.22 });
    const amber = new THREE.MeshStandardMaterial({ color: 0xe8b47a, emissive: 0x8a4a1c, emissiveIntensity: 1.25, metalness: 0.65, roughness: 0.25 });

    // A long architectural corridor: repeated structural ribs create depth, not repeated video frames.
    for (let z = 9; z >= -37; z -= 4) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(6.3, 0.035, 8, 100), z % 8 === 1 ? amber : mint);
      ring.position.set(0, 0, z); ring.rotation.x = Math.PI / 2; world.add(ring);
      const left = new THREE.Mesh(new THREE.BoxGeometry(0.055, 5.8, 0.055), metal); left.position.set(-6.25, 0, z); world.add(left);
      const right = left.clone(); right.position.x = 6.25; world.add(right);
    }

    const floor = new THREE.Mesh(new THREE.PlaneGeometry(15, 65, 1, 1), new THREE.MeshStandardMaterial({ color: 0x111a17, metalness: 0.72, roughness: 0.42 }));
    floor.rotation.x = -Math.PI / 2; floor.position.set(0, -3.15, -12); world.add(floor);
    const grid = new THREE.GridHelper(14, 42, 0x4d9c7d, 0x29473c); grid.position.set(0, -3.12, -12); (grid.material as THREE.Material).transparent = true; (grid.material as THREE.Material).opacity = 0.36; world.add(grid);

    // Four distinct installations along the camera path; the camera travels through each one.
    const installations: THREE.Group[] = [];
    const makeInstallation = (z: number, variant: number) => {
      const group = new THREE.Group(); group.position.z = z; world.add(group); installations.push(group);
      const base = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.8, 0.18, 64), metal); base.position.y = -1.75; group.add(base);
      const halo = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.045, 10, 100), variant % 2 ? amber : mint); halo.rotation.x = Math.PI / 2; halo.position.y = -1.62; group.add(halo);
      const core = new THREE.Mesh(new THREE.IcosahedronGeometry(variant === 2 ? 1.35 : 1.05, 1), variant % 2 ? glass : mint); core.position.y = 0.1; group.add(core);
      const wire = new THREE.Mesh(new THREE.IcosahedronGeometry(1.62, 1), new THREE.MeshBasicMaterial({ color: variant % 2 ? 0xe4ad71 : 0x80e6c0, wireframe: true, transparent: true, opacity: 0.56 })); wire.position.copy(core.position); group.add(wire);
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2;
        const panel = new THREE.Mesh(new THREE.BoxGeometry(0.72, 1.2 + (i % 3) * 0.35, 0.07), i % 3 === 0 ? amber : glass);
        panel.position.set(Math.cos(angle) * (3.05 + (i % 2) * 0.45), Math.sin(angle) * 1.2, Math.sin(angle) * 1.2);
        panel.lookAt(0, 0, 0); group.add(panel);
        const connector = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1.1, 6), mint);
        connector.position.set(Math.cos(angle) * 2.25, -0.45, Math.sin(angle) * 2.25); connector.rotation.z = Math.PI / 2; group.add(connector);
      }
      const orbit = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.025, 8, 100), variant % 2 ? mint : amber);
      orbit.rotation.set(0.85, 0.3, 0.2); group.add(orbit);
      return group;
    };
    makeInstallation(1, 0); makeInstallation(-10, 1); makeInstallation(-21, 2); makeInstallation(-32, 3);

    // Floating technical panels drift in depth and rotate subtly as the camera passes.
    const panels: THREE.Mesh[] = [];
    for (let i = 0; i < 42; i++) {
      const w = 0.45 + (i % 4) * 0.22; const h = 0.7 + (i % 5) * 0.18;
      const panel = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.035), i % 5 === 0 ? amber : (i % 2 ? glass : metal));
      const z = 8 - (i / 42) * 43;
      panel.position.set(Math.sin(i * 8.13) * (3.1 + (i % 3)), Math.cos(i * 3.7) * 2.4, z);
      panel.rotation.set(i * 0.12, i * 0.19, Math.sin(i) * 0.15);
      world.add(panel); panels.push(panel);
      const edge = new THREE.LineSegments(new THREE.EdgesGeometry(panel.geometry), new THREE.LineBasicMaterial({ color: 0x8de2bd, transparent: true, opacity: 0.5 }));
      edge.position.copy(panel.position); edge.rotation.copy(panel.rotation); world.add(edge);
    }

    // Fine particles and data points fill the entire journey with continuous parallax.
    const particleCount = 1700;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 15;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      positions[i * 3 + 2] = 12 - Math.random() * 54;
    }
    const particleGeometry = new THREE.BufferGeometry(); particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(particleGeometry, new THREE.PointsMaterial({ color: 0x9adfc1, size: 0.025, transparent: true, opacity: 0.72 })); scene.add(particles);

    let targetProgress = 0; let smoothProgress = 0; let raf = 0; let disposed = false;
    const lookTarget = new THREE.Vector3();
    const render = () => {
      if (disposed) return;
      smoothProgress += (targetProgress - smoothProgress) * 0.105;
      const p = smoothProgress;
      const travel = p * 42;
      camera.position.set(Math.sin(p * Math.PI * 2.1) * 1.15, 1.7 + Math.sin(p * Math.PI * 3) * 0.5, 15 - travel);
      lookTarget.set(Math.sin(p * Math.PI * 2.1 + 0.2) * 0.5, Math.sin(p * Math.PI * 2) * 0.22, camera.position.z - 7.5);
      camera.lookAt(lookTarget);
      camera.rotation.z = Math.sin(p * Math.PI * 2) * 0.018;
      installations.forEach((group, i) => {
        group.rotation.y = p * (i % 2 ? -1.4 : 1.8) + i * 0.55;
        group.rotation.x = Math.sin(p * Math.PI * 2 + i) * 0.08;
      });
      panels.forEach((panel, i) => { panel.rotation.y += Math.sin(p * 5 + i) * 0.0007; });
      particles.rotation.y = p * 0.11;
      renderer.render(scene, camera);
      if (progressRef.current) progressRef.current.style.width = `${p * 100}%`;
      if (counterRef.current) counterRef.current.textContent = `${String(Math.min(4, Math.floor(p * 4) + 1)).padStart(2, "0")} / 04`;
      raf = requestAnimationFrame(render);
    };

    const resize = () => {
      const w = Math.max(1, stage.clientWidth); const h = Math.max(1, stage.clientHeight);
      camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h, false);
    };
    const observer = new ResizeObserver(resize); observer.observe(stage);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.registerPlugin(ScrollTrigger);
    const trigger = reduced ? null : ScrollTrigger.create({
      trigger: section, start: "top top", end: "bottom bottom", pin: stage,
      scrub: 0.8, invalidateOnRefresh: true,
      onUpdate: (self) => { targetProgress = self.progress; },
    });
    if (reduced) targetProgress = 0.18;
    render();
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 300);

    return () => {
      disposed = true; cancelAnimationFrame(raf); window.clearTimeout(refresh);
      trigger?.kill(); observer.disconnect();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points || object instanceof THREE.LineSegments) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      renderer.dispose();
    };
  }, []);

  return (
    <section className="cinematic-sequence" ref={sectionRef} aria-label="A continuous scroll-controlled 3D journey through a digital engineering world">
      <div className="cinematic-stage" ref={stageRef}>
        <canvas ref={canvasRef} className="cinematic-canvas" aria-label="A continuous 3D camera journey through a futuristic engineering environment" />
        <div className="cinematic-fallback" hidden>WebGL is unavailable in this browser. Continue scrolling to explore the portfolio.</div>
        <div className="cinematic-vignette" />
        <div className="cinematic-copy">
          <p className="eyebrow"><span className="availability-dot" /> A CONTINUOUS DIGITAL JOURNEY</p>
          <h2>Ideas take<br /><em>form.</em></h2>
          <p className="cinematic-description">Move through the layers. Follow the system as it comes to life.</p>
        </div>
        <div className="cinematic-bottomline">
          <span>AN ENGINEERING MINDSET / IN MOTION</span>
          <span className="cinematic-counter" ref={counterRef}>01 / 04</span>
        </div>
        <div className="cinematic-progress-track"><span ref={progressRef} /></div>
        <div className="cinematic-scroll-cue">KEEP SCROLLING <span>↓</span></div>
      </div>
    </section>
  );
}
