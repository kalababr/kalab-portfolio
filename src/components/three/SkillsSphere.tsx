import { Canvas, useFrame } from "@react-three/fiber";
import { Billboard, Text } from "@react-three/drei";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";

const SKILLS = [
  "TypeScript", "React", "Next.js", "Node.js", "Python", "Java",
  "HTML", "CSS", "Tailwind", "PostgreSQL", "REST APIs", "Git",
  "Docker", "Linux", "Figma", "GraphQL", "Redis", "CI/CD",
  "Data Structures", "Algorithms", "OOP", "SQL", "Framer Motion", "Three.js",
];

function fibonacciSphere(n: number, radius: number) {
  const pts: [number, number, number][] = [];
  const phi = Math.PI * (Math.sqrt(5) - 1);
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = phi * i;
    pts.push([Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius]);
  }
  return pts;
}

function SkillLabel({ position, label }: { position: [number, number, number]; label: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <Billboard position={position}>
      <Text
        fontSize={hovered ? 0.34 : 0.28}
        color={hovered ? "#C8922A" : "#ffffff"}
        anchorX="center"
        anchorY="middle"
        outlineWidth={hovered ? 0.005 : 0}
        outlineColor="#C8922A"
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = "pointer"; }}
        onPointerOut={() => { setHovered(false); document.body.style.cursor = "auto"; }}
      >
        {label}
      </Text>
    </Billboard>
  );
}

function Cloud() {
  const group = useRef<THREE.Group>(null);
  const targetRot = useRef({ x: 0, y: 0 });
  const positions = useMemo(() => fibonacciSphere(SKILLS.length, 3.2), []);

  useFrame((state, dt) => {
    if (!group.current) return;
    targetRot.current.y = state.pointer.x * 0.6;
    targetRot.current.x = -state.pointer.y * 0.4;
    group.current.rotation.y += (targetRot.current.y - group.current.rotation.y) * 0.05 + dt * 0.08;
    group.current.rotation.x += (targetRot.current.x - group.current.rotation.x) * 0.05;
  });

  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[3.2, 32, 32]} />
        <meshBasicMaterial color="#C8922A" wireframe transparent opacity={0.06} />
      </mesh>
      {positions.map((p, i) => (
        <SkillLabel key={SKILLS[i]} position={p} label={SKILLS[i]} />
      ))}
    </group>
  );
}

export default function SkillsSphere() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 8], fov: 50 }}
      style={{ position: "absolute", inset: 0 }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 5, 5]} intensity={1.2} color="#C8922A" />
      <Cloud />
    </Canvas>
  );
}