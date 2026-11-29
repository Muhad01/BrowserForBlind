import { Component, useEffect, useRef, useState, type ReactNode } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import { usePrefersReducedMotion } from '../lib/usePrefersReducedMotion'

type StageProps = {
  children: ReactNode
  camera?: { position: [number, number, number]; fov?: number }
  className?: string
  fallback?: ReactNode
}

/**
 * A decorative WebGL stage. It is hidden from assistive tech, only renders while
 * on screen, renders a single still frame under prefers-reduced-motion, and falls
 * back to static markup when WebGL is unavailable.
 */
export function Stage({ children, camera = { position: [0, 0, 6], fov: 40 }, className, fallback }: StageProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: '120px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className={className} aria-hidden="true">
      <WebGLBoundary fallback={fallback ?? <div className="scene-fallback" />}>
        <Canvas
          dpr={[1, 1.75]}
          camera={camera}
          frameloop={reduced ? 'demand' : inView ? 'always' : 'never'}
          gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
        >
          <ambientLight intensity={0.55} />
          <directionalLight position={[3, 4, 5]} intensity={1.6} />
          <directionalLight position={[-4, -2, -3]} intensity={0.4} color="#d4a27f" />
          {/* Studio lighting built from light-formers, so no HDR file is fetched. */}
          <Environment resolution={128}>
            <Lightformer intensity={2.2} position={[0, 4, -6]} scale={[10, 4, 1]} />
            <Lightformer intensity={1.2} position={[-5, 0, 2]} rotation-y={Math.PI / 2} scale={[8, 2, 1]} color="#ffe9dc" />
            <Lightformer intensity={0.8} position={[5, -1, 1]} rotation-y={-Math.PI / 2} scale={[8, 2, 1]} />
          </Environment>
          {children}
        </Canvas>
      </WebGLBoundary>
    </div>
  )
}

class WebGLBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}
