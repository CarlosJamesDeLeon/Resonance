import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const SEPARATION = 150;
const AMOUNTX = 40;
const AMOUNTY = 60;

function Particles() {
  const geometryRef = useRef(null);

  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(AMOUNTX * AMOUNTY * 3);
    const colors = new Float32Array(AMOUNTX * AMOUNTY * 3);

    let i = 0;
    for (let ix = 0; ix < AMOUNTX; ix++) {
      for (let iy = 0; iy < AMOUNTY; iy++) {
        const x = ix * SEPARATION - (AMOUNTX * SEPARATION) / 2;
        const z = iy * SEPARATION - (AMOUNTY * SEPARATION) / 2;

        positions[i * 3] = x;
        positions[i * 3 + 1] = 0;
        positions[i * 3 + 2] = z;

        // Restore original bright dots
        colors[i * 3] = 0.8;
        colors[i * 3 + 1] = 0.8;
        colors[i * 3 + 2] = 0.8;
        i++;
      }
    }
    return { positions, colors };
  }, []);

  useFrame((state) => {
    if (!geometryRef.current) return;

    // Slightly increased speed as requested
    const time = state.clock.getElapsedTime();
    const currentCount = time * 3.5;

    const positionArray = geometryRef.current.attributes.position.array;

    let i = 0;
    for (let ix = 0; ix < AMOUNTX; ix++) {
      for (let iy = 0; iy < AMOUNTY; iy++) {
        const index = i * 3;
        // Restored exact 21st.dev wave math for the "whip" effect
        positionArray[index + 1] =
          Math.sin((ix + currentCount) * 0.3) * 50 +
          Math.sin((iy + currentCount) * 0.5) * 50;
        i++;
      }
    }

    geometryRef.current.attributes.position.needsUpdate = true;
  });

  return (
    <group position={[0, -150, 0]}>
      <points>
        <bufferGeometry ref={geometryRef}>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={colors.length / 3}
            array={colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={10}
          vertexColors
          transparent
          opacity={0.8}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export function DottedSurface({ className = '', ...props }) {
  return (
    <div
      className={className}
      style={{ pointerEvents: 'none', position: 'fixed', inset: 0 }}
      {...props}
    >
      <Canvas
        camera={{ position: [0, 355, 1220], fov: 60, near: 1, far: 10000 }}
        gl={{ alpha: true, antialias: true }}
      >
        <fog attach="fog" args={['#050507', 1500, 4500]} />
        <Particles />
      </Canvas>
    </div>
  );
}
