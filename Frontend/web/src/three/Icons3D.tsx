import { useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { Stage } from './Stage'

const clay = { color: '#d97757', roughness: 0.3, clearcoat: 0.9, clearcoatRoughness: 0.2 }
const ivory = { color: '#f3eee3', roughness: 0.45, clearcoat: 0.5 }
const ink = { color: '#3d3d3a', roughness: 0.5, metalness: 0.1 }

/** Slowly turns its children; spins up while the parent card is hovered or focused. */
function Turntable({ active, children }: { active: boolean; children: ReactNode }) {
  const g = useRef<THREE.Group>(null)
  const speed = useRef(0.4)
  useFrame((_, delta) => {
    speed.current += ((active ? 3.2 : 0.4) - speed.current) * (1 - Math.exp(-delta * 5))
    if (g.current) g.current.rotation.y += delta * speed.current
  })
  return (
    <Float speed={2} floatIntensity={0.5} rotationIntensity={0.2}>
      <group ref={g}>{children}</group>
    </Float>
  )
}

function Mic() {
  return (
    <group position={[0, 0.15, 0]}>
      <mesh position={[0, 0.35, 0]}>
        <capsuleGeometry args={[0.42, 0.7, 12, 32]} />
        <meshPhysicalMaterial {...clay} />
      </mesh>
      {[0.1, 0.35, 0.6].map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.43, 0.025, 8, 48]} />
          <meshStandardMaterial {...ink} />
        </mesh>
      ))}
      <mesh position={[0, 0.1, 0]} rotation={[0, 0, Math.PI]}>
        <torusGeometry args={[0.66, 0.06, 12, 48, Math.PI]} />
        <meshPhysicalMaterial {...ivory} />
      </mesh>
      <mesh position={[0, -0.8, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 0.3, 16]} />
        <meshPhysicalMaterial {...ivory} />
      </mesh>
      <mesh position={[0, -0.97, 0]}>
        <cylinderGeometry args={[0.38, 0.42, 0.08, 32]} />
        <meshPhysicalMaterial {...ivory} />
      </mesh>
    </group>
  )
}

function Globe() {
  const orbit = useRef<THREE.Group>(null)
  useFrame((_, d) => {
    if (orbit.current) orbit.current.rotation.z += d * 0.9
  })
  return (
    <group rotation={[0.35, 0, 0.2]}>
      <mesh>
        <sphereGeometry args={[0.8, 48, 48]} />
        <meshPhysicalMaterial {...ivory} />
      </mesh>
      {[-0.45, 0, 0.45].map((y) => {
        const r = Math.sqrt(0.82 * 0.82 - y * y)
        return (
          <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[r, 0.022, 8, 64]} />
            <meshPhysicalMaterial {...clay} />
          </mesh>
        )
      })}
      {[0, Math.PI / 3, -Math.PI / 3].map((a) => (
        <mesh key={a} rotation={[0, a, 0]}>
          <torusGeometry args={[0.82, 0.022, 8, 64]} />
          <meshPhysicalMaterial {...clay} />
        </mesh>
      ))}
      <group ref={orbit} rotation={[1.1, 0, 0]}>
        <mesh>
          <torusGeometry args={[1.18, 0.012, 6, 96]} />
          <meshStandardMaterial {...ink} transparent opacity={0.5} />
        </mesh>
        <mesh position={[1.18, 0, 0]}>
          <sphereGeometry args={[0.11, 24, 24]} />
          <meshPhysicalMaterial {...clay} />
        </mesh>
      </group>
    </group>
  )
}

function Speaker() {
  const waves = useRef<THREE.Mesh[]>([])
  useFrame((state) => {
    const t = state.clock.elapsedTime
    waves.current.forEach((w, i) => {
      if (!w) return
      const s = 1 + Math.sin(t * 4 - i * 0.9) * 0.08
      w.scale.setScalar(s)
      ;(w.material as THREE.MeshPhysicalMaterial).opacity = 0.55 + Math.sin(t * 4 - i * 0.9) * 0.35
    })
  })
  return (
    <group position={[-0.25, 0, 0]}>
      <RoundedBox args={[0.4, 0.6, 0.5]} radius={0.08} position={[-0.35, 0, 0]}>
        <meshPhysicalMaterial {...ivory} />
      </RoundedBox>
      <mesh position={[-0.05, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.6, 0.6, 32, 1, true]} />
        <meshPhysicalMaterial {...clay} side={THREE.DoubleSide} />
      </mesh>
      {[0.55, 0.85, 1.15].map((r, i) => (
        <mesh
          key={r}
          ref={(m) => {
            if (m) waves.current[i] = m
          }}
          position={[0.1, 0, 0]}
          rotation={[0, 0, -Math.PI / 4]}
        >
          <torusGeometry args={[r, 0.045, 10, 48, Math.PI / 2]} />
          <meshPhysicalMaterial {...clay} transparent />
        </mesh>
      ))}
    </group>
  )
}

const ICONS = { mic: Mic, globe: Globe, speaker: Speaker }

export function Icon3D({ kind, active, fallback }: { kind: keyof typeof ICONS; active: boolean; fallback: ReactNode }) {
  const Shape = ICONS[kind]
  return (
    <Stage className="icon3d" camera={{ position: [0, 0, 4.2], fov: 38 }} fallback={fallback}>
      <Turntable active={active}>
        <Shape />
      </Turntable>
    </Stage>
  )
}
