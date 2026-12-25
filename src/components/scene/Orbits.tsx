import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Group } from 'three';

const orbits = [
  { radius: 1.5, tilt: [1.1, 0.3, 0], speed: 0.35, nodes: 1 },
  { radius: 2.15, tilt: [1.9, -0.5, 0.3], speed: -0.22, nodes: 2 },
  { radius: 2.9, tilt: [1.35, 0.7, -0.4], speed: 0.15, nodes: 3 },
] as const;

/** Thin rings with small nodes travelling along them. */
export function Orbits({ still }: { still: boolean }) {
  const rings = useRef<(Group | null)[]>([]);

  useFrame((_, delta) => {
    if (still) return;
    rings.current.forEach((ring, i) => {
      if (ring) ring.rotation.z += orbits[i].speed * Math.min(delta, 0.1);
    });
  });

  return orbits.map(({ radius, tilt, nodes }, i) => (
    <group key={radius} rotation={[...tilt]}>
      <mesh>
        <torusGeometry args={[radius, 0.005, 6, 160]} />
        <meshBasicMaterial color="#B7CBBE" transparent opacity={0.4} depthWrite={false} />
      </mesh>
      <group
        ref={(ring) => {
          rings.current[i] = ring;
        }}
      >
        {Array.from({ length: nodes }, (_, n) => {
          const angle = (n / nodes) * Math.PI * 2 + i;
          return (
            <mesh key={n} position={[Math.cos(angle) * radius, Math.sin(angle) * radius, 0]}>
              <sphereGeometry args={[0.045, 16, 16]} />
              <meshBasicMaterial color="#E4F2E8" />
            </mesh>
          );
        })}
      </group>
    </group>
  ));
}
