import { MODULES, ALL, CHAPTERS } from './lessons'
import { useProgress } from './lib/progress'
import { Table } from './ui/kit'

export function Home({ go }: { go: (id: string) => void }) {
  const prog = useProgress()
  const done = ALL.filter((l) => prog.get(l.id).done).length
  const nextUp = ALL.find((l) => !prog.get(l.id).done) ?? ALL[0]
  const mins = ALL.reduce((a, l) => a + l.minutes, 0)
  const chapters = CHAPTERS.filter((c) => c.n > 0)
  return (
    <div className="lesson fade-in">
      <div className="crumb"><span>CoSc 4111</span><span>/</span><span>Wireless Communication &amp; Mobile Computing</span></div>
      <div className="hero" style={{ marginTop: 10 }}>
        <div>
          <h1>Chapters 1–3, taught from zero.</h1>
          <p className="lede">Everything on the mid exam: the introduction, mobile computing, and wireless network principles. Every idea is an animated scene you can step through, then full written notes, worked examples and exam-style exercises, plus a question bank and a mock exam.</p>
          <div className="row" style={{ marginTop: 16 }}>
            <button className="btn-pop" onClick={() => go(nextUp.id)}>{done ? 'Continue' : 'Start'}: {nextUp.title} →</button>
            <button className="btn-pop btn-pop--alt" onClick={() => go('mid-blueprint')}>Mid-exam blueprint</button>
            <button className="btn-pop btn-pop--alt" onClick={() => go('mock-mid')}>Mock exam</button>
            <button className="btn-pop btn-pop--alt" onClick={() => go('sheet')}>Formula sheet</button>
          </div>
        </div>
        <div className="card">
          <div className="tgrid" style={{ margin: 0, gridTemplateColumns: 'repeat(3,1fr)' }}>
            <div className="stat"><b>{ALL.length}</b><span>lessons</span></div>
            <div className="stat"><b>~{Math.round(mins / 60)}h</b><span>of study</span></div>
            <div className="stat"><b>{done}/{ALL.length}</b><span>done</span></div>
          </div>
          <div className="progress" style={{ margin: '10px 0 0' }}><i style={{ width: `${(done / ALL.length) * 100}%` }} /></div>
        </div>
      </div>

      <section className="step">
        <div className="step__head"><span className="step__no">1</span><h2 className="step__label">What the mid exam covers</h2></div>
        <div className="tgrid">
          {chapters.map((c) => {
            const ls = MODULES.filter((m) => m.chapter === c.n).flatMap((m) => m.lessons)
            const d = ls.filter((l) => prog.get(l.id).done).length
            return (
              <button key={c.n} className="tile" style={{ textAlign: 'left' }} onClick={() => go(ls[0].id)}>
                <h4>Chapter {c.n} · {c.title}</h4>
                <p>{c.outline}</p>
                <div className="progress" style={{ margin: '8px 0 2px' }}><i style={{ width: `${(d / ls.length) * 100}%` }} /></div>
                <small style={{ color: 'var(--muted)' }}>{d}/{ls.length} lessons</small>
              </button>
            )
          })}
        </div>
      </section>

      <section className="step">
        <div className="step__head"><span className="step__no">2</span><h2 className="step__label">How each lesson works</h2></div>
        <div className="tgrid">
          <div className="tile tile--o"><h4>① Watch the scene</h4><p>A big animated scene plays. Use <kbd>→</kbd> / <kbd>←</kbd> to step, <kbd>R</kbd> to replay, <kbd>Space</kbd> to pause.</p></div>
          <div className="tile tile--b"><h4>② Read the step</h4><p>The card under the scene explains each step in plain words and lists what changed.</p></div>
          <div className="tile tile--v"><h4>③ Read the notes</h4><p>Textbook-style notes under every scene, written from Schiller, Kamal and Rappaport.</p></div>
          <div className="tile tile--g"><h4>④ Prove it</h4><p>Labs, worked examples and exercises with hints and full solutions. Wrong answers explain why.</p></div>
        </div>
      </section>

      <section className="step">
        <div className="step__head"><span className="step__no">3</span><h2 className="step__label">Pick a module</h2></div>
        {CHAPTERS.map((c) => {
          const mods = MODULES.filter((m) => m.chapter === c.n)
          if (!mods.length) return null
          return (
            <div key={c.n} style={{ marginTop: 14 }}>
              <h3 style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '.06em', color: 'var(--muted)' }}>{c.n ? `Chapter ${c.n} · ${c.title}` : c.title}</h3>
              <div className="tgrid" style={{ marginTop: 8 }}>
                {mods.map((m) => {
                  const d = m.lessons.filter((l) => prog.get(l.id).done).length
                  return (
                    <button key={m.id} className="tile" style={{ textAlign: 'left' }} onClick={() => go(m.lessons[0].id)}>
                      <h4>{m.title}</h4>
                      <p>{m.blurb}</p>
                      <div className="progress" style={{ margin: '8px 0 2px' }}><i style={{ width: `${(d / m.lessons.length) * 100}%` }} /></div>
                      <small style={{ color: 'var(--muted)' }}>{d}/{m.lessons.length} lessons</small>
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })}
      </section>

      <section className="step">
        <div className="step__head"><span className="step__no">4</span><h2 className="step__label">The course in one glance</h2></div>
        <Table head={['Item', 'Detail']} rows={[
          ['Course', 'Wireless Communication and Mobile Computing, CoSc 4111, 3 credit hours / 5 ECTS, Year IV Semester I'],
          ['Prerequisite', 'CoSc 3211 Computer Networking & Data Communication'],
          ['Textbooks', 'Raj Kamal, Mobile Computing (3rd ed.); V. K. Garg, Wireless Communications and Networking; J. Schiller, Mobile Communications (2nd ed.). Reference: Rappaport, Wireless Communications (2nd ed.)'],
          ['Assessment', 'Quiz + individual assignment 10% · Test 20% · Group assignment 10% · Group project 10% · Final exam 50%'],
          ['Mid exam', 'Chapters 1–3: Introduction · Mobile computing · Wireless network principles'],
          ['Later chapters', '4 WLAN/WPAN · 5 Cellular networks · 6 Mobile network layer · 7 Wireless security'],
          ['Labs', 'WLAN config/sim, Bluetooth, WiMAX, MANET, WSN, GSM/GPRS, 3G/LTE, Mobile IP (GNS3, ns-3, OPNET, OMNeT++, NetSim)'],
        ]} />
      </section>
    </div>
  )
}
