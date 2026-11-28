import { MODULES, ALL } from './lessons'
import { useProgress } from './lib/progress'
import { Table } from './ui/kit'

export function Home({ go }: { go: (id: string) => void }) {
  const prog = useProgress()
  const done = ALL.filter((l) => prog.get(l.id).done).length
  const nextUp = ALL.find((l) => !prog.get(l.id).done) ?? ALL[0]
  const mins = ALL.reduce((a, l) => a + l.minutes, 0)
  return (
    <div className="lesson fade-in">
      <div className="crumb"><span>CoSc 4111</span><span>/</span><span>Wireless Communication &amp; Mobile Computing</span></div>
      <div className="hero" style={{ marginTop: 10 }}>
        <div>
          <h1>Chapter 1, taught from zero.</h1>
          <p className="lede">Every idea is a small animated scene you can step through, then a formula, a worked example and exam-style exercises. No prior knowledge assumed. Nothing from the lecture is skipped.</p>
          <div className="row" style={{ marginTop: 16 }}>
            <button className="btn-pop" onClick={() => go(nextUp.id)}>{done ? 'Continue' : 'Start'}: {nextUp.title} →</button>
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
        <div className="step__head"><span className="step__no">1</span><h2 className="step__label">How each lesson works</h2></div>
        <div className="tgrid">
          <div className="tile tile--o"><h4>① Watch the scene</h4><p>A big animated scene plays. Use <kbd>→</kbd> / <kbd>←</kbd> to step, <kbd>R</kbd> to replay, <kbd>Space</kbd> to pause.</p></div>
          <div className="tile tile--b"><h4>② Read the step</h4><p>The panel on the right explains each step in plain words and lists what changed.</p></div>
          <div className="tile tile--v"><h4>③ Play with it</h4><p>Below the scene: sliders and drag-and-drop labs so you feel how the formula behaves.</p></div>
          <div className="tile tile--g"><h4>④ Prove it</h4><p>Worked examples, then exercises with hints and full solutions. Wrong answers explain why.</p></div>
        </div>
      </section>

      <section className="step">
        <div className="step__head"><span className="step__no">2</span><h2 className="step__label">The course in one glance</h2></div>
        <Table head={['Item', 'Detail']} rows={[
          ['Course', 'Wireless Communication and Mobile Computing, CoSc 4111, 3 credit hours / 5 ECTS, Year IV Semester I'],
          ['Prerequisite', 'CoSc 3211 Computer Networking & Data Communication'],
          ['Textbook', 'Raj Kamal, Mobile Computing, 3rd ed., Oxford University Press, 2019'],
          ['Assessment', 'Quiz + individual assignment 10% · Test 20% · Group assignment 10% · Group project 10% · Final exam 50%'],
          ['Chapters', '1 Introduction · 2 Mobile computing · 3 Wireless principles · 4 WLAN/WPAN · 5 Cellular · 6 Mobile network layer · 7 Wireless security'],
          ['Labs', 'WLAN config/sim, Bluetooth, WiMAX, MANET, WSN, GSM/GPRS, 3G/LTE/5G, Mobile IP (GNS3, ns-3, OPNET, OMNeT++, NetSim)'],
        ]} />
      </section>

      <section className="step">
        <div className="step__head"><span className="step__no">3</span><h2 className="step__label">Pick a module</h2></div>
        <div className="tgrid">
          {MODULES.map((m, i) => {
            const d = m.lessons.filter((l) => prog.get(l.id).done).length
            return (
              <button key={m.id} className="tile" style={{ textAlign: 'left' }} onClick={() => go(m.lessons[0].id)}>
                <h4>{String(i + 1).padStart(2, '0')}. {m.title}</h4>
                <p>{m.blurb}</p>
                <div className="progress" style={{ margin: '8px 0 2px' }}><i style={{ width: `${(d / m.lessons.length) * 100}%` }} /></div>
                <small style={{ color: 'var(--muted)' }}>{d}/{m.lessons.length} lessons</small>
              </button>
            )
          })}
        </div>
      </section>
    </div>
  )
}
