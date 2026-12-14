"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { ArrowUpRight, ChevronDown, Orbit, X } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects, type Project } from "@/content/projects";

function TechnologyPlanet({ progress }: { progress: number }) {
  const group = useRef<THREE.Group>(null);
  const points = useRef<THREE.Points>(null);
  const rings = useRef<THREE.Group>(null);

  const particleData = useMemo(() => {
    const count = 720;
    const positions = new Float32Array(count * 3);
    const targets = new Float32Array(count * 3);
    const randoms = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = Math.PI * (3 - Math.sqrt(5)) * i;
      const tx = Math.cos(theta) * radius * 1.42;
      const ty = y * 1.42;
      const tz = Math.sin(theta) * radius * 1.42;
      targets.set([tx, ty, tz], i * 3);
      const seed = (Math.sin(i * 127.1) * 43758.5453) % 1;
      const normalizedSeed = Math.abs(seed);
      const spread = 2.3 + normalizedSeed * 1.5;
      positions.set([tx * spread, ty * spread, tz * spread], i * 3);
      randoms[i] = normalizedSeed;
    }
    return { positions, targets, randoms };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const cycle = (progress * projects.length) % 1;
    const assembly = 0.62 + 0.38 * (0.5 + 0.5 * Math.cos(cycle * Math.PI * 2));
    if (group.current) {
      group.current.rotation.y += delta * 0.12;
      group.current.rotation.x = Math.sin(t * 0.18) * 0.12;
      group.current.scale.setScalar(0.94 + assembly * 0.06);
    }
    if (rings.current) {
      rings.current.rotation.z += delta * 0.08;
      rings.current.rotation.x = Math.sin(t * 0.22) * 0.12;
    }
    if (points.current) {
      const attr = points.current.geometry.attributes.position as THREE.BufferAttribute;
      const arr = attr.array as Float32Array;
      for (let i = 0; i < particleData.randoms.length; i++) {
        const j = i * 3;
        const scatter = 1 + (1 - assembly) * (0.8 + particleData.randoms[i] * 1.2);
        const pulse = 1 + Math.sin(t * 1.1 + particleData.randoms[i] * 9) * 0.012;
        arr[j] = particleData.targets[j] * scatter * pulse;
        arr[j + 1] = particleData.targets[j + 1] * scatter * pulse;
        arr[j + 2] = particleData.targets[j + 2] * scatter * pulse;
      }
      attr.needsUpdate = true;
    }
  });

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[1.28, 3]} />
        <meshStandardMaterial color="#789b8a" wireframe transparent opacity={0.16} metalness={0.8} roughness={0.25} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.18, 48, 48]} />
        <meshBasicMaterial color="#9dc8ae" transparent opacity={0.035} />
      </mesh>
      <points ref={points}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particleData.positions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#c6a783" size={0.025} sizeAttenuation transparent opacity={0.9} />
      </points>
      <group ref={rings}>
        {[1.62, 1.82, 2.02].map((radius, index) => (
          <mesh key={radius} rotation={[index * 0.78, index * 0.34, index * 0.48]}>
            <torusGeometry args={[radius, index === 1 ? 0.008 : 0.004, 8, 160]} />
            <meshBasicMaterial color={index === 1 ? "#c6a783" : "#789b8a"} transparent opacity={index === 1 ? 0.7 : 0.32} />
          </mesh>
        ))}
      </group>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.18, 0.006, 6, 160]} />
        <meshBasicMaterial color="#d9c5a5" transparent opacity={0.32} />
      </mesh>
      <pointLight position={[0, 0, 0]} intensity={2.4} color="#8eb6a0" distance={5} />
    </group>
  );
}

function PlanetScene({ progress }: { progress: number }) {
  return (
    <>
      <ambientLight intensity={0.55} />
      <pointLight position={[4, 3, 5]} intensity={26} color="#d7b991" />
      <pointLight position={[-4, -2, -3]} intensity={18} color="#5c9b83" />
      <Suspense fallback={null}><TechnologyPlanet progress={progress} /></Suspense>
    </>
  );
}

function OrbitCard({
  project, offset, active, onSelect
}: {
  project: Project; offset: number; active: boolean; onSelect: () => void;
}) {
  const angle = offset * 0.9;
  const x = active ? 0 : Math.sin(angle) * 34;
  const y = active ? 0 : (1 - Math.cos(angle)) * 24;
  const scale = active ? 1 : Math.max(0.68, 0.88 - Math.abs(offset) * 0.045);
  const opacity = active ? 1 : Math.max(0.2, 0.68 - Math.abs(offset) * 0.13);
  const z = active ? 5 : 2 - Math.abs(offset);
  return (
    <button
      type="button"
      className={`project-orbit-card ${active ? "is-active" : ""}`}
      style={{
        transform: `translate(-50%, -50%) translate3d(${x}vw, ${y}vh, ${z * 10}px) scale(${scale})`,
        opacity,
        zIndex: 20 - Math.abs(offset),
        pointerEvents: Math.abs(offset) <= 1.25 ? "auto" : "none"
      }}
      onClick={onSelect}
      aria-label={`Select ${project.title}`}
      aria-current={active ? "true" : undefined}
    >
      <span className="orbit-card-top"><span>{project.number} / {project.category}</span><ArrowUpRight size={15}/></span>
      <span className="orbit-card-art" style={{ background: project.gradient }}>
        <span>{project.monogram}</span><i />
      </span>
      <span className="orbit-card-title">{project.title}</span>
      <span className="orbit-card-description">{project.description}</span>
      <span className="orbit-card-tags">{project.stack.slice(0, 3).map((tag) => <i key={tag}>{tag}</i>)}</span>
    </button>
  );
}

export function ProjectOrbit() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [manualActive, setManualActive] = useState<number | null>(null);
  const activeIndex = manualActive ?? Math.min(projects.length - 1, Math.round(progress * (projects.length - 1)));
  const active = projects[activeIndex];

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setProgress(0);
      return;
    }
    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: () => `+=${Math.max(window.innerHeight * (projects.length + 0.7), 2200)}`,
      pin: stage,
      scrub: 0.7,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        setProgress(self.progress);
        setManualActive(null);
      }
    });
    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 200);
    return () => {
      window.clearTimeout(refreshId);
      trigger.kill();
    };
  }, []);

  const selectProject = (index: number) => {
    setManualActive(index);
    setDetailsOpen(true);
    const section = sectionRef.current;
    if (!section) return;
    const y = section.getBoundingClientRect().top + window.scrollY + (index / Math.max(1, projects.length - 1)) * window.innerHeight * (projects.length + 0.7);
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  const orbitIndex = progress * (projects.length - 1);
  return (
    <section className="project-orbit-section" id="work" ref={sectionRef} aria-label="Selected projects orbit">
      <div className="project-orbit-stage" ref={stageRef}>
        <div className="project-orbit-heading">
          <p className="eyebrow"><span className="availability-dot" /> 03 / SELECTED WORK</p>
          <h2>Built around<br/><em>the problem.</em></h2>
          <p className="orbit-instruction">Scroll to move through the projects. Select the one at the center to explore it.</p>
        </div>
        <div className="planet-glow" />
        <div className="planet-canvas" aria-hidden="true">
          <Canvas camera={{ position: [0, 0, 7.6], fov: 42 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
            <PlanetScene progress={progress} />
          </Canvas>
        </div>
        <div className="planet-caption"><Orbit size={13}/> TECHNOLOGY SYSTEM <span>·</span> {String(activeIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</div>
        <div className="project-orbit-track">
          {projects.map((project, index) => (
            <OrbitCard
              key={project.slug}
              project={project}
              offset={index - orbitIndex}
              active={index === activeIndex}
              onSelect={() => selectProject(index)}
            />
          ))}
        </div>
        <div className="project-orbit-side">
          <span>SCROLL TO NAVIGATE</span><i /><span>SELECT A PROJECT</span>
        </div>
        <div className="project-orbit-progress"><span style={{ transform: `scaleX(${progress})` }} /></div>
        <button className="orbit-explore" onClick={() => setDetailsOpen((open) => !open)}>
          {detailsOpen ? "CLOSE PROJECT DETAILS" : "EXPLORE SELECTED PROJECT"} <ArrowUpRight size={14}/>
        </button>
        {detailsOpen && (
          <aside className="project-orbit-details">
            <button className="orbit-details-close" onClick={() => setDetailsOpen(false)} aria-label="Close project details"><X size={16}/></button>
            <p className="eyebrow">{active.status} / {active.year}</p>
            <h3>{active.title}</h3>
            <p>{active.overview}</p>
            <div><b>THE CHALLENGE</b><p>{active.challenge}</p></div>
            <div><b>THE APPROACH</b><p>{active.approach}</p></div>
            <div className="orbit-detail-stack">{active.stack.map((item) => <span key={item}>{item}</span>)}</div>
            <a href={`/projects/${active.slug}`} className="orbit-detail-link">OPEN PROJECT PAGE <ArrowUpRight size={14}/></a>
          </aside>
        )}
        <div className="orbit-scroll-cue"><ChevronDown size={14}/> KEEP SCROLLING</div>
      </div>
    </section>
  );
}
