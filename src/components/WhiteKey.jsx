import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MathUtils } from 'three';
import usePianoStore from '../store/usePianoStore';
import { playNote, stopNote } from '../audio/audioEngine';
import { WHITE_KEY_WIDTH, WHITE_KEY_DEPTH, WHITE_KEY_GAP } from '../data/keys';

const PRESS_ANGLE = -0.08;   // radians — natural key dip
const HOVER_COLOR = '#e8e4d4';
const BASE_COLOR  = '#f5f2e8';
const PRESS_COLOR = '#d4cfc0';

export default function WhiteKey({ keyData }) {
  const meshRef   = useRef();
  const targetRot = useRef(0);
  const isDown    = useRef(false);
  const isHovered = useRef(false);

  const pressNote   = usePianoStore((s) => s.pressNote);
  const releaseNote = usePianoStore((s) => s.releaseNote);
  const activeNotes = usePianoStore((s) => s.activeNotes);

  const isActive = activeNotes.has(keyData.note);

  // Smooth rotation toward target each frame
  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const pivot = meshRef.current.parent;
    if (pivot) {
      pivot.rotation.x = MathUtils.damp(
        pivot.rotation.x,
        isDown.current ? PRESS_ANGLE : 0,
        12,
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

  const w = WHITE_KEY_WIDTH;
  const d = WHITE_KEY_DEPTH;
  const h = 0.18;

  return (
    // Pivot group: positioned at the BACK edge of the key (z = +d/2 in world = back)
    <group position={[keyData.x, 0, 0]}>
      {/* Pivot sub-group: rotation origin at back edge */}
      <group position={[0, 0, d / 2]}>
        <mesh
          ref={meshRef}
          // Shift geometry so it extends FORWARD from pivot
          position={[0, h / 2, -d / 2]}
          castShadow
          receiveShadow
          onPointerDown={handleDown}
          onPointerUp={handleUp}
          onPointerLeave={handleLeave}
          onPointerEnter={handleEnter}
        >
          <boxGeometry args={[w - WHITE_KEY_GAP, h, d - 0.02]} />
          <meshStandardMaterial
            color={BASE_COLOR}
            roughness={0.12}
            metalness={0.04}
            envMapIntensity={0.6}
          />
        </mesh>
      </group>
    </group>
  );
}
