import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MathUtils } from 'three';
import usePianoStore from '../store/usePianoStore';
import { playNote, stopNote } from '../audio/audioEngine';
import { BLACK_KEY_WIDTH, BLACK_KEY_DEPTH } from '../data/keys';

const PRESS_ANGLE = -0.09;
const BASE_COLOR  = '#111118';
const HOVER_COLOR = '#2a2a38';
const PRESS_COLOR = '#0a0a12';

// Black keys sit on top of white keys and extend ~3.8 units forward
const BH = 0.3;  // black key height (taller + raised)
const Y_OFFSET = 0.18 + BH / 2 + 0.01; // sit on top of white key surface

export default function BlackKey({ keyData }) {
  const meshRef   = useRef();
  const isDown    = useRef(false);
  const isHovered = useRef(false);

  const pressNote   = usePianoStore((s) => s.pressNote);
  const releaseNote = usePianoStore((s) => s.releaseNote);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const pivot = meshRef.current.parent;
    if (pivot) {
      pivot.rotation.x = MathUtils.damp(
        pivot.rotation.x,
        isDown.current ? PRESS_ANGLE : 0,
        14,
        delta
      );
    }
  });

  const handleDown = (e) => {
    e.stopPropagation();
    if (isDown.current) return;
    isDown.current = true;
    pressNote(keyData.note);
    playNote(keyData.note);
    if (meshRef.current) meshRef.current.material.color.set(PRESS_COLOR);
  };

  const handleUp = (e) => {
    e.stopPropagation();
    if (!isDown.current) return;
    isDown.current = false;
    releaseNote(keyData.note);
    stopNote(keyData.note);
    if (meshRef.current) {
      meshRef.current.material.color.set(isHovered.current ? HOVER_COLOR : BASE_COLOR);
    }
  };

  const handleEnter = () => {
    isHovered.current = true;
    document.body.style.cursor = 'pointer';
    if (!isDown.current && meshRef.current) {
      meshRef.current.material.color.set(HOVER_COLOR);
    }
  };

  const handleLeave = (e) => {
    isHovered.current = false;
    document.body.style.cursor = 'default';
    if (isDown.current) handleUp(e);
    if (meshRef.current && !isDown.current) {
      meshRef.current.material.color.set(BASE_COLOR);
    }
  };

  const w = BLACK_KEY_WIDTH;
  const d = BLACK_KEY_DEPTH;

  return (
    // Pivot group at back edge of key
    <group position={[keyData.x, Y_OFFSET, 0]}>
      <group position={[0, 0, d / 2]}>
        <mesh
          ref={meshRef}
          position={[0, BH / 2, -d / 2]}
          castShadow
          onPointerDown={handleDown}
          onPointerUp={handleUp}
          onPointerLeave={handleLeave}
          onPointerEnter={handleEnter}
          renderOrder={1}
        >
          <boxGeometry args={[w, BH, d]} />
          <meshStandardMaterial
            color={BASE_COLOR}
            roughness={0.18}
            metalness={0.35}
            envMapIntensity={0.8}
          />
        </mesh>
      </group>
    </group>
  );
}
