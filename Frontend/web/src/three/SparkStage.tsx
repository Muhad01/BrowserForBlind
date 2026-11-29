import type { ReactNode } from 'react'
import { Stage } from './Stage'
import { Spark, type SparkMood } from './Spark'

export type SparkStageProps = {
  className?: string
  mood?: SparkMood
  rays?: number
  followPointer?: boolean
  distance?: number
  fallback?: ReactNode
}

export default function SparkStage({ className, mood, rays, followPointer, distance = 6.5, fallback }: SparkStageProps) {
  return (
    <Stage className={className} camera={{ position: [0, 0, distance], fov: 40 }} fallback={fallback}>
      <Spark mood={mood} rays={rays} followPointer={followPointer} />
    </Stage>
  )
}
