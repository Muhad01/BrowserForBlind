import { lazy, Suspense, type ComponentProps, type ReactNode } from 'react'
import type { SparkStageProps } from './SparkStage'

// Three.js is ~1 MB, so the 3D scenes load after the page's text has rendered.
const SparkStageImpl = lazy(() => import('./SparkStage'))
const Icon3DImpl = lazy(() => import('./Icons3D').then((m) => ({ default: m.Icon3D })))

const Placeholder = ({ className, children }: { className?: string; children?: ReactNode }) => (
  <div className={className} aria-hidden="true">
    {children}
  </div>
)

export function SparkStage(props: SparkStageProps) {
  return (
    <Suspense fallback={<Placeholder className={props.className} />}>
      <SparkStageImpl {...props} />
    </Suspense>
  )
}

export function Icon3D(props: ComponentProps<typeof Icon3DImpl>) {
  return (
    <Suspense fallback={<Placeholder className="icon3d">{props.fallback}</Placeholder>}>
      <Icon3DImpl {...props} />
    </Suspense>
  )
}
