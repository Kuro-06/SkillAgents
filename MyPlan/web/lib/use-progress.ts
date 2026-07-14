"use client"

import { useCallback, useEffect, useState } from "react"

const KEY = "myplan.progress.v1"

export type Progress = {
  // slug -> status
  studied: Record<string, boolean>
  needsRevision: Record<string, boolean>
  // day slug -> done
  days: Record<string, boolean>
}

const empty: Progress = { studied: {}, needsRevision: {}, days: {} }

function read(): Progress {
  if (typeof window === "undefined") return empty
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return empty
    return { ...empty, ...JSON.parse(raw) }
  } catch {
    return empty
  }
}

// Simple cross-component sync via a custom event.
const EVENT = "myplan-progress-change"

export function useProgress() {
  const [progress, setProgress] = useState<Progress>(empty)

  useEffect(() => {
    setProgress(read())
    const handler = () => setProgress(read())
    window.addEventListener(EVENT, handler)
    window.addEventListener("storage", handler)
    return () => {
      window.removeEventListener(EVENT, handler)
      window.removeEventListener("storage", handler)
    }
  }, [])

  const persist = useCallback((next: Progress) => {
    localStorage.setItem(KEY, JSON.stringify(next))
    setProgress(next)
    window.dispatchEvent(new Event(EVENT))
  }, [])

  const toggle = useCallback(
    (bucket: "studied" | "needsRevision" | "days", id: string) => {
      const cur = read()
      const b = { ...cur[bucket] }
      b[id] = !b[id]
      if (!b[id]) delete b[id]
      persist({ ...cur, [bucket]: b })
    },
    [persist],
  )

  const set = useCallback(
    (bucket: "studied" | "needsRevision" | "days", id: string, val: boolean) => {
      const cur = read()
      const b = { ...cur[bucket] }
      if (val) b[id] = true
      else delete b[id]
      persist({ ...cur, [bucket]: b })
    },
    [persist],
  )

  const reset = useCallback(() => persist(empty), [persist])

  return { progress, toggle, set, reset }
}
