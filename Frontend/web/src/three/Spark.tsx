import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import { usePrefersReducedMotion } from '../lib/usePrefersReducedMotion'

export type SparkMood = 'idle' | 'listening' | 'working' | 'speaking'

const MOODS: Record<SparkMood, { spin: number; pulse: number; freq: number; float: number }> = {
  idle: { spin: 0.18, pulse: 0.02, freq: 1.2, float: 1 },
  listening: { spin: 0.1, pulse: 0.09, freq: 5.5, float: 0.6 },
  working: { spin: 1.6, pulse: 0.03, freq: 2.5, float: 0.4 },
  speaking: { spin: 0.35, pulse: 0.06, freq: 8, float: 1.2 },
}

const CLAY = new THREE.Color('#d97757')
const KRAFT = new THREE.Color('#e9b48f')

/**
 * The brand mark in 3D: a starburst of rounded rays, echoing the Claude spark.
 * Rays grow in on mount, then the whole spark breathes and spins according to `mood`.
 */
export function Spark({ mood = 'idle', rays = 12, followPointer = true }: { mood?: SparkMood; rays?: number; followPointer?: boolean }) {
  const root = useRef<THREE.Group>(null)
  const spin = useRef<THREE.Group>(null)
  const rayRefs = useRef<THREE.Mesh[]>([])
  const born = useRef<number | null>(null)
  const live = useRef({ ...MOODS[mood] })
  const reduced = usePrefersReducedMotion()

  const layout = useMemo(
    () =>
      Array.from({ length: rays }, (_, i) => {
        const angle = (i / rays) * Math.PI * 2
        // Alternate long/short rays with a little organic variation, tilted
        // slightly out of plane so the spark reads as an object, not a sticker.
        const length = (i % 2 === 0 ? 1.55 : 1.1) * (0.92 + ((i * 37) % 11) / 60)
        const tilt = Math.sin(i * 2.3) * 0.28
        return { angle, length, tilt, delay: i * 0.045 }
      }),
    [rays],
  )

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    if (born.current === null) born.current = t
    const age = t - born.current

    // Ease toward the target mood so state changes feel continuous.
    const target = MOODS[mood]
    const k = 1 - Math.exp(-delta * 4)
    for (const key of Object.keys(target) as (keyof typeof target)[]) {
      live.current[key] += (target[key] - live.current[key]) * k
    }
    const m = live.current

    if (spin.current) {
      spin.current.rotation.z -= delta * m.spin
      const s = 1 + Math.sin(t * m.freq) * m.pulse
      spin.current.scale.setScalar(s)
    }

    rayRefs.current.forEach((mesh, i) => {
      if (!mesh) return
      const { delay, length } = layout[i]
      // Under reduced motion only one frame is drawn, so show the rays fully grown.
      const p = reduced ? 1 : Math.min(1, Math.max(0, (age - delay) / 0.7))
      const grow = 1 - Math.pow(1 - p, 3)
      const wobble = mood === 'speaking' ? Math.sin(t * 9 + i) * 0.08 : 0
      mesh.scale.set(1, grow * (1 + wobble), 1)
      mesh.position.y = (length / 2 + 0.18) * grow
    })

    if (root.current && followPointer) {
      root.current.rotation.y += (state.pointer.x * 0.5 - root.current.rotation.y) * k
      root.current.rotation.x += (-state.pointer.y * 0.35 - root.current.rotation.x) * k
    }
  })

  return (
    <Float speed={1.4} rotationIntensity={0.25 * MOODS[mood].float} floatIntensity={0.6 * MOODS[mood].float}>
      <group ref={root}>
        <group ref={spin}>
          {layout.map(({ angle, length, tilt }, i) => (
            <group key={i} rotation={[tilt, 0, angle]}>
              <mesh
                ref={(m) => {
                  if (m) rayRefs.current[i] = m
                }}
              >
                <capsuleGeometry args={[0.15, length, 8, 20]} />
                <meshPhysicalMaterial
                  color={i % 2 === 0 ? CLAY : KRAFT}
                  roughness={0.32}
                  clearcoat={0.8}
                  clearcoatRoughness={0.25}
                  sheen={0.4}
                  sheenColor="#ffd8c4"
                />
              </mesh>
            </group>
          ))}
          <mesh>
            <sphereGeometry args={[0.36, 48, 48]} />
            <meshPhysicalMaterial color={CLAY} roughness={0.25} clearcoat={1} />
          </mesh>
        </group>
      </group>
    </Float>
  )
}
