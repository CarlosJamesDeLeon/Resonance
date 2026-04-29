import { Canvas } from '@react-three/fiber';
import { Environment, Stars, OrbitControls } from '@react-three/drei';
import { Suspense } from 'react';
import WhiteKey from './WhiteKey';
import BlackKey from './BlackKey';
import PianoBody from './PianoBody';
import ReflectiveFloor from './ReflectiveFloor';
import KeyboardController from './KeyboardController';
import { WHITE_KEYS, BLACK_KEYS } from '../data/keys';

function Lights() {
  return (
    <>
      {/* Barely-there ambient so black is almost black */}
      <ambientLight intensity={0.03} />

      {/* Main dramatic top spotlight — catches key edges */}
      <spotLight
        position={[0, 14, 3]}
        intensity={55}
        angle={0.28}
        penumbra={0.75}
        distance={30}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        color="#f0eeff"
      />

      {/* Cool rim light from the left */}
      <directionalLight
        position={[-10, 6, 2]}
        intensity={2.5}
        color="#8899dd"
      />

      {/* Warm fill from the right */}
      <pointLight
        position={[10, 4, -1]}
        intensity={8}
        color="#ccaaff"
        distance={22}
      />

      {/* Subtle front floor bounce */}
      <pointLight
        position={[0, 0.5, -5]}
        intensity={3}
        color="#6655aa"
        distance={14}
      />
    </>
  );
}

function PianoKeyboard() {
  return (
    <group position={[0, 0, 0]}>
      {/* White keys rendered first (lower z-order) */}
      {WHITE_KEYS.map((key) => (
        <WhiteKey key={key.id} keyData={key} />
      ))}
      {/* Black keys on top */}
      {BLACK_KEYS.map((key) => (
        <BlackKey key={key.id} keyData={key} />
      ))}
      <PianoBody />
    </group>
  );
}

export default function PianoScene() {
  return (
    <>
      <KeyboardController />
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 5.5, 11], fov: 42, near: 0.1, far: 200 }}
        gl={{
          antialias: true,
          toneMapping: 3,        // ACESFilmic
          toneMappingExposure: 1.15,
        }}
        style={{ width: '100vw', height: '100vh', background: '#03030a' }}
      >
        <color attach="background" args={['#03030a']} />

        <Suspense fallback={null}>
          <Lights />
          <PianoKeyboard />
          <ReflectiveFloor />
          <Stars radius={80} depth={50} count={3000} factor={4} saturation={0.3} fade speed={0.4} />
          <Environment preset="night" />
        </Suspense>

        {/* Subtle camera orbit — disabled zoom/pan to keep view clean */}
        <OrbitControls
          enablePan={false}
          enableZoom={true}
          minDistance={6}
          maxDistance={22}
          maxPolarAngle={Math.PI / 2.1}
          minPolarAngle={0.1}
          dampingFactor={0.08}
          enableDamping
          target={[0, 0.5, 0]}
        />
      </Canvas>
    </>
  );
}
