import { useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import { AdditiveBlending, type ShaderMaterial } from 'three';

const vertexShader = /* glsl */ `
  attribute vec3 aOrbit; // radius, start angle, height
  attribute vec2 aLook;  // size, tone
  uniform float uTime;
  uniform float uScale;
  varying float vTone;
  varying float vFade;

  void main() {
    float radius = aOrbit.x;
    float angle = aOrbit.y + uTime * 0.32 / (0.6 + radius);
    float wave = sin(radius * 2.2 - uTime * 0.7 + angle * 2.0) * 0.07;
    vec4 view = modelViewMatrix * vec4(cos(angle) * radius, aOrbit.z + wave, sin(angle) * radius, 1.0);
    gl_Position = projectionMatrix * view;
    gl_PointSize = aLook.x * uScale / -view.z;
    vTone = aLook.y;
    vFade = smoothstep(4.9, 2.2, radius) * smoothstep(0.35, 0.9, radius);
  }
`;

const fragmentShader = /* glsl */ `
  varying float vTone;
  varying float vFade;

  void main() {
    float glow = smoothstep(0.5, 0.0, length(gl_PointCoord - 0.5));
    vec3 sage = vec3(0.50, 0.68, 0.57);
    vec3 stone = vec3(0.95, 0.94, 0.90);
    vec3 mist = vec3(0.42, 0.56, 0.68);
    vec3 color = vTone < 0.72 ? mix(sage, stone, vTone * 0.6) : mix(mist, stone, vTone - 0.72);
    gl_FragColor = vec4(color, glow * glow * vFade * 0.8);
  }
`;

/** Small seeded random generator, so the galaxy looks the same on every visit. */
function seededRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

const ARMS = 3;

export function Galaxy({ count, still }: { count: number; still: boolean }) {
  const material = useRef<ShaderMaterial>(null);
  const uniforms = useMemo(() => ({ uTime: { value: 12 }, uScale: { value: 1 } }), []);
  const height = useThree((state) => state.size.height * state.viewport.dpr);

  const [positions, orbits, looks] = useMemo(() => {
    const random = seededRandom(81);
    const scatter = () => (random() - 0.5) * random() * 2;
    const orbit = new Float32Array(count * 3);
    const look = new Float32Array(count * 2);
    for (let i = 0; i < count; i++) {
      const radius = 0.5 + random() ** 0.8 * 4.4;
      const arm = ((i % ARMS) / ARMS) * Math.PI * 2;
      orbit[i * 3] = radius + scatter() * 0.3;
      orbit[i * 3 + 1] = arm + radius * 0.95 + scatter() * 1.7;
      orbit[i * 3 + 2] = scatter() * (0.5 - radius * 0.05);
      look[i * 2] = 0.022 + random() ** 5 * 0.07;
      look[i * 2 + 1] = random();
    }
    return [new Float32Array(count * 3), orbit, look];
  }, [count]);

  useFrame((_, delta) => {
    if (!material.current) return;
    material.current.uniforms.uScale.value = height * 1.2;
    if (!still) material.current.uniforms.uTime.value += Math.min(delta, 0.1);
  });

  return (
    <points key={count} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aOrbit" args={[orbits, 3]} />
        <bufferAttribute attach="attributes-aLook" args={[looks, 2]} />
      </bufferGeometry>
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </points>
  );
}
