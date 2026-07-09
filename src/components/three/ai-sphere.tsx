"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function CoreSphere() {
  const group = useRef<THREE.Group>(null);
  const mesh = useRef<THREE.Mesh>(null);
  const ring = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();
    if (group.current) {
      group.current.position.y = Math.sin(elapsed * 1.2) * 0.15;
      group.current.rotation.z = Math.sin(elapsed * 0.55) * 0.08;
    }
    if (mesh.current) {
      mesh.current.rotation.y = elapsed * 0.25;
      mesh.current.rotation.x = Math.sin(elapsed * 0.5) * 0.12;
    }
    if (ring.current) {
      ring.current.rotation.z = elapsed * 0.32;
      ring.current.rotation.x = 1.15 + Math.sin(elapsed * 0.4) * 0.12;
    }
  });

  return (
    <group ref={group}>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[1.55, 5]} />
        <meshStandardMaterial
          color="#7c3aed"
          emissive="#2f0f8f"
          emissiveIntensity={1.7}
          roughness={0.24}
          metalness={0.74}
          wireframe
        />
      </mesh>
      <mesh ref={ring}>
        <torusGeometry args={[2.05, 0.012, 16, 180]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.72} />
      </mesh>
      <mesh rotation={[1.25, 0.3, -0.4]}>
        <torusGeometry args={[2.45, 0.009, 16, 180]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.28} />
      </mesh>
    </group>
  );
}

function ParticleField() {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const count = 760;
    const array = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const radius = 2.6 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      array[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      array[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      array[i * 3 + 2] = radius * Math.cos(phi);
    }
    return array;
  }, []);

  useFrame((state) => {
    if (points.current) {
      points.current.rotation.y = state.clock.getElapsedTime() * 0.045;
      points.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.2) * 0.08;
    }
  });

  return (
    <points ref={points} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial transparent color="#8be9ff" size={0.018} sizeAttenuation depthWrite={false} opacity={0.75} />
    </points>
  );
}

export function AISphere() {
  return (
    <div className="absolute inset-0">
      <Canvas camera={{ position: [0, 0, 7], fov: 42 }} dpr={[1, 1.7]} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={1.1} />
        <pointLight position={[4, 4, 5]} intensity={22} color="#00d4ff" />
        <pointLight position={[-4, -3, 4]} intensity={16} color="#7c3aed" />
        <CoreSphere />
        <ParticleField />
      </Canvas>
    </div>
  );
}
