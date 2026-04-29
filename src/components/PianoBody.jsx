import { WHITE_KEYS, BLACK_KEYS, WHITE_KEY_WIDTH, WHITE_KEY_GAP } from '../data/keys';

// Piano body — decorative surround
export default function PianoBody() {
  const totalWidth = WHITE_KEYS.length * (WHITE_KEY_WIDTH + WHITE_KEY_GAP);
  const bodyW = totalWidth + 1.2;
  const bodyD = 7.2;
  const bodyH = 0.28;

  return (
    <group>
      {/* Back panel / fallboard */}
      <mesh position={[0, 0.38, 3.4]} castShadow receiveShadow>
        <boxGeometry args={[bodyW, 1.1, 0.18]} />
        <meshStandardMaterial color="#1a1a22" roughness={0.08} metalness={0.55} />
      </mesh>

      {/* Side panels */}
      {[-bodyW / 2, bodyW / 2].map((x, i) => (
        <mesh key={i} position={[x + (i === 0 ? 0.06 : -0.06), 0.16, -0.2]} castShadow receiveShadow>
          <boxGeometry args={[0.12, 0.52, bodyD]} />
          <meshStandardMaterial color="#1a1a22" roughness={0.08} metalness={0.55} />
        </mesh>
      ))}

      {/* Bottom rail */}
      <mesh position={[0, -0.04, -0.3]} receiveShadow>
        <boxGeometry args={[bodyW, 0.1, bodyD]} />
        <meshStandardMaterial color="#111118" roughness={0.12} metalness={0.4} />
      </mesh>

      {/* Top lid — thin strip at very back */}
      <mesh position={[0, 0.95, 3.2]} castShadow>
        <boxGeometry args={[bodyW, 0.06, 0.6]} />
        <meshStandardMaterial color="#222230" roughness={0.06} metalness={0.6} />
      </mesh>

      {/* Front lip */}
      <mesh position={[0, 0.1, -3.12]} receiveShadow>
        <boxGeometry args={[bodyW, 0.2, 0.08]} />
        <meshStandardMaterial color="#1a1a22" roughness={0.08} metalness={0.55} />
      </mesh>
    </group>
  );
}
