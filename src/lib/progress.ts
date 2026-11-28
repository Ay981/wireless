import { useEffect, useState, useCallback } from 'react'
const KEY = 'w-progress-v1'
type P = Record<string, { done?: boolean; steps?: number; quiz?: Record<string, boolean> }>
const read = (): P => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') } catch { return {} } }
let cache: P = read()
const subs = new Set<() => void>()
const write = (p: P) => { cache = p; try { localStorage.setItem(KEY, JSON.stringify(p)) } catch { /* ignore */ } subs.forEach((f) => f()) }
export function useProgress() {
  const [, force] = useState(0)
  useEffect(() => { const f = () => force((n) => n + 1); subs.add(f); return () => { subs.delete(f) } }, [])
  const get = useCallback((id: string) => cache[id] || {}, [])
  const markDone = useCallback((id: string, done = true) => write({ ...cache, [id]: { ...cache[id], done } }), [])
  const markSteps = useCallback((id: string, n: number) => { if ((cache[id]?.steps || 0) < n) write({ ...cache, [id]: { ...cache[id], steps: n } }) }, [])
  const markQuiz = useCallback((id: string, q: string, ok: boolean) => {
    const cur = cache[id]?.quiz || {}
    if (cur[q] === ok || (cur[q] === true && !ok)) return
    write({ ...cache, [id]: { ...cache[id], quiz: { ...cur, [q]: ok } } })
  }, [])
  const reset = useCallback(() => write({}), [])
  return { get, markDone, markSteps, markQuiz, reset, all: cache }
}
