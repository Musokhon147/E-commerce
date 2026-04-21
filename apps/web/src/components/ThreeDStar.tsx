import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Signature 3D element — floating extruded brand star (4-point) that slowly
 * rotates, wobbles organically, and follows the cursor slightly.
 * Used as a visual accent on the landing page.
 */
function Star() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y += 0.004;
    ref.current.rotation.x =
      state.pointer.y * 0.3 + Math.sin(state.clock.elapsedTime * 0.5) * 0.08;
    ref.current.rotation.z = state.pointer.x * 0.2;
  });

  // 4-point concave star shape
  const shape = new THREE.Shape();
  const spikes = 4;
  const outer = 1;
  const inner = 0.35;
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (i * Math.PI) / spikes - Math.PI / 2;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const extrudeSettings = {
    depth: 0.3,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.04,
    bevelSegments: 3,
  };

  return (
    <Float floatIntensity={0.8} rotationIntensity={0.3} speed={1.5}>
      <mesh ref={ref} scale={1.2}>
        <extrudeGeometry args={[shape, extrudeSettings]} />
        <MeshDistortMaterial
          color="#e76a3a"
          metalness={0.55}
          roughness={0.25}
          distort={0.18}
          speed={1.8}
        />
      </mesh>
    </Float>
  );
}

export function ThreeDStar({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none ${className}`} aria-hidden>
      <Canvas
        camera={{ position: [0, 0, 4], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[3, 5, 5]} intensity={1.2} />
        <directionalLight position={[-3, -2, 2]} intensity={0.4} color="#ffd9c2" />
        <Suspense fallback={null}>
          <Star />
        </Suspense>
      </Canvas>
    </div>
  );
}
