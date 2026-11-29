import { useEffect, useState } from 'react'

export type Settings = {
  /** Read agent replies aloud with the built-in voice. */
  voice: boolean
  /** Also read each browser step aloud while the agent works. */
  narrateSteps: boolean
  rate: number
  showLiveView: boolean
}

const KEY = 'bfb.settings.v1'
const DEFAULTS: Settings = { voice: true, narrateSteps: false, rate: 1.05, showLiveView: true }

export function useSettings() {
  const [settings, setSettings] = useState<Settings>(() => {
    try {
      return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }
    } catch {
      return DEFAULTS
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(settings))
    } catch {
      // Non-essential.
    }
  }, [settings])
  const update = (patch: Partial<Settings>) => setSettings((s) => ({ ...s, ...patch }))
  return [settings, update] as const
}
