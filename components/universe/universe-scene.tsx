"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { divisions } from "@/lib/site";

type SceneProps = {
  active: number;
  onSelect: (index: number) => void;
  reducedMotion: boolean;
  quality: "low" | "high";
};

const RADIUS = 3;

function spherePositions(
  count: number,
  radius: number,
): Array<[number, number, number]> {
  const golden = Math.PI * (3 - Math.sqrt(5));
  const points: Array<[number, number, number]> = [];
  for (let i = 0; i < count; i += 1) {
    const y = count === 1 ? 0 : 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    points.push([
      Math.cos(theta) * r * radius,
      y * radius,
      Math.sin(theta) * r * radius,
    ]);
  }
  return points;
}

function Core() {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.15;
  });
  return (
    <group ref={ref}>
      <mesh>
        <icosahedronGeometry args={[0.62, 1]} />
        <meshStandardMaterial
          color="#5fe6d9"
          emissive="#5fe6d9"
          emissiveIntensity={0.6}
          wireframe
          transparent
          opacity={0.55}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.2, 32, 32]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#8cf2e8"
          emissiveIntensity={3}
        />
      </mesh>
    </group>
  );
}

function DivisionNode({
  position,
  active,
  onSelect,
}: {
  position: [number, number, number];
  active: boolean;
  onSelect: () => void;
}) {
  const mesh = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    if (!mesh.current) return;
    mesh.current.rotation.y += delta * 0.25;
    const target = active ? 1.35 : hovered ? 1.15 : 1;
    mesh.current.scale.setScalar(
      THREE.MathUtils.lerp(mesh.current.scale.x, target, 0.12),
    );
  });

  return (
    <mesh
      ref={mesh}
      position={position}
      onClick={(event) => {
        event.stopPropagation();
        onSelect();
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
    >
      <icosahedronGeometry args={[0.32, 1]} />
      <meshStandardMaterial
        color={active ? "#8cf2e8" : "#5fe6d9"}
        emissive={active ? "#8cf2e8" : "#5fe6d9"}
        emissiveIntensity={active ? 1.8 : hovered ? 1.1 : 0.45}
        roughness={0.25}
        metalness={0.35}
      />
    </mesh>
  );
}

function Connections({
  positions,
  active,
}: {
  positions: Array<[number, number, number]>;
  active: number;
}) {
  const base = useMemo(() => {
    const points: THREE.Vector3[] = [];
    for (const position of positions) {
      points.push(new THREE.Vector3(0, 0, 0), new THREE.Vector3(...position));
    }
    return new THREE.BufferGeometry().setFromPoints(points);
  }, [positions]);

  const activeGeometry = useMemo(
    () =>
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(...positions[active]),
      ]),
    [positions, active],
  );

  return (
    <>
      <lineSegments geometry={base}>
        <lineBasicMaterial color="#5fe6d9" transparent opacity={0.12} />
      </lineSegments>
      <lineSegments geometry={activeGeometry}>
        <lineBasicMaterial color="#8cf2e8" transparent opacity={0.6} />
      </lineSegments>
    </>
  );
}

function StarField({ count }: { count: number }) {
  const positions = useMemo(() => {
    const array = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const r = 12 + Math.random() * 10;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      array[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      array[i * 3 + 1] = r * Math.cos(phi);
      array[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    return array;
  }, [count]);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#aeb8c4"
        transparent
        opacity={0.55}
        sizeAttenuation
      />
    </points>
  );
}

function Orbit({
  active,
  onSelect,
  reducedMotion,
  quality,
}: SceneProps) {
  const group = useRef<THREE.Group>(null);
  const positions = useMemo(
    () => spherePositions(divisions.length, RADIUS),
    [],
  );

  useFrame((state, delta) => {
    if (!group.current) return;
    if (!reducedMotion) group.current.rotation.y += delta * 0.07;
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      state.pointer.y * 0.18,
      0.04,
    );
  });

  return (
    <group ref={group}>
      <Core />
      <Connections positions={positions} active={active} />
      {positions.map((position, index) => (
        <DivisionNode
          key={divisions[index].slug}
          position={position}
          active={active === index}
          onSelect={() => onSelect(index)}
        />
      ))}
      <StarField count={quality === "high" ? 420 : 160} />
    </group>
  );
}

export function UniverseScene(props: SceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 42 }}
      dpr={props.quality === "high" ? [1, 2] : [1, 1.5]}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      style={{ touchAction: "pan-y" }}
    >
      <ambientLight intensity={0.7} />
      <pointLight position={[5, 5, 5]} intensity={55} color="#8cf2e8" />
      <pointLight position={[-5, -3, 2]} intensity={30} color="#8b7cf6" />
      <Orbit {...props} />
    </Canvas>
  );
}
