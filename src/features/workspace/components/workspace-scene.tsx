"use client";

import { Canvas } from "@react-three/fiber";
import { Float, Html, OrbitControls, PresentationControls } from "@react-three/drei";
import { Suspense, useMemo, useState } from "react";
import * as THREE from "three";
import { ArrowUpRight, Box, Cpu, Database, Layers3, Workflow } from "lucide-react";

type Part = { id: string; label: string; subtitle: string; color: string; position: [number, number, number]; icon: typeof Cpu; description: string };
const parts: Part[] = [
  { id: "frontend", label: "Frontend", subtitle: "The experience", color: "#d4b28c", position: [-1.45, 0.85, 0.15], icon: Layers3, description: "Interfaces, interactions and the experience people use." },
  { id: "backend", label: "Backend", subtitle: "The application", color: "#8eaa9b", position: [0, 0.15, 0.2], icon: Cpu, description: "Business rules, APIs and the logic connecting each part." },
  { id: "data", label: "Data layer", subtitle: "The memory", color: "#9b98c5", position: [1.4, -0.6, 0.1], icon: Database, description: "Structured storage, relationships and reliable access to data." },
  { id: "automation", label: "Automation", subtitle: "The connections", color: "#c58f78", position: [0.1, -1.1, 0.25], icon: Workflow, description: "Integrations and repeatable workflows that connect services." }
];

function SelectableBlock({ part, selected, onSelect }: { part: Part; selected: boolean; onSelect: (id: string) => void }) {
  const geometry = useMemo(() => new THREE.BoxGeometry(1.05, 0.58, 0.5), []);
  return (
    <group position={part.position} onClick={(event) => { event.stopPropagation(); onSelect(part.id); }}>
      <mesh geometry={geometry}>
        <meshStandardMaterial color={part.color} roughness={0.32} metalness={0.16} emissive={selected ? part.color : "#000000"} emissiveIntensity={selected ? 0.16 : 0} />
      </mesh>
      <mesh position={[0, 0, 0.27]}><planeGeometry args={[0.92, 0.44]}/><meshBasicMaterial color="#151716" transparent opacity={0.82}/></mesh>
      <Html position={[0, 0, 0.29]} transform distanceFactor={5} center>
        <button className={`scene-label ${selected ? "selected" : ""}`} onClick={(event) => { event.stopPropagation(); onSelect(part.id); }}>{part.label}<span>{part.subtitle}</span></button>
      </Html>
      {selected && <mesh position={[0, 0, -0.02]}><boxGeometry args={[1.13, 0.66, 0.58]}/><meshBasicMaterial color="#e7c59e" wireframe transparent opacity={0.65}/></mesh>}
    </group>
  );
}

function Scene({ selected, onSelect }: { selected: string; onSelect: (id: string) => void }) {
  return (
    <>
      <ambientLight intensity={1.4}/>
      <directionalLight position={[4, 5, 5]} intensity={2.2}/>
      <pointLight position={[-4, -2, 3]} intensity={35} color="#d6b18a"/>
      <Float speed={1.1} rotationIntensity={0.12} floatIntensity={0.2}>
        <group rotation={[-0.22, -0.45, 0.05]}>
          <mesh position={[0, 0, -0.38]}><boxGeometry args={[4.3, 3.1, 0.12]}/><meshStandardMaterial color="#252a27" metalness={0.55} roughness={0.6}/></mesh>
          {parts.map((part) => <SelectableBlock key={part.id} part={part} selected={selected === part.id} onSelect={onSelect}/>)}
          <mesh position={[0, 0, -0.48]}><boxGeometry args={[4.45, 3.25, 0.08]}/><meshBasicMaterial color="#a28b72" wireframe transparent opacity={0.22}/></mesh>
        </group>
      </Float>
      <OrbitControls enablePan={false} minDistance={6} maxDistance={9} minPolarAngle={0.8} maxPolarAngle={2.25}/>
    </>
  );
}

export default function WorkspaceScene() {
  const [selected, setSelected] = useState("backend");
  const active = parts.find((part) => part.id === selected) ?? parts[1];
  const Icon = active.icon;
  return (
    <div className="workspace-interactive">
      <div className="workspace-canvas">
        <Canvas camera={{ position: [0, 0, 7.3], fov: 38 }} dpr={[1, 1.6]} gl={{ antialias: true, alpha: true }} fallback={<div className="scene-fallback">Interactive 3D preview unavailable in this browser.</div>}>
          <Suspense fallback={null}><Scene selected={selected} onSelect={setSelected}/></Suspense>
        </Canvas>
        <div className="canvas-hint"><span className="hint-dot"/> DRAG TO ROTATE <span>·</span> SELECT A COMPONENT</div>
      </div>
      <aside className="workspace-inspector">
        <div className="inspector-top"><span>COMPONENT INSPECTOR</span><span>0{parts.findIndex((part) => part.id === selected) + 1} / 04</span></div>
        <div className="inspector-icon"><Icon size={24}/></div>
        <p className="eyebrow">{active.subtitle}</p>
        <h3>{active.label}</h3>
        <p className="inspector-description">{active.description}</p>
        <div className="inspector-selector">{parts.map((part) => <button key={part.id} className={selected === part.id ? "active" : ""} onClick={() => setSelected(part.id)}><span style={{ background: part.color }}/>{part.label}<ArrowUpRight size={13}/></button>)}</div>
        <div className="inspector-bottom"><Box size={14}/> A PRODUCT IS MORE THAN ITS PARTS.</div>
      </aside>
    </div>
  );
}
