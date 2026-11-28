import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { MODULES, ALL, CHAPTERS, type Module } from './lessons'
import { LessonPage } from './ui/LessonPage'
import { useProgress } from './lib/progress'
import { Tex } from './ui/Tex'
import { Home } from './Home'

type Route = { kind: 'home' } | { kind: 'sheet' } | { kind: 'lesson'; id: string }
const parse = (h: string): Route => {
  const m = h.replace(/^#\/?/, '')
  if (m.startsWith('lesson/')) { const id = m.slice(7); if (ALL.some((l) => l.id === id)) return { kind: 'lesson', id } }
  if (m === 'sheet') return { kind: 'sheet' }
  return { kind: 'home' }
}

const FOLDER: Record<string, [string, string]> = {
  sand: ['#d5b07a', '#a4824e'], violet: ['#7c63d0', '#5a43a6'], green: ['#3fa456', '#2a7a3d'], orange: ['#e8834d', '#b8602f'],
  blue: ['#2f86ce', '#1f63a0'], teal: ['#2a9d8f', '#1d7066'], rose: ['#d9577a', '#a83a58'], slate: ['#64728a', '#434e61'], olive: ['#8c9a3c', '#626d26'],
}
const Folder = ({ tone }: { tone: string }) => (
  <svg className="folder" width="20" height="18" viewBox="0 0 22 19"><path d="M2 3.5A1.5 1.5 0 0 1 3.5 2h5l2 2.2h8A1.5 1.5 0 0 1 20 5.7V16a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 2 16z" fill={FOLDER[tone][0]} stroke={FOLDER[tone][1]} strokeWidth="1.2" strokeLinejoin="round" /></svg>
)

export default function App() {
  const [route, setRoute] = useState<Route>(() => parse(location.hash))
  const [openMod, setOpenMod] = useState<Record<string, boolean>>({})
  const [search, setSearch] = useState(false)
  const [navOpen, setNavOpen] = useState(false)
  const [asideOpen, setAsideOpen] = useState(false)
  const [asideEl, setAsideEl] = useState<HTMLElement | null>(null)
  const mainRef = useRef<HTMLDivElement>(null)
  const prog = useProgress()

  useEffect(() => { document.documentElement.setAttribute('data-theme', 'light') }, [])
  useEffect(() => { const f = () => { setRoute(parse(location.hash)); setNavOpen(false); setAsideOpen(false) }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  useEffect(() => { mainRef.current?.scrollTo({ top: 0 }) }, [route])
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setSearch(true) }
      if (e.key === 'Escape') setSearch(false)
    }
    addEventListener('keydown', h); return () => removeEventListener('keydown', h)
  }, [])

  const go = useCallback((id: string) => { location.hash = id === '' ? '#/' : id === 'sheet' ? '#/sheet' : '#/lesson/' + id }, [])
  const activeId = route.kind === 'lesson' ? route.id : ''
  useEffect(() => {
    if (activeId) { const m = MODULES.find((m) => m.lessons.some((l) => l.id === activeId)); if (m) setOpenMod((o) => ({ ...o, [m.id]: true })) }
  }, [activeId])

  const done = ALL.filter((l) => prog.get(l.id).done).length
  const idx = ALL.findIndex((l) => l.id === activeId)
  const lesson = idx >= 0 ? ALL[idx] : null
  const mod = lesson ? MODULES.find((m) => m.lessons.includes(lesson))! : null
  const posInMod = lesson && mod ? `Lesson ${mod.lessons.indexOf(lesson) + 1} of ${mod.lessons.length}` : ''

  return (
    <div className="window">
      <header className="topbar">
        <button className="icon-btn only-narrow" aria-label="Menu" onClick={() => setNavOpen((o) => !o)}>☰</button>
        <a className="brand" href="#/" aria-label="Wireless home">
          <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden><circle cx="16" cy="24" r="3" fill="#1d1b18" /><path d="M9 18a10 10 0 0 1 14 0M4 12a17 17 0 0 1 24 0" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg>
          <span className="brand__name">Wire<span>less</span></span>
          <span className="brand__tag">Ch. 1–3 · mid exam</span>
        </a>
        <nav className="nav">
          <a className={'nav__item' + (route.kind === 'home' ? ' is-active' : '')} href="#/">Learn</a>
          <a className={'nav__item' + (route.kind === 'sheet' ? ' is-active' : '')} href="#/sheet">Formula sheet</a>
          <a className={'nav__item' + (activeId && MODULES.find((m) => m.chapter === 0)?.lessons.some((l) => l.id === activeId) ? ' is-active' : '')} href="#/lesson/mid-blueprint">Exam lab</a>
        </nav>
        <div className="topbar__spacer" />
        <button className="search" onClick={() => setSearch(true)} aria-label="Search lessons"><span>⌕</span><span className="l">Search lessons &amp; concepts…</span><kbd>Ctrl K</kbd></button>
        {lesson && <button className="icon-btn only-narrow" aria-label="Lesson notes" onClick={() => setAsideOpen((o) => !o)}>ℹ</button>}
      </header>

      <div className={'body' + (lesson ? '' : ' no-aside')}>
        <aside className={'sidebar' + (navOpen ? ' open' : '')}>
          <div className="tree-root"><svg width="20" height="18" viewBox="0 0 22 19"><path d="M2 3.5A1.5 1.5 0 0 1 3.5 2h5l2 2.2h8A1.5 1.5 0 0 1 20 5.7V16a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 2 16z" fill="#1d1b18" /></svg>Chapters 1–3<small>{ALL.length} lessons</small></div>
          <div className="progress" role="progressbar" aria-valuenow={done} aria-valuemax={ALL.length}><i style={{ width: `${(done / ALL.length) * 100}%` }} /></div>
          <div className="course">
            {CHAPTERS.map((c) => {
              const mods = MODULES.filter((m) => m.chapter === c.n)
              if (!mods.length) return null
              const all = mods.flatMap((m) => m.lessons)
              const cd = all.filter((l) => prog.get(l.id).done).length
              return (
                <div key={c.n} className="chap">
                  <div className="chap__head"><span>{c.n ? `Chapter ${c.n}` : 'Exam'} · {c.title}</span><span className="mod__count">{cd}/{all.length}</span></div>
                  {mods.map((m: Module) => {
                    const open = !!openMod[m.id]
                    const md = m.lessons.filter((l) => prog.get(l.id).done).length
                    return (
                      <div key={m.id} className={'mod' + (open ? ' is-open' : '')}>
                        <button className="mod__head" onClick={() => setOpenMod((o) => ({ ...o, [m.id]: !o[m.id] }))} aria-expanded={open}>
                          <span className="mod__chev">▸</span><Folder tone={m.tone} /><span>{m.title}</span><span className="mod__count">{md}/{m.lessons.length}</span>
                        </button>
                        <div className="mod__body"><div className="mod__clip"><ul className="mod__lessons">
                          {m.lessons.map((l) => (
                            <li key={l.id}><button className={'lesson-link' + (l.id === activeId ? ' is-active' : '') + (prog.get(l.id).done ? ' is-done' : '')} onClick={() => go(l.id)}>
                              <span className="tick">✓</span><span>{l.title}</span></button></li>
                          ))}
                        </ul></div></div>
                      </div>
                    )
                  })}
                </div>
              )
            })}
          </div>
          <div className="sidebar__foot"><span>Progress {done} / {ALL.length}</span><button className="btn-pop btn-pop--alt" style={{ marginLeft: 'auto', padding: '2px 8px' }} onClick={() => { if (confirm('Reset all progress?')) prog.reset() }}>Reset</button></div>
        </aside>

        <main className="main" ref={mainRef}>
          {route.kind === 'home' && <Home go={go} />}
          {route.kind === 'sheet' && <Sheet go={go} />}
          {lesson && (
            <LessonPage key={lesson.id} lesson={lesson} asideEl={asideEl} prev={ALL[idx - 1]} next={ALL[idx + 1]} go={go} position={posInMod} />
          )}
        </main>

        <aside className={'aside' + (asideOpen ? ' open' : '')} ref={setAsideEl} aria-label="Lesson guide" />
      </div>

      {search && <Search close={() => setSearch(false)} go={(id) => { setSearch(false); go(id) }} />}
    </div>
  )
}

function Search({ close, go }: { close: () => void; go: (id: string) => void }) {
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const res = useMemo(() => {
    const s = q.trim().toLowerCase()
    const all = ALL.map((l) => ({ l, hay: (l.title + ' ' + l.lede + ' ' + (l.terms ?? []).map((t) => t[0] + ' ' + t[1]).join(' ') + ' ' + l.module).toLowerCase() }))
    return (s ? all.filter((x) => s.split(/\s+/).every((w) => x.hay.includes(w))) : all).slice(0, 30)
  }, [q])
  return (
    <div className="modal-bg" onClick={close}>
      <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Search">
        <input autoFocus placeholder="Search: Aloha, CDMA, Android, QAM, ISM…" value={q} onChange={(e) => { setQ(e.target.value); setSel(0) }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(res.length - 1, s + 1)) }
            if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(0, s - 1)) }
            if (e.key === 'Enter' && res[sel]) go(res[sel].l.id)
          }} />
        <ul>{res.map((x, i) => <li key={x.l.id}><button className={i === sel ? 'sel' : ''} onClick={() => go(x.l.id)}>{x.l.title}<small>{x.l.module}</small></button></li>)}
          {res.length === 0 && <li style={{ padding: 16, color: 'var(--muted)' }}>Nothing found.</li>}</ul>
      </div>
    </div>
  )
}

function Sheet({ go }: { go: (id: string) => void }) {
  return (
    <div className="lesson fade-in">
      <div className="crumb"><span>Exam toolkit</span></div>
      <h1>Formula sheet</h1>
      <p className="lede">Every formula from Chapters 1–3, grouped by module. Click a title to jump to the lesson that explains it.</p>
      {MODULES.map((m) => {
        const items = m.lessons.filter((l) => l.formulas?.length)
        if (!items.length) return null
        return (
          <section className="step" key={m.id}>
            <div className="step__head"><span className="step__no">{m.title[0]}</span><h2 className="step__label">{m.title}</h2></div>
            <div className="tgrid">
              {items.flatMap((l) => l.formulas!.map((f) => (
                <div className="tile" key={l.id + f.label}>
                  <h4><button style={{ textAlign: 'left', fontWeight: 800 }} onClick={() => go(l.id)}>{f.label}</button></h4>
                  <div style={{ overflowX: 'auto' }}><Tex m={f.tex} /></div>
                </div>
              )))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
