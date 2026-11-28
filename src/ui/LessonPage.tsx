import { useCallback, useEffect, useMemo, useRef, useState, memo } from 'react'
import { createPortal } from 'react-dom'
import { Tex } from './Tex'
import { IconHTML, IsoGrid, SceneDefs, type LessonDef } from './stage'
import { LessonCtx } from './kit'
import { useProgress } from '../lib/progress'

const TAGS: Record<string, string> = { problem: 'Problem', idea: 'Key idea', technique: 'Technique', solution: 'Solution', formula: 'Formula', exam: 'Exam', demo: 'Try it' }

export function LessonPage({ lesson, asideEl, prev, next, go, position }: {
  lesson: LessonDef; asideEl: HTMLElement | null; prev?: LessonDef; next?: LessonDef; go: (id: string) => void; position: string
}) {
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [replayKey, setReplayKey] = useState(0)
  const [maxStep, setMaxStep] = useState(0)
  const prog = useProgress()
  const N = lesson.steps.length

  // reset when lesson changes
  useEffect(() => { setStep(0); setMaxStep(0); setPlaying(true) }, [lesson.id])

  const goStep = useCallback((i: number) => {
    const n = Math.max(0, Math.min(N - 1, i))
    setStep(n)
    setMaxStep((m) => Math.max(m, n))
  }, [N])
  const replay = useCallback(() => setReplayKey((k) => k + 1), [])

  useEffect(() => { prog.markSteps(lesson.id, maxStep + 1); if (maxStep === N - 1) prog.markDone(lesson.id, true) /* eslint-disable-next-line */ }, [maxStep, lesson.id])

  // keyboard
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const tg = e.target as HTMLElement
      if (tg && (tg.tagName === 'INPUT' || tg.tagName === 'TEXTAREA' || tg.tagName === 'SELECT')) return
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === 'ArrowRight') { e.preventDefault(); goStep(step + 1) }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); goStep(step - 1) }
      else if (e.key === 'r' || e.key === 'R') replay()
      else if (e.key === ' ' && tg.tagName !== 'BUTTON') { e.preventDefault(); setPlaying((p) => !p) }
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [step, goStep, replay])

  const cur = lesson.steps[Math.min(step, N - 1)]

  const valsAt = useMemo(() => {
    const out: (string | null)[][] = []
    let last: (string | null)[] = (lesson.chips ?? []).map(() => null)
    lesson.steps.forEach((s) => { last = s.vals ? s.vals : last; out.push(last) })
    return out
  }, [lesson])
  const vals = valsAt[Math.min(step, N - 1)] ?? []
  const prevVals = step > 0 ? valsAt[step - 1] : (lesson.chips ?? []).map(() => null)

  const Extras = lesson.Extras
  const Notes = lesson.Notes

  return (
    <LessonCtx.Provider value={{ id: lesson.id }}>
      <article className="lesson fade-in" key={lesson.id}>
        <div className="crumb"><span>{lesson.module}</span><span>/</span><span>{position}</span></div>
        <div className="lesson-head">
          <h1>{lesson.title}</h1>
          <div className="badges">
            <span className="badge"><IconHTML name="clock" size={12} /> {lesson.minutes} min</span>
            <span className="badge badge--g">{lesson.level}</span>
            <span className="badge badge--v">{N} steps</span>
          </div>
        </div>
        <p className="lede">{lesson.lede}</p>

        <div className="stage-card">
          <div className="stage-top">
            <div className="chips">
              {(lesson.chips ?? []).map((c, i) => (
                <div key={c.label} className={'chipbox' + (vals[i] && vals[i] !== prevVals[i] ? ' hot' : '')}>
                  <small><IconHTML name={c.icon} size={11} /> {c.label}</small>
                  <b>{vals[i] ?? '—'}</b>
                </div>
              ))}
            </div>
            <div className="stage-btns">
              <button className="btn-pop btn-pop--alt" onClick={replay} title="Replay (R)">↺ Replay</button>
              <button className="btn-pop btn-pop--alt" onClick={() => setPlaying((p) => !p)} title="Pause (Space)">{playing ? '❚❚ Pause' : '▶ Play'}</button>
            </div>
          </div>
          <div className="stage-main">
            <StageView lesson={lesson} step={step} playing={playing} replayKey={replayKey} title={cur.title} />
            <div className="narr-inline">
              {renderStepCard()}
            </div>
          </div>
          {lesson.legend && (
            <div className="stage-legend">
              {lesson.legend.map((l) => <span key={l.label}><i style={{ background: l.color }} />{l.label}</span>)}
            </div>
          )}
        </div>

        <div className="track-card">
          <div className="track-head"><span>In this lesson</span><span>Step {step + 1} of {N}</span></div>
          <ol className="track" style={{ ['--n' as string]: N }}>
            {lesson.steps.map((s, i) => (
              <li key={i} className={(i < step ? 'past ' : '') + (i === step ? 'cur' : '')}>
                <button onClick={() => goStep(i)} aria-label={`Step ${i + 1}: ${s.title}`}><span>{i + 1}</span></button>
                <em>{s.title.length > 13 ? s.title.slice(0, 12) + '…' : s.title}</em>
              </li>
            ))}
          </ol>
        </div>

        {Notes && (
          <section className="notes" aria-label="Written notes">
            <div className="step__head"><span className="step__no" style={{ background: 'var(--amber-soft)' }}>📖</span><h2 className="step__label">Read: the full notes</h2></div>
            <Notes />
          </section>
        )}

        {Extras && <Extras />}

        <div className="pager">
          {prev ? <button className="btn-pop btn-pop--alt" onClick={() => go(prev.id)}>← {prev.title}</button> : <span />}
          {next ? <button className="btn-pop" onClick={() => go(next.id)}>Next lesson: {next.title} →</button> : <span />}
        </div>
      </article>
      {asideEl && createPortal(renderSideCards(), asideEl)}
    </LessonCtx.Provider>
  )

  function renderStepCard() {
    return (
        <div className="narr card" key={step}>
          <div className="narr__top">
            <span className="eyebrow-s">Step {step + 1} / {N}</span>
            <span className={'tagpill tag--' + cur.tag}>{TAGS[cur.tag]}</span>
          </div>
          <h2 className="narr__title">{cur.title}</h2>
          <div className="narr__body fade-in">{cur.body}</div>
          {cur.changed && cur.changed.length > 0 && (
            <div className="changed">
              <div className="eyebrow-s">What changed</div>
              <ul>{cur.changed.map((c, i) => <li key={i}><i>+</i>{c}</li>)}</ul>
            </div>
          )}
          <div className="narr__nav">
            <button className="btn-pop btn-pop--alt" disabled={step === 0} onClick={() => goStep(step - 1)}>← Back</button>
            {step < N - 1 ? (
              <button className="btn-pop nxt" onClick={() => goStep(step + 1)}>Next: {lesson.steps[step + 1].title} →</button>
            ) : next ? (
              <button className="btn-pop nxt" onClick={() => go(next.id)}>Next lesson →</button>
            ) : <span className="chip">End of the course 🎉</span>}
          </div>
          <div className="keys"><kbd>←</kbd><kbd>→</kbd> step · <kbd>R</kbd> replay · <kbd>Space</kbd> pause</div>
        </div>
    )
  }

  function renderSideCards() {
    const learnDone = (i: number) => maxStep >= Math.ceil(((i + 1) * N) / lesson.learn.length) - 1
    return (
      <div className="narr-wrap">
        <div className="card learn">
          <div className="eyebrow-s">You'll learn</div>
          <ul>
            {lesson.learn.map((l, i) => (
              <li key={i} className={learnDone(i) ? 'on' : ''}><span className="cb">{learnDone(i) ? '✓' : ''}</span>{l}</li>
            ))}
          </ul>
        </div>

        {(lesson.formulas?.length || lesson.terms?.length) ? (
          <div className="card learn">
            {lesson.formulas && lesson.formulas.length > 0 && (
              <>
                <div className="eyebrow-s">Formulas in this lesson</div>
                {lesson.formulas.map((f) => (
                  <div className="fcard" key={f.label}><small>{f.label}</small><Tex m={f.tex} /></div>
                ))}
              </>
            )}
            {lesson.terms && lesson.terms.length > 0 && (
              <>
                <div className="eyebrow-s" style={{ marginTop: 10 }}>Stuck on a word?</div>
                <dl>{lesson.terms.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              </>
            )}
          </div>
        ) : null}
      </div>
    )
  }
}

const StageView = memo(function StageView({ lesson, step, playing, replayKey, title }: { lesson: LessonDef; step: number; playing: boolean; replayKey: number; title: string }) {
  const [t, setT] = useState(0)
  const tRef = useRef(0)
  const startRef = useRef(0)
  const playRef = useRef(playing)
  playRef.current = playing
  useEffect(() => { tRef.current = 0; startRef.current = 0; setT(0) }, [lesson.id])
  const keyRef = useRef('')
  const key = lesson.id + ':' + step + ':' + replayKey
  if (keyRef.current !== key) { keyRef.current = key; startRef.current = tRef.current }
  useEffect(() => {
    let raf = 0
    let last = performance.now()
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (playRef.current) { tRef.current += dt; setT(tRef.current) }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])
  const st = Math.max(0, t - startRef.current)
  return (
    <svg className="stage-svg" viewBox="-300 -175 600 350" preserveAspectRatio="xMidYMid meet" role="img" aria-label={`Animated scene for step ${step + 1}: ${title}`}>
      <SceneDefs />
      <IsoGrid />
      {lesson.scene({ step, t, st })}
    </svg>
  )
})

