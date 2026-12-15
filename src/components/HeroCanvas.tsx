import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox, Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

interface ChocolateBarProps {
  scrollProgress: React.MutableRefObject<number>;
  mousePos: React.MutableRefObject<{ x: number; y: number }>;
}

const ChocolateSculpture: React.FC<ChocolateBarProps> = ({
  scrollProgress,
  mousePos,
}) => {
  const groupRef = useRef<THREE.Group>(null);

  const darkChocolateMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#1E0E07'),
        roughness: 0.14,
        metalness: 0.12,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        reflectivity: 1.0,
      }),
    []
  );

  const embossedMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#2A140A'),
        roughness: 0.12,
        metalness: 0.15,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
      }),
    []
  );

  const goldMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#D4AF72'),
        roughness: 0.2,
        metalness: 0.95,
      }),
    []
  );

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const t = state.clock.getElapsedTime();
    const scrollRot = scrollProgress.current * Math.PI * 1.25;
    const targetRotY = -0.42 + mousePos.current.x * 0.25 + scrollRot;
    const targetRotX = 0.24 + mousePos.current.y * 0.16 + scrollProgress.current * 0.35;
    const targetRotZ = -0.22 + Math.sin(t * 0.45) * 0.035;

    group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, targetRotY, Math.min(1, delta * 3.5));
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetRotX, Math.min(1, delta * 3.5));
    group.rotation.z = THREE.MathUtils.lerp(group.rotation.z, targetRotZ, Math.min(1, delta * 3.5));

    group.position.y = THREE.MathUtils.lerp(
      group.position.y,
      -scrollProgress.current * 0.9,
      Math.min(1, delta * 4)
    );
  });

  const segments = useMemo(() => {
    const items: [number, number][] = [];
    for (let ix = -1; ix <= 1; ix++) {
      for (let iy = -1.5; iy <= 1.5; iy += 1) {
        items.push([ix * 0.7, iy * 0.72]);
      }
    }
    return items;
  }, []);

  return (
    <Float speed={1.25} rotationIntensity={0.12} floatIntensity={0.36}>
      <group ref={groupRef} position={[0.15, 0.05, 0]} scale={0.94}>
        {/* Main Chocolate Slab */}
        <RoundedBox args={[2.3, 3.18, 0.26]} radius={0.07} smoothness={5} material={darkChocolateMat} />

        {/* Individual Beveled Chocolate Squares */}
        {segments.map(([x, y], idx) => (
          <RoundedBox
            key={idx}
            args={[0.6, 0.62, 0.11]}
            radius={0.04}
            smoothness={4}
            position={[x, y, 0.13]}
            material={embossedMat}
          />
        ))}

        {/* Central Botanical Medallion */}
        <mesh position={[0, 0, 0.195]} rotation={[Math.PI / 2, 0, 0]} material={embossedMat}>
          <cylinderGeometry args={[0.42, 0.46, 0.05, 48]} />
        </mesh>
        <mesh position={[0, 0, 0.224]} material={goldMat}>
          <torusGeometry args={[0.37, 0.011, 16, 64]} />
        </mesh>
        <mesh position={[0, 0, 0.23]} scale={[0.52, 1, 0.35]} material={goldMat}>
          <sphereGeometry args={[0.15, 24, 24]} />
        </mesh>
      </group>
    </Float>
  );
};

export const HeroCanvas: React.FC<ChocolateBarProps> = ({ scrollProgress, mousePos }) => {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 6.2], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.4} color="#3B1E12" />
      <directionalLight position={[4, 5, 5]} intensity={2.8} color="#FFF1DC" />
      <spotLight
        position={[-5, 3, 4]}
        angle={0.45}
        penumbra={0.8}
        intensity={3.2}
        color="#C9A46A"
      />
      <pointLight position={[2, -4, 3]} intensity={2.1} color="#E4C99A" />

      <ChocolateSculpture scrollProgress={scrollProgress} mousePos={mousePos} />

      <Sparkles
        count={64}
        scale={[8.5, 6.8, 4]}
        size={2.6}
        speed={0.32}
        opacity={0.85}
        color="#E4C99A"
      />
    </Canvas>
  );
};
