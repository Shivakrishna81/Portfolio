import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { AdditiveBlending, type Group } from 'three';

/** The faceted crystal at the centre of the galaxy. */
export function Core({ still }: { still: boolean }) {
  const crystal = useRef<Group>(null);

  useFrame(({ clock }, delta) => {
    if (still || !crystal.current) return;
    crystal.current.rotation.y += Math.min(delta, 0.1) * 0.25;
    crystal.current.rotation.x += Math.min(delta, 0.1) * 0.12;
    crystal.current.scale.setScalar(1 + Math.sin(clock.elapsedTime * 1.2) * 0.04);
  });

  return (
    <>
      <pointLight position={[2, 3, 3]} intensity={110} color="#E4F2E8" />
      <pointLight position={[-3, -1, 1]} intensity={50} color="#6E93A8" />
      <group ref={crystal}>
        <mesh>
          <icosahedronGeometry args={[0.52, 0]} />
          <meshStandardMaterial color="#5F7D6B" roughness={0.4} metalness={0.2} flatShading />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.78, 1]} />
          <meshBasicMaterial
            color="#B7CBBE"
            wireframe
            transparent
            opacity={0.28}
            depthWrite={false}
            blending={AdditiveBlending}
          />
        </mesh>
      </group>
    </>
  );
}
