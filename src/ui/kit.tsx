import { createContext, useContext, useId, useState, type ReactNode } from 'react'
import { useProgress } from '../lib/progress'
import { Tex } from './Tex'

export const LessonCtx = createContext<{ id: string }>({ id: '' })

/* ---------- layout ---------- */
const STEP_COL: Record<string, string> = { hook: 'step--hook', play: 'step--play', formula: 'step--formula', worked: 'step--worked', check: 'step--check' }
export function Section({ kind = 'play', n, title, children }: { kind?: 'hook' | 'play' | 'formula' | 'worked' | 'check'; n?: number | string; title: string; children: ReactNode }) {
  return (
    <section className={'step ' + STEP_COL[kind]}>
      <div className="step__head">
        <span className="step__no">{n ?? '•'}</span>
        <h2 className="step__label">{title}</h2>
      </div>
      {children}
    </section>
  )
}
const CALL: Record<string, [string, string]> = { idea: ['💡', 'Key idea'], trap: ['⚠️', 'Exam trap'], note: ['📝', 'Note'], exam: ['🎯', 'Exam tip'] }
export function Callout({ kind = 'idea', title, children }: { kind?: 'idea' | 'trap' | 'note' | 'exam'; title?: string; children: ReactNode }) {
  return (
    <div className={'callout callout--' + kind}>
      <span className="callout__ic">{CALL[kind][0]}</span>
      <div><b className="t">{title ?? CALL[kind][1]}</b>{children}</div>
    </div>
  )
}
export function Takeaways({ items }: { items: ReactNode[] }) {
  return (
    <div className="takeaways">
      <h3>Remember for the exam</h3>
      <ul>{items.map((t, i) => <li key={i}>{t}</li>)}</ul>
    </div>
  )
}
export const Tiles = ({ children }: { children: ReactNode }) => <div className="tgrid">{children}</div>
export const Tile = ({ tone = '', title, icon, children }: { tone?: 'g' | 'v' | 'o' | 'b' | 'r' | 'a' | ''; title: string; icon?: ReactNode; children: ReactNode }) => (
  <div className={'tile' + (tone ? ' tile--' + tone : '')}><h4>{icon}{title}</h4>{children}</div>
)
export function Table({ head, rows }: { head: ReactNode[]; rows: ReactNode[][] }) {
  return (
    <table className="tbl">
      <thead><tr>{head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
      <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
    </table>
  )
}
export const Hl = ({ children }: { children: ReactNode }) => <span className="hl">{children}</span>
export const Play = ({ title, children }: { title?: string; children: ReactNode }) => (
  <div className="card card--play">{title && <div className="card__title">{title}</div>}{children}</div>
)
export function Worked({ title, given, steps, answer }: { title: ReactNode; given?: ReactNode; steps: ReactNode[]; answer: ReactNode }) {
  return (
    <div className="card" style={{ marginTop: 14 }}>
      <div className="card__title">Worked example</div>
      <p><strong>{title}</strong></p>
      {given && <p style={{ color: 'var(--muted)', marginTop: 4 }}>{given}</p>}
      <ol className="steps">{steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
      <div className="fb ok" style={{ marginTop: 10 }}><strong>Answer: </strong>{answer}</div>
    </div>
  )
}

/* ---------- controls ---------- */
export function Slider({ label, value, min, max, step = 1, onChange, show }: { label: string; value: number; min: number; max: number; step?: number; onChange: (v: number) => void; show?: (v: number) => string }) {
  const id = useId()
  return (
    <div className="ctl">
      <label htmlFor={id}><span>{label}</span><output>{show ? show(value) : value}</output></label>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(parseFloat(e.target.value))} />
    </div>
  )
}
export function Seg<T extends string | number>({ value, options, onChange }: { value: T; options: { v: T; label: string }[]; onChange: (v: T) => void }) {
  return (
    <div className="seg" role="group">
      {options.map((o) => <button key={String(o.v)} className={o.v === value ? 'on' : ''} onClick={() => onChange(o.v)}>{o.label}</button>)}
    </div>
  )
}
export const Readouts = ({ items }: { items: [string, ReactNode][] }) => (
  <div className="readouts">{items.map(([k, v]) => <div className="readout" key={k}><small>{k}</small>{v}</div>)}</div>
)

/* ---------- exercises ---------- */
function useQ(q: string) {
  const { id } = useContext(LessonCtx)
  const p = useProgress()
  return (ok: boolean) => p.markQuiz(id, q, ok)
}
export function MCQ({ id, q, opts, answer, why, tag = 'Check yourself' }: { id: string; q: ReactNode; opts: ReactNode[]; answer: number; why: ReactNode; tag?: string }) {
  const [pick, setPick] = useState<number | null>(null)
  const rec = useQ(id)
  const done = pick !== null
  return (
    <div className="quiz">
      <div className="quiz__tag">{tag}</div>
      <div className="quiz__q">{q}</div>
      <div className="opts">
        {opts.map((o, i) => (
          <button key={i} disabled={done} className={'opt' + (done && i === answer ? ' right' : '') + (done && pick === i && i !== answer ? ' wrong' : '')}
            onClick={() => { setPick(i); rec(i === answer) }}>
            <span className="k">{String.fromCharCode(65 + i)}</span><span>{o}</span>
          </button>
        ))}
      </div>
      {done && <div className={'fb ' + (pick === answer ? 'ok' : 'no')}><strong>{pick === answer ? 'Correct. ' : 'Not quite. '}</strong>{why}</div>}
      {done && pick !== answer && <button className="btn-pop btn-pop--alt" style={{ marginTop: 8 }} onClick={() => setPick(null)}>Try again</button>}
    </div>
  )
}

const parseNum = (s: string) => {
  const t = s.replace(/,/g, '').replace(/−/g, '-').replace(/×\s*10\^?/g, 'e').trim()
  const v = Number(t)
  return isNaN(v) ? null : v
}
export function Num({ id, q, answer, unit, tol = 0.02, abs, hint, solution, tag = 'Exercise' }: { id: string; q: ReactNode; answer: number; unit?: string; tol?: number; abs?: number; hint?: ReactNode; solution: ReactNode; tag?: string }) {
  const [val, setVal] = useState('')
  const [state, setState] = useState<'idle' | 'ok' | 'no'>('idle')
  const [showH, setShowH] = useState(false)
  const [showS, setShowS] = useState(false)
  const rec = useQ(id)
  const check = () => {
    const v = parseNum(val)
    if (v === null) { setState('no'); return }
    const ok = abs !== undefined ? Math.abs(v - answer) <= abs : Math.abs(v - answer) <= tol * Math.max(Math.abs(answer), 1e-12)
    setState(ok ? 'ok' : 'no')
    rec(ok)
  }
  return (
    <div className="quiz">
      <div className="quiz__tag">{tag}</div>
      <div className="quiz__q">{q}</div>
      <div className="answer-row">
        <input type="text" inputMode="decimal" placeholder="your answer" value={val} aria-label="Your answer"
          onChange={(e) => { setVal(e.target.value); setState('idle') }} onKeyDown={(e) => e.key === 'Enter' && check()} />
        {unit && <span className="chip">{unit}</span>}
        <button className="btn-pop" onClick={check}>Check</button>
        {hint && <button className="btn-pop btn-pop--alt" onClick={() => setShowH((s) => !s)}>Hint</button>}
        <button className="btn-pop btn-pop--alt" onClick={() => setShowS((s) => !s)}>{showS ? 'Hide' : 'Show'} solution</button>
      </div>
      {showH && hint && <div className="fb">{hint}</div>}
      {state === 'ok' && <div className="fb ok"><strong>Correct.</strong> Nice — now read the solution once to lock in the method.</div>}
      {state === 'no' && <div className="fb no"><strong>Not yet.</strong> Check units and the formula, or open the hint. (Answer within {abs !== undefined ? `±${abs}` : `${Math.round(tol * 100)}%`} counts.)</div>}
      {showS && <div className="fb">{solution}</div>}
    </div>
  )
}
/** A problem whose numbers re-roll. gen(rng) returns everything needed. */
export function Gen<T>({ id, gen, render, tag = 'Fresh numbers' }: { id: string; gen: (r: () => number) => T; render: (g: T, again: () => void) => ReactNode; tag?: string }) {
  const [seed, setSeed] = useState(1)
  const rng = (() => { let s = seed * 9301 + 49297; return () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296 } })()
  const g = gen(rng)
  return (
    <div key={seed}>
      {render(g, () => setSeed((s) => s + 1))}
      <div style={{ marginTop: 8 }}><span className="chip">{tag}</span> <button className="btn-pop btn-pop--alt" onClick={() => setSeed((s) => s + 1)}>New numbers ↻</button></div>
      <span hidden>{id}</span>
    </div>
  )
}
export const T = ({ m }: { m: string }) => <Tex m={m} />
