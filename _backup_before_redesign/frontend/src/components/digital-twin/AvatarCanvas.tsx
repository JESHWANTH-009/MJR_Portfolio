import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, OrbitControls, useAnimations, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { TwinState } from '@/types/portfolio';
import { PROFILE_CONFIG } from '@/data/portfolioData';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface AvatarCanvasProps {
  twinState: TwinState;
}

const STATE_RING_COLORS: Record<TwinState, string> = {
  idle: '#3B82F6',
  greeting: '#22D3EE',
  listening: '#10B981',
  thinking: '#8B5CF6',
  speaking: '#22D3EE',
  explaining: '#60A5FA',
  transitioning: '#A78BFA',
};

function GLBAvatarModel({ twinState }: { twinState: TwinState }) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene, animations } = useGLTF(PROFILE_CONFIG.avatar.modelUrl);
  const { actions, names } = useAnimations(animations, groupRef);

  const clonedScene = useMemo(() => scene.clone(true), [scene]);

  useEffect(() => {
    if (!names.length) return;
    // Map TwinState to available animation clip names, falling back cleanly to Idle/first clip
    const stateToClip: Record<TwinState, string> = {
      idle: 'Idle',
      greeting: 'Greeting',
      listening: 'Listening',
      thinking: 'Thinking',
      speaking: 'Speaking',
      explaining: 'Speaking',
      transitioning: 'Idle',
    };
    const targetName =
      names.find((n) => n.toLowerCase() === stateToClip[twinState].toLowerCase()) || names[0];

    Object.values(actions).forEach((action) => action?.fadeOut(0.25));
    actions[targetName]?.reset().fadeIn(0.25).play();
  }, [twinState, actions, names]);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    if (twinState === 'speaking' || twinState === 'explaining') {
      groupRef.current.rotation.y = Math.sin(t * 1.4) * 0.08;
    } else if (twinState === 'thinking') {
      groupRef.current.rotation.y = Math.sin(t * 0.7) * 0.12;
    } else {
      groupRef.current.rotation.y = Math.sin(t * 0.45) * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.85, 0]} scale={1.15}>
      <primitive object={clonedScene} />
    </group>
  );
}

function StatusHalo({ twinState }: { twinState: TwinState }) {
  const ringRef = useRef<THREE.Mesh>(null);
  const color = STATE_RING_COLORS[twinState];

  useFrame(({ clock }) => {
    if (!ringRef.current) return;
    const t = clock.getElapsedTime();
    const pulse = twinState === 'speaking' || twinState === 'listening' ? 1 + Math.sin(t * 5) * 0.04 : 1;
    ringRef.current.scale.set(pulse, pulse, 1);
  });

  return (
    <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.92, 0]}>
      <ringGeometry args={[0.95, 1.05, 64]} />
      <meshBasicMaterial color={color} transparent opacity={0.65} side={THREE.DoubleSide} />
    </mesh>
  );
}

const Fallback2DAvatar: React.FC<{ twinState: TwinState; reason: string }> = ({
  twinState,
  reason,
}) => {
  return (
    <div className="flex h-full min-h-[320px] flex-col items-center justify-center rounded-2xl border border-slate-800 bg-navy-950/80 p-6 text-center">
      <div
        className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-cyan-accent/50 bg-gradient-to-br from-electric/25 to-violet-accent/25 font-display text-2xl font-bold text-cyan-soft shadow-[0_0_32px_rgba(34,211,238,0.2)]"
      >
        MJ
      </div>
      <p className="mt-4 font-display text-sm font-semibold text-ink-primary">
        Digital Twin (2D Accessible Mode)
      </p>
      <p className="mt-1 text-xs capitalize text-cyan-accent">State: {twinState}</p>
      <p className="mt-2 max-w-xs text-[11px] text-ink-muted">{reason}</p>
    </div>
  );
};

export const AvatarCanvas: React.FC<AvatarCanvasProps> = ({ twinState }) => {
  const reducedMotion = useReducedMotion();
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }
  }, []);

  if (!webglSupported) {
    return (
      <Fallback2DAvatar
        twinState={twinState}
        reason="WebGL is unavailable on this device. All AI Twin interactions remain fully functional."
      />
    );
  }

  if (reducedMotion) {
    return (
      <Fallback2DAvatar
        twinState={twinState}
        reason="Reduced-motion preference detected. Showing lightweight accessible representation."
      />
    );
  }

  return (
    <ErrorBoundary
      fallback={
        <Fallback2DAvatar
          twinState={twinState}
          reason="3D avatar asset could not be loaded. Fallback presenter active."
        />
      }
    >
      <div className="relative h-[340px] w-full overflow-hidden rounded-2xl border border-slate-800/80 bg-gradient-to-b from-navy-900/70 to-obsidian sm:h-[390px]">
        <Canvas
          camera={{ position: [0, 0.35, 3.1], fov: 38 }}
          dpr={[1, 1.75]}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.7} />
          <directionalLight position={[2.5, 4, 3]} intensity={1.4} color="#e0f2fe" />
          <directionalLight position={[-3, 2, -2]} intensity={0.9} color="#3b82f6" />
          <pointLight position={[0, 1.5, -2]} intensity={1.1} color="#22d3ee" />

          <Suspense fallback={null}>
            <GLBAvatarModel twinState={twinState} />
            <StatusHalo twinState={twinState} />
            <ContactShadows
              position={[0, -0.94, 0]}
              opacity={0.45}
              scale={4}
              blur={2.2}
              far={2}
            />
            <Environment preset="city" />
          </Suspense>

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            minPolarAngle={Math.PI / 2.6}
            maxPolarAngle={Math.PI / 1.9}
          />
        </Canvas>

        {/* Temporary Sample Asset Badge */}
        {PROFILE_CONFIG.avatar.isTemporarySample && (
          <div className="pointer-events-none absolute bottom-2.5 left-3 right-3 rounded-lg border border-slate-700/70 bg-obsidian/80 px-2.5 py-1 text-[10px] text-ink-muted backdrop-blur-md">
            Temporary sample GLB avatar — replaceable with MJ&apos;s custom 3D model.
          </div>
        )}
      </div>
    </ErrorBoundary>
  );
};
