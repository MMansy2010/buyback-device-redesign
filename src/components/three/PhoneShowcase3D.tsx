import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Float, Lightformer, OrbitControls, useGLTF } from '@react-three/drei';

export interface PhoneFinish {
  id: string;
  name: string;
  hex: string;
  accent: string;
}

export const PHONE_FINISHES: PhoneFinish[] = [
  { id: 'natural', name: 'Natural Studio', hex: '#A39E93', accent: '#E5E7EB' },
  { id: 'obsidian', name: 'Obsidian Key', hex: '#26292D', accent: '#93C5FD' },
  { id: 'emerald', name: 'Emerald Rim', hex: '#284540', accent: '#10B981' },
];

export type HotspotId = 'display' | 'battery' | 'chassis';

const MODEL_PATH = '/models/iphone_15_pro.glb';

interface RealPhoneModelProps {
  activeHotspot: HotspotId | null;
  reducedMotion: boolean;
}

const RealPhoneModel: React.FC<RealPhoneModelProps> = ({ activeHotspot, reducedMotion }) => {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF(MODEL_PATH);

  // Clone and normalize bounding box so the GLB is centered at origin and ~3.15 units tall
  const normalizedScene = useMemo(() => {
    const clone = scene.clone(true);

    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        const mat = mesh.material;
        if (mat && !Array.isArray(mat) && 'envMapIntensity' in mat) {
          (mat as THREE.MeshStandardMaterial).envMapIntensity = 1.35;
        }
      }
    });

    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const scale = 3.15 / maxDim;

    clone.scale.setScalar(scale);
    clone.position.set(-center.x * scale, -center.y * scale, -center.z * scale);

    return clone;
  }, [scene]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const pointerX = reducedMotion ? 0 : state.pointer.x * 0.14;
    const pointerY = reducedMotion ? 0 : state.pointer.y * 0.08;
    const idleWave = reducedMotion ? -0.24 : Math.sin(state.clock.elapsedTime * 0.45) * 0.24 - 0.2;

    const targetRotY =
      (activeHotspot === 'chassis'
        ? Math.PI * 0.82
        : activeHotspot === 'battery'
        ? -0.4
        : activeHotspot === 'display'
        ? 0.05
        : idleWave) + pointerX;

    const targetRotX =
      (activeHotspot === 'display' ? 0.03 : activeHotspot === 'chassis' ? 0.08 : 0.04) - pointerY;

    const lerpFactor = reducedMotion ? 1 : Math.min(1, delta * 3.5);

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      lerpFactor
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotX,
      lerpFactor
    );
  });

  return (
    <group ref={groupRef}>
      <primitive object={normalizedScene} />
    </group>
  );
};

interface PhoneShowcase3DProps {
  finish: PhoneFinish;
  activeHotspot: HotspotId | null;
  reducedMotion?: boolean;
}

export const PhoneShowcase3D: React.FC<PhoneShowcase3DProps> = ({
  finish,
  activeHotspot,
  reducedMotion = false,
}) => {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.12, 5.0], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="w-full h-full touch-pan-y"
    >
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 5, 4]} intensity={1.7} color="#FFFFFF" />
      <directionalLight position={[-4, 2, -3]} intensity={1.2} color={finish.accent} />
      <spotLight position={[0, 6, 3]} angle={0.35} penumbra={0.85} intensity={1.3} color="#F7F7F5" />

      {/* Offline Studio Lightformers for realistic titanium & sapphire glass reflections */}
      <Environment resolution={256}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer
            form="rect"
            intensity={3.2}
            color="#FFFFFF"
            position={[0, 5, -2]}
            scale={[10, 4, 1]}
          />
          <Lightformer
            form="rect"
            intensity={2.4}
            color={finish.accent}
            position={[-5, 1, 2]}
            scale={[4, 8, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={2.6}
            color="#E2E4E0"
            position={[5, -1, 3]}
            scale={[4, 8, 1]}
            target={[0, 0, 0]}
          />
        </group>
      </Environment>

      <Float
        speed={reducedMotion ? 0 : 1.3}
        rotationIntensity={reducedMotion ? 0 : 0.1}
        floatIntensity={reducedMotion ? 0 : 0.22}
      >
        <RealPhoneModel activeHotspot={activeHotspot} reducedMotion={reducedMotion} />
      </Float>

      <ContactShadows
        position={[0, -1.9, 0]}
        opacity={0.48}
        scale={7}
        blur={2.4}
        far={4}
        color="#050808"
      />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 3.2}
        maxPolarAngle={(Math.PI * 2) / 2.9}
        rotateSpeed={0.65}
      />
    </Canvas>
  );
};

export default PhoneShowcase3D;
