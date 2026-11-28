import { useState } from 'react'
import { Block, Ico, Link, Phone, Pill, Rings, Tile, Tower, Txt, type LessonDef, type Tone } from '../ui/stage'
import { Callout, Hl, MCQ, Num, Play, Readouts, Section, Seg, Slider, Table, Takeaways, Tile as Card, Tiles, T } from '../ui/kit'
import { Fields, Lanes, Node, Range, Hub, pulse } from '../ui/scenes'
import { fmt } from '../lib/math'
import * as N from '../notes/ch3x'

const MAC = 'Medium access control'

/* =========================================================================
   Why wireless needs its own MAC
   ========================================================================= */
const macWhy: LessonDef = {
  id: 'mac-why', module: MAC, title: 'Why wireless needs its own MAC: hidden, exposed and near/far terminals', minutes: 13, level: 'Exam',
  lede: 'Ethernet’s CSMA/CD listens for collisions while sending. Over radio that fails, because collisions happen at the receiver, not the sender. Three classic scenarios show why.',
  chips: [{ label: 'Problem', icon: 'x' }, { label: 'Who hears whom', icon: 'wifi' }, { label: 'Fix', icon: 'check' }],
  legend: [{ color: '#2f86ce', label: 'radio range' }, { color: '#c0392b', label: 'collision' }],
  learn: ['Explain why CSMA/CD does not work in wireless networks', 'Describe the hidden terminal problem', 'Describe the exposed terminal problem', 'Describe the near/far effect and why CDMA needs power control'],
  terms: [['CSMA/CD', 'Carrier sense multiple access with collision detection: Ethernet listens while sending and aborts on a collision.'], ['Hidden terminal', 'A station the sender cannot hear but the receiver can; their frames collide at the receiver.'], ['Exposed terminal', 'A station that defers needlessly because it hears a sender whose receiver it could not disturb.'], ['Power control', 'Adjusting each sender’s power so all arrive at the receiver at about the same level.']],
  steps: [
    { title: 'Why not CSMA/CD?', tag: 'problem', vals: ['CSMA/CD', 'sender listens', 'fails'],
      body: <><p>Ethernet senders detect collisions <strong>at the sender</strong>. Radio signal strength falls with distance², so a sender’s own signal drowns everything else; most radios cannot even listen while sending.</p><p>And the collision that matters happens <Hl>at the receiver</Hl>, which the sender may not be able to hear.</p></>, changed: ['Collisions are at the receiver'] },
    { title: 'Hidden terminal', tag: 'problem', vals: ['Hidden', 'A↔B, B↔C, not A↔C', 'RTS/CTS'],
      body: <><p>A sends to B. C cannot hear A, so carrier sense tells C the medium is free. C also sends to B: <strong>collision at B</strong>. A is <strong>hidden</strong> for C (and C for A).</p></>, changed: ['A and C collide at B'] },
    { title: 'Exposed terminal', tag: 'problem', vals: ['Exposed', 'B→A, C wants D', 'RTS/CTS'],
      body: <><p>B sends to A. C wants to send to D, outside B’s range. C hears B, so it <strong>waits</strong>, although its frame would not disturb A. C is <strong>exposed</strong> to B: capacity is wasted.</p></>, changed: ['C waits for nothing'] },
    { title: 'Near and far terminals', tag: 'problem', vals: ['Near/far', 'B near, A far', 'power control'],
      body: <><p>A and B both send to C. B is close, A far away. B’s strong signal <strong>drowns</strong> A’s weak one, so C cannot hear A at all. Carrier sense at A or B does not reveal this.</p><p>Severe for <strong>CDMA</strong>, where everyone sends at once: senders need precise <strong>power control</strong> so all arrive equally strong.</p></>, changed: ['The near one drowns the far one'] },
    { title: 'So: specialised MACs', tag: 'solution', vals: ['all', '—', 'SDMA, FDMA, TDMA, CDMA'],
      body: <><p>Wireless MACs separate users in space, frequency, time or code (<strong>SDMA, FDMA, TDMA, CDMA</strong>). TDMA-style schemes include fixed TDM, Aloha, CSMA, reservations, <strong>MACA (RTS/CTS)</strong>, polling and ISMA: the next lessons.</p></>, changed: ['The MAC toolbox'] },
  ],
  scene: ({ step, t }) => {
    if (step === 0) return (
      <g>
        <Node x={-150} y={40} icon="laptop" label="sender" a={24} h={12} on t={t} />
        <Node x={150} y={40} icon="laptop" label="receiver" a={24} h={12} />
        <Rings x={-150} y={40} t={t} maxR={150} />
        <Ico name="bolt" x={150} y={-20} size={32} stroke="#c0392b" />
        <Pill x={150} y={-56} text="collision happens HERE" size={10} tone="bad" />
        <Pill x={-150} y={-56} text="sender hears only itself" size={10} tone="warn" />
      </g>
    )
    if (step === 1 || step === 2) {
      const pos = step === 1 ? { A: -180, B: 0, C: 180 } : { A: -210, B: -70, C: 70 }
      return (
        <g>
          {(['A', 'B', 'C'] as const).map((k) => <Range key={k} x={pos[k]} y={40} r={190} color={k === 'B' ? '#2f8a43' : '#2f86ce'} opacity={0.6} fill={0.03} />)}
          {step === 2 && <Range x={210} y={40} r={190} color="#a69d91" opacity={0.6} fill={0.02} />}
          {(['A', 'B', 'C'] as const).map((k) => <Node key={k} x={pos[k]} y={40} icon="laptop" tone={k === 'B' ? 'green' : 'blue'} label={k} a={20} h={10} on={step === 1 ? k !== 'B' : k === 'B'} t={t} />)}
          {step === 2 && <Node x={210} y={40} icon="laptop" label="D" a={20} h={10} />}
          {step === 1 && <><Link pts={[[-160, 30], [-22, 30]]} kind="flow" arrow="end" color="o" /><Link pts={[[160, 30], [22, 30]]} kind="flow" arrow="end" color="o" /><Ico name="bolt" x={0} y={-25} size={30} stroke="#c0392b" /><Pill x={0} y={-60} text="collision at B" size={10.5} tone="bad" /><Pill x={0} y={130} text="A and C cannot hear each other" size={10} tone="warn" /></>}
          {step === 2 && <><Link pts={[[-90, 30], [-190, 30]]} kind="flow" arrow="end" color="o" /><Link pts={[[90, 30], [190, 30]]} kind="dash" arrow="end" /><Pill x={140} y={-30} text="C waits (needlessly)" size={10} tone="warn" /><Pill x={-140} y={-30} text="B → A" size={10} tone="info" /></>}
        </g>
      )
    }
    if (step === 3) {
      const w = (pulse(t) * 0.4 + 0.6)
      return (
        <g>
          <Node x={-220} y={40} icon="phone" label="A (far)" a={20} h={10} />
          <Node x={110} y={40} icon="phone" label="B (near)" a={20} h={10} on t={t} />
          <Node x={210} y={40} icon="tower" tone="green" label="C" a={24} h={14} />
          <Link pts={[[-200, 32], [186, 32]]} kind="dash" arrow="end" width={1.2} opacity={0.5} />
          <Link pts={[[132, 26], [186, 26]]} kind="flow" arrow="end" color="o" width={4 * w} />
          <Pill x={-60} y={-20} text="weak at C" size={10} />
          <Pill x={160} y={-30} text="drowns A" size={10} tone="bad" />
          <Pill x={0} y={120} text="CDMA → power control" size={11} tone="warn" />
        </g>
      )
    }
    return <Hub centre="wireless MAC" icon="grid" items={[{ label: 'SDMA' }, { label: 'FDMA' }, { label: 'TDMA' }, { label: 'CDMA' }, { label: 'Aloha / CSMA' }, { label: 'Reservation' }, { label: 'MACA RTS/CTS' }, { label: 'Polling / ISMA' }]} t={t} rx={215} ry={115} />
  },
  Notes: N.macWhyNotes,
  Extras: () => {
    const [d1, setD1] = useState(0.8)
    const [d2, setD2] = useState(0.8)
    const ab = d1 <= 1, bc = d2 <= 1, ac = d1 + d2 <= 1
    const hidden = ab && bc && !ac
    return (
      <>
        <Section kind="play" n="2" title="Hidden-terminal lab">
          <Play title="Three stations on a line, each with range 1">
            <div className="row">
              <Slider label="Distance A–B" value={d1} min={0.3} max={1.5} step={0.05} onChange={setD1} show={(v) => v.toFixed(2)} />
              <Slider label="Distance B–C" value={d2} min={0.3} max={1.5} step={0.05} onChange={setD2} show={(v) => v.toFixed(2)} />
            </div>
            <svg viewBox="-20 -40 440 90" style={{ width: '100%', maxWidth: 520, marginTop: 6 }} role="img" aria-label="Positions of A, B and C with ranges">
              {[0, d1, d1 + d2].map((x, i) => <g key={i}><ellipse cx={20 + x * 120} cy={10} rx={120} ry={30} fill="#2f86ce" fillOpacity=".06" stroke="#2f86ce" strokeDasharray="5 4" /><circle cx={20 + x * 120} cy={10} r={9} fill={['#a9c5e8', '#c3e1b2', '#a9c5e8'][i]} stroke="#211e1b" strokeWidth="1.5" /><text x={20 + x * 120} y={14} textAnchor="middle" fontSize="10" fontWeight={800}>{'ABC'[i]}</text></g>)}
            </svg>
            <Readouts items={[['A hears B', ab ? 'yes' : 'no'], ['B hears C', bc ? 'yes' : 'no'], ['A hears C', ac ? 'yes' : 'no']]} />
            <div className={'fb ' + (hidden ? 'no' : 'ok')}>{hidden ? <><strong>Hidden terminals.</strong> A and C both reach B but not each other: carrier sense fails and their frames collide at B.</> : !ab || !bc ? <>B cannot reach both stations, so there is no common receiver for a hidden-terminal collision.</> : <>A and C hear each other, so carrier sense works: no hidden terminal.</>}</div>
          </Play>
        </Section>
        <Section kind="check" n="3" title="Exam practice">
          <MCQ id="mw-1" tag="Exam question" q="Why can a wireless sender not use collision detection like Ethernet?" opts={['Radio is too slow', 'Its own strong signal masks others, and the collision happens at the receiver', 'Wireless has no collisions', 'It has no MAC address']} answer={1} why="Received power falls with distance², so the sender cannot hear a weak colliding signal over its own; and what matters is the receiver." />
          <MCQ id="mw-2" tag="Exam question" q="B is sending to A. C wants to send to D, which is out of B’s range, but C defers because it hears B. This is the…" opts={['Hidden terminal problem', 'Exposed terminal problem', 'Near/far effect', 'Capture effect']} answer={1} why="C is exposed to B and waits unnecessarily." />
          <MCQ id="mw-3" tag="Exam question" q="Which access method suffers most from the near/far effect?" opts={['FDMA', 'TDMA', 'CDMA', 'Polling']} answer={2} why="In CDMA all senders transmit at once on the same band; a strong nearby sender can swamp a far one, so precise power control is essential." />
        </Section>
        <Takeaways items={['CSMA/CD fails: collisions occur at the receiver and the sender cannot hear them over its own signal.', 'Hidden terminal: A and C cannot hear each other; both send to B → collision at B.', 'Exposed terminal: C hears B and defers although its transmission to D would not harm A.', 'Near/far: a near sender drowns a far one at the receiver → CDMA needs power control.']} />
      </>
    )
  },
}

/* =========================================================================
   Aloha, slotted Aloha, CSMA
   ========================================================================= */
const S_pure = (G: number) => G * Math.exp(-2 * G)
const S_slot = (G: number) => G * Math.exp(-G)
const aloha: LessonDef = {
  id: 'aloha-csma', module: MAC, title: 'Random access: fixed TDM, Aloha, slotted Aloha and CSMA', minutes: 15, level: 'Exam',
  lede: 'From rigid time slots to “just send it”. Aloha is simple but wastes most of the channel; slots double its efficiency; listening first does better still.',
  chips: [{ label: 'Scheme', icon: 'grid' }, { label: 'Vulnerable time', icon: 'clock' }, { label: 'Max throughput', icon: 'bars' }],
  legend: [{ color: '#a9c5e8', label: 'successful frame' }, { color: '#f2b8c5', label: 'collided frame' }],
  learn: ['Describe fixed TDM and why it wastes capacity for bursty data', 'Explain pure Aloha and its vulnerable period of 2T', 'Use S = G e^{-2G} and S = G e^{-G}', 'Explain CSMA and its persistence variants'],
  formulas: [{ label: 'Pure Aloha', tex: 'S = G\\,e^{-2G},\\ S_{\\max} = \\tfrac{1}{2e} \\approx 18.4\\%\\ (G = 0.5)' }, { label: 'Slotted Aloha', tex: 'S = G\\,e^{-G},\\ S_{\\max} = \\tfrac{1}{e} \\approx 36.8\\%\\ (G = 1)' }],
  terms: [['G (offered load)', 'Average number of frame transmissions attempted per frame time, including retransmissions.'], ['S (throughput)', 'Average number of successful frames per frame time (0 to 1).'], ['Vulnerable period', 'Time window in which another transmission would collide with yours.'], ['Persistence', 'What a CSMA station does when it finds the medium busy.']],
  steps: [
    { title: 'Fixed TDM', tag: 'technique', vals: ['Fixed TDM', '—', '1 if traffic fits'],
      body: <><p>Each station gets a <strong>fixed slot</strong> in a repeating frame. Guaranteed bandwidth and fixed delay: perfect for constant traffic like voice (GSM, DECT).</p><p>For <strong>bursty</strong> data most slots go unused while other stations wait.</p></>, changed: ['Rigid slots'] },
    { title: 'Classical Aloha', tag: 'technique', vals: ['Pure Aloha', '—', '—'],
      body: <><p>University of Hawaii, 1970s: <strong>send whenever you have data</strong>. No coordination at all. If two frames overlap, both are destroyed and retransmitted later at random.</p></>, changed: ['Transmit any time'] },
    { title: 'Vulnerable period 2T', tag: 'formula', vals: ['Pure Aloha', '2T', '18.4 %'],
      body: <><p>Your frame (length T) collides with any frame starting up to T before or T after it: the vulnerable period is <strong>2T</strong>.</p><p>With Poisson traffic, <strong>S = G e<sup>−2G</sup></strong>, maximum <Hl>1/(2e) ≈ 18.4 %</Hl> at G = 0.5.</p></>, changed: ['Overlaps from both sides'] },
    { title: 'Slotted Aloha', tag: 'formula', vals: ['Slotted', 'T', '36.8 %'],
      body: <><p>Time is divided into slots; frames may only <strong>start at a slot boundary</strong>. Now only frames in the same slot collide: vulnerable period <strong>T</strong>.</p><p><strong>S = G e<sup>−G</sup></strong>, maximum <Hl>1/e ≈ 36.8 %</Hl> at G = 1. Needs synchronisation.</p></>, changed: ['Double the efficiency'] },
    { title: 'CSMA: listen first', tag: 'technique', vals: ['CSMA', 'propagation delay', 'higher'],
      body: <><p><strong>Carrier sense</strong>: listen before sending. Collisions only happen within the propagation delay. Variants: <strong>non-persistent</strong> (busy → wait a random time), <strong>1-persistent</strong> (send as soon as idle), <strong>p-persistent</strong> (send with probability p when idle).</p><p>802.11 uses <strong>CSMA/CA</strong> with random backoff. But hidden terminals still defeat carrier sense.</p></>, changed: ['Listen before talk'] },
  ],
  scene: ({ step, t }) => {
    const cur = (t * 3) % 22
    if (step === 0) return <Lanes lanes={['A', 'B', 'C'].map((s, i) => ({ label: s, bars: [0, 1, 2, 3].filter((k) => (k + i) % 2 === 0 || i === 0).map((k) => ({ t0: k * 5 + i * 1.6, t1: k * 5 + i * 1.6 + 1.4, color: '#a9c5e8', label: s })) }))} tMax={20} cursor={cur} y0={-70} laneH={55} />
    if (step === 1 || step === 2) {
      const lanes = [
        { label: 'A', bars: [{ t0: 1, t1: 4, color: '#a9c5e8', label: 'ok' }, { t0: 10, t1: 13, color: '#f2b8c5', label: '✗' }] },
        { label: 'B', bars: [{ t0: 11.5, t1: 14.5, color: '#f2b8c5', label: '✗' }] },
        { label: 'C', bars: [{ t0: 5.5, t1: 8.5, color: '#a9c5e8', label: 'ok' }, { t0: 16, t1: 19, color: '#a9c5e8', label: 'ok' }] },
      ]
      return (
        <g>
          <Lanes lanes={lanes} tMax={20} cursor={step === 2 ? 20 : cur} y0={-70} laneH={55} />
          {step === 2 && <g><rect x={-200 + (8.5 / 20) * 470} y={-110} width={(6 / 20) * 470} height={160} fill="#d9577a" fillOpacity=".1" stroke="#d9577a" strokeDasharray="4 3" /><Pill x={-200 + (11.5 / 20) * 470} y={-125} text="vulnerable: 2T" size={10} tone="bad" /><Pill x={0} y={130} text="S = G·e^(−2G) → max 18.4 %" size={11} tone="warn" /></g>}
        </g>
      )
    }
    if (step === 3) {
      const lanes = [
        { label: 'A', bars: [{ t0: 0, t1: 3, color: '#a9c5e8', label: 'ok' }, { t0: 9, t1: 12, color: '#f2b8c5', label: '✗' }] },
        { label: 'B', bars: [{ t0: 9, t1: 12, color: '#f2b8c5', label: '✗' }] },
        { label: 'C', bars: [{ t0: 3, t1: 6, color: '#a9c5e8', label: 'ok' }, { t0: 15, t1: 18, color: '#a9c5e8', label: 'ok' }] },
      ]
      return (
        <g>
          {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${-200 + (i * 3 / 20) * 470},-100 L${-200 + (i * 3 / 20) * 470},80`} stroke="#d0683a" strokeDasharray="2 4" opacity=".6" />)}
          <Lanes lanes={lanes} tMax={20} cursor={cur} y0={-70} laneH={55} />
          <Pill x={0} y={130} text="S = G·e^(−G) → max 36.8 %" size={11} tone="good" />
        </g>
      )
    }
    return (
      <g>
        <Node x={-170} y={20} icon="laptop" label="A" a={22} h={10} on t={t} />
        <Node x={0} y={20} icon="laptop" label="B (listening)" a={22} h={10} />
        <Node x={170} y={20} icon="laptop" label="C" a={22} h={10} />
        <Rings x={-170} y={20} t={t} maxR={120} />
        <Ico name="eye" x={0} y={-35} size={28} />
        <Pill x={0} y={-75} text="busy → defer" size={10.5} tone="warn" />
        <Pill x={0} y={110} text="non-persistent · 1-persistent · p-persistent" size={10} tone="info" />
      </g>
    )
  },
  Notes: N.alohaNotes,
  Extras: () => {
    const [G, setG] = useState(0.5)
    const W = 420, H = 150
    const path = (f: (g: number) => number) => Array.from({ length: 121 }).map((_, i) => { const g = (i / 120) * 3; return `${i ? 'L' : 'M'}${(g / 3) * W},${H - (f(g) / 0.4) * H}` }).join(' ')
    return (
      <>
        <Section kind="play" n="2" title="Throughput explorer">
          <Play title="Offered load G vs throughput S">
            <Slider label="Offered load G (frames per frame time)" value={G} min={0} max={3} step={0.05} onChange={setG} show={(v) => v.toFixed(2)} />
            <svg viewBox={`-40 -10 ${W + 60} ${H + 40}`} style={{ width: '100%', maxWidth: 520, marginTop: 8 }} role="img" aria-label="Aloha throughput curves">
              <path d={`M0,${H} L${W},${H} M0,0 L0,${H}`} stroke="var(--ink)" strokeWidth="1.3" />
              <path d={path(S_pure)} fill="none" stroke="#d0683a" strokeWidth="2.4" />
              <path d={path(S_slot)} fill="none" stroke="#2f86ce" strokeWidth="2.4" />
              <line x1={(G / 3) * W} x2={(G / 3) * W} y1={0} y2={H} stroke="var(--muted)" strokeDasharray="3 3" />
              <circle cx={(G / 3) * W} cy={H - (S_pure(G) / 0.4) * H} r={4.5} fill="#d0683a" stroke="#211e1b" />
              <circle cx={(G / 3) * W} cy={H - (S_slot(G) / 0.4) * H} r={4.5} fill="#2f86ce" stroke="#211e1b" />
              <text x={W} y={H + 18} textAnchor="end" fontSize="11" fontWeight={800} fill="var(--ink)">G →</text>
              <text x={-6} y={6} textAnchor="end" fontSize="10" fill="var(--ink)">0.4</text>
              <text x={W * 0.17} y={H - (0.37 / 0.4) * H - 8} fontSize="10.5" fontWeight={800} fill="#1f63a0">slotted</text>
              <text x={W * 0.1} y={H - (0.18 / 0.4) * H + 18} fontSize="10.5" fontWeight={800} fill="#b8602f">pure</text>
            </svg>
            <Readouts items={[['Pure Aloha S', `${fmt(S_pure(G) * 100, 1)} %`], ['Slotted Aloha S', `${fmt(S_slot(G) * 100, 1)} %`]]} />
          </Play>
        </Section>
        <Section kind="check" n="3" title="Exercises">
          <Num id="al-1" q="Slotted Aloha at offered load G = 0.5. Throughput S (as a fraction, 3 decimals)?" answer={0.303} abs={0.002} solution={<><T m="S = 0.5\,e^{-0.5} = 0.5\times0.6065 = 0.303" /></>} />
          <Num id="al-2" q="Pure Aloha at G = 0.5. Throughput S?" answer={0.184} abs={0.002} solution={<><T m="S = 0.5\,e^{-1} = 0.184" /> (this is the maximum of pure Aloha).</>} />
          <Num id="al-3" q="A 10 Mbit/s channel uses slotted Aloha at its best load. How many Mbit/s of useful data can it carry at most?" answer={3.68} abs={0.02} unit="Mbit/s" solution={<>S<sub>max</sub> = 1/e ≈ 0.368, so 10 × 0.368 ≈ <strong>3.68 Mbit/s</strong>.</>} />
          <MCQ id="al-4" q="Why is slotted Aloha twice as efficient as pure Aloha?" opts={['It uses more power', 'Its vulnerable period is T instead of 2T', 'It has no collisions', 'It uses carrier sense']} answer={1} why="Frames can only start at slot boundaries, so only frames in the same slot collide." />
        </Section>
        <Section kind="formula" n="4" title="Comparison">
          <Table head={['Scheme', 'Rule', 'Vulnerable period', 'Max throughput', 'Note']} rows={[
            ['Fixed TDM', 'Own slot in every frame', 'none', '100 % if traffic fills slots', 'Wasteful for bursty data'],
            ['Pure Aloha', 'Send any time', '2T', '18.4 % (G = 0.5)', 'No coordination'],
            ['Slotted Aloha', 'Send at slot start', 'T', '36.8 % (G = 1)', 'Needs sync; used for random access in GSM, HiperLAN2'],
            ['CSMA', 'Listen first', 'Propagation delay', 'Higher (depends on delay)', 'Hidden terminals still collide'],
          ]} />
        </Section>
        <Takeaways items={['Fixed TDM: guaranteed, but wastes slots for bursty traffic.', 'Pure Aloha: S = G e^{−2G}, max 18.4 % at G = 0.5 (vulnerable 2T).', 'Slotted Aloha: S = G e^{−G}, max 36.8 % at G = 1 (vulnerable T).', 'CSMA: listen first; non-, 1-, p-persistent; 802.11 uses CSMA/CA.']} />
      </>
    )
  },
}

/* =========================================================================
   Reservation, MACA, polling, ISMA
   ========================================================================= */
const reservation: LessonDef = {
  id: 'reservation-mac', module: MAC, title: 'Reservations, MACA (RTS/CTS), polling and ISMA', minutes: 14, level: 'Exam',
  lede: 'Random access wastes capacity under load. Reserving slots first, asking permission with RTS/CTS, or letting a master poll everyone each fixes part of the problem.',
  chips: [{ label: 'Scheme', icon: 'grid' }, { label: 'Reservation', icon: 'lock' }, { label: 'Used in', icon: 'wifi' }],
  legend: [{ color: '#fcdb9c', label: 'reservation / contention' }, { color: '#a9c5e8', label: 'collision-free data' }],
  learn: ['Explain DAMA (explicit reservation)', 'Explain PRMA (implicit reservation) and reservation TDMA', 'Show how MACA’s RTS/CTS solves hidden and exposed terminals', 'Describe polling and ISMA'],
  terms: [['DAMA', 'Demand assigned multiple access: contend briefly to reserve, then transmit collision-free.'], ['PRMA', 'Packet reservation multiple access: winning a slot reserves it in following frames.'], ['RTS / CTS', 'Request to send / clear to send: short control frames that reserve the medium around sender and receiver.'], ['Busy tone', 'ISMA signal on the downlink telling stations the uplink is in use.']],
  steps: [
    { title: 'DAMA: reserve, then send', tag: 'technique', vals: ['DAMA', 'explicit', 'satellite'],
      body: <><p><strong>Demand assigned multiple access</strong>: a <strong>reservation period</strong> (stations contend, e.g. with slotted Aloha, to reserve future slots) followed by a <strong>transmission period</strong> that is collision-free.</p><p>Higher delay, but up to about 80 % efficiency. Typical for satellite links.</p></>, changed: ['Two phases'] },
    { title: 'PRMA: implicit reservation', tag: 'technique', vals: ['PRMA', 'implicit', 'voice over packets'],
      body: <><p>A frame has N slots; the base station broadcasts which are free. A station that <strong>wins a free slot</strong> (slotted Aloha) <strong>keeps it in the following frames</strong> until it stops. Only idle slots are contended.</p></>, changed: ['Win once, keep it'] },
    { title: 'Reservation TDMA', tag: 'technique', vals: ['R-TDMA', 'mini-slots', 'isochronous + bursty'],
      body: <><p>Each frame: <strong>N mini-slots</strong> then <strong>N·k data slots</strong>. Every station owns one mini-slot and uses it to reserve up to k data slots: guaranteed bandwidth and delay. Unused data slots can be taken by others (round robin or Aloha).</p></>, changed: ['Own mini-slot per station'] },
    { title: 'MACA: RTS / CTS', tag: 'solution', vals: ['MACA', 'signalling', '802.11 RTS/CTS'],
      body: <><p>Before data, the sender A sends a short <strong>RTS</strong> (sender, receiver, length). The receiver B answers <strong>CTS</strong>. Everyone who hears the CTS stays quiet for that length.</p><p><strong>Hidden</strong>: C hears B’s CTS, so it does not send. <strong>Exposed</strong>: C hears B’s RTS but not A’s CTS, so it may send. Collisions can only hit the short RTS.</p></>, changed: ['Ask before sending'] },
    { title: 'Polling', tag: 'technique', vals: ['Polling', 'master decides', 'Bluetooth, 802.11 PCF'],
      body: <><p>A <strong>master</strong> station polls the others in turn (round robin, at random, or by reservation lists). No collisions, guaranteed access, but overhead when stations have nothing to send, and the master is a single point of failure.</p></>, changed: ['The master asks'] },
    { title: 'ISMA', tag: 'technique', vals: ['ISMA / DSMA', 'busy tone', 'CDPD'],
      body: <><p><strong>Inhibit sense multiple access</strong>: the base station signals a busy medium with a <strong>busy tone</strong> on the downlink. When it stops, stations may access the uplink (uncoordinated, so collisions can still happen). Used by CDPD in AMPS.</p></>, changed: ['The base station says “busy”'] },
  ],
  scene: ({ step, t }) => {
    if (step === 0) return (
      <g>
        <Fields x={-260} y={-20} fields={[{ label: 'Aloha', w: 60, color: '#fcdb9c' }, { label: 'reserved', w: 110, color: '#a9c5e8' }, { label: 'Aloha', w: 60, color: '#fcdb9c' }, { label: 'reserved', w: 110, color: '#a9c5e8' }, { label: 'Aloha', w: 60, color: '#fcdb9c' }, { label: 'reserved', w: 100, color: '#a9c5e8' }]} title="time →" />
        <Pill x={0} y={80} text="contend to reserve → collision-free transmission" size={10.5} tone="info" />
        <g transform={`translate(0 ${Math.sin(t) * 3})`}><Ico name="sat" x={0} y={-100} size={36} /></g>
      </g>
    )
    if (step === 1) {
      const frames = ['ACDABA-F', 'ACDABA-F', 'AC-ABAF-', 'A---BAFD', 'ACEEBAFD']
      return (
        <g>
          {frames.map((f, r) => (
            <g key={r} transform={`translate(-180 ${-110 + r * 44})`}>
              <text x={-10} y={20} textAnchor="end" fontSize="10.5" fontWeight={800}>frame {r + 1}</text>
              {f.split('').map((c, i) => <g key={i}><rect x={i * 44} y={0} width={42} height={30} rx={4} fill={c === '-' ? '#f7f0e7' : r > 0 && frames[r - 1][i] === c ? '#a9c5e8' : '#fcdb9c'} stroke="#211e1b" strokeWidth="1.2" /><text x={i * 44 + 21} y={20} textAnchor="middle" fontSize="12" fontWeight={800}>{c === '-' ? '' : c}</text></g>)}
            </g>
          ))}
          <Pill x={0} y={128} text="blue = slot kept from last frame · yellow = newly won" size={10} tone="info" />
        </g>
      )
    }
    if (step === 2) return (
      <g>
        <Fields x={-270} y={-20} fields={[...Array.from({ length: 6 }).map((_, i) => ({ label: `m${i + 1}`, w: 26, color: '#fcdb9c' })), ...Array.from({ length: 12 }).map((_, i) => ({ label: `d${i + 1}`, w: 30, color: i % 2 ? '#a9c5e8' : '#c3e1b2' }))]} title="N = 6 mini-slots, then N·k = 12 data slots (k = 2)" />
        <Pill x={0} y={60} text="each station: own mini-slot → up to k data slots" size={10.5} tone="info" />
        <Pill x={0} y={100} text="free data slots: round robin or Aloha" size={10} tone="good" />
      </g>
    )
    if (step === 3) {
      const ph = Math.floor((t * 0.6) % 3)
      return (
        <g>
          <Range x={-160} y={40} r={180} color="#2f86ce" opacity={0.5} fill={0.02} />
          <Range x={0} y={40} r={180} color="#2f8a43" opacity={0.6} fill={0.03} />
          <Range x={160} y={40} r={180} color="#2f86ce" opacity={0.5} fill={0.02} />
          <Node x={-160} y={40} icon="laptop" label="A" a={20} h={10} on={ph !== 1} t={t} />
          <Node x={0} y={40} icon="laptop" tone="green" label="B" a={20} h={10} on={ph === 1} t={t} />
          <Node x={160} y={40} icon="laptop" label="C" a={20} h={10} />
          {ph === 0 && <><Link pts={[[-140, 30], [-22, 30]]} kind="flow" arrow="end" color="o" /><Pill x={-80} y={0} text="RTS" size={11} tone="warn" /></>}
          {ph === 1 && <><Link pts={[[-22, 30], [-140, 30]]} kind="flow" arrow="end" color="g" /><Link pts={[[22, 30], [140, 30]]} kind="flow" arrow="end" color="g" /><Pill x={0} y={-10} text="CTS (heard by A and C)" size={10.5} tone="good" /><Pill x={160} y={-30} text="C stays quiet" size={10} tone="bad" /></>}
          {ph === 2 && <><Link pts={[[-140, 30], [-22, 30]]} kind="flow" arrow="end" color="o" /><Pill x={-80} y={0} text="DATA" size={11} tone="info" /></>}
        </g>
      )
    }
    if (step === 4) {
      const k = Math.floor(t * 0.8) % 4
      return (
        <g>
          <Node x={0} y={-40} icon="tower" tone="green" label="master" a={28} h={16} on t={t} />
          {[0, 1, 2, 3].map((i) => {
            const x = -210 + i * 140
            return <g key={i}><Node x={x} y={90} icon="phone" tone={k === i ? 'yellow' : 'slab'} label={`slave ${i + 1}`} a={18} h={10} /><Link pts={[[0, -10], [x, 70]]} kind={k === i ? 'flow' : 'off'} arrow="end" color={k === i ? 'o' : 'ink'} /></g>
          })}
          <Pill x={0} y={-110} text="poll → answer, one at a time" size={10.5} tone="info" />
        </g>
      )
    }
    const busy = Math.floor(t * 0.5) % 2 === 0
    return (
      <g>
        <Tower x={0} y={30} t={t} label="base station" />
        <Pill x={0} y={-110} text={busy ? 'busy tone ON: uplink in use' : 'busy tone OFF: may access'} size={11} tone={busy ? 'bad' : 'good'} />
        {[-180, 180].map((x) => <Phone key={x} x={x} y={80} scale={1} glow={!busy} />)}
      </g>
    )
  },
  Notes: N.reservationNotes,
  Extras: () => (
    <>
      <Section kind="formula" n="2" title="Which scheme does what">
        <Table head={['Scheme', 'Idea', 'Strength', 'Weakness', 'Example']} rows={[
          ['DAMA', 'Contend to reserve, then send collision-free', 'Up to ~80 % efficiency', 'Higher delay', 'Satellite systems'],
          ['PRMA', 'Winning a slot reserves it in later frames (implicit)', 'Guaranteed rate once reserved', 'Contention for idle slots', 'Packet voice'],
          ['Reservation TDMA', 'Own mini-slot reserves up to k data slots', 'Guaranteed bandwidth and fixed delay', 'Less flexible', 'Mixed isochronous + bursty'],
          ['MACA', 'RTS/CTS handshake before data', 'Solves hidden and exposed terminals', 'Overhead; assumes symmetric links', '802.11 RTS/CTS'],
          ['Polling', 'Master asks each station in turn', 'No collisions, guaranteed access', 'Overhead, single master', 'Bluetooth, 802.11 PCF'],
          ['ISMA (DSMA)', 'Busy tone on the downlink', 'Simple', 'Collisions after the tone stops', 'CDPD in AMPS'],
        ]} />
        <Callout kind="exam">“How does MACA solve the hidden and exposed terminal problems?” Draw A–B–C. Hidden: C hears B’s CTS and stays quiet. Exposed: C hears B’s RTS but not the CTS from A, so it knows it may send.</Callout>
      </Section>
      <Section kind="check" n="3" title="Check yourself">
        <MCQ id="rs-1" q="In PRMA, how does a station reserve a slot?" opts={['By sending an RTS', 'Implicitly: successfully using a free slot keeps it in the next frames', 'By its own mini-slot', 'The base station polls it']} answer={1} why="PRMA is an implicit reservation scheme." />
        <MCQ id="rs-2" q="With MACA, station C hears the CTS from B. What does C do?" opts={['Sends immediately', 'Defers for the duration announced in the CTS', 'Sends its own CTS', 'Changes channel']} answer={1} why="The CTS announces the length of A’s transmission; everyone near B keeps quiet." />
        <MCQ id="rs-3" q="Which scheme uses a downlink busy tone to signal that the uplink is occupied?" opts={['DAMA', 'ISMA', 'Reservation TDMA', 'Polling']} answer={1} why="Inhibit sense multiple access (also called DSMA), used by CDPD." />
      </Section>
      <Takeaways items={['DAMA: explicit reservation period, then collision-free transmission.', 'PRMA: implicit reservation, keep a slot once won. Reservation TDMA: own mini-slot reserves up to k data slots.', 'MACA: RTS/CTS; CTS silences hidden terminals, exposed terminals may send.', 'Polling: master asks in turn. ISMA: busy tone on the downlink.']} />
    </>
  ),
}

/* =========================================================================
   CDMA
   ========================================================================= */
const bip = (s: string) => s.split('').map((c) => (c === '1' ? 1 : -1))
const dot = (a: number[], b: number[]) => a.reduce((s, v, i) => s + v * b[i], 0)
const vec = (v: number[]) => '(' + v.map((x) => (x > 0 ? '+' + x : '' + x)).join(', ') + ')'
const cdma: LessonDef = {
  id: 'cdma', module: MAC, title: 'CDMA: codes, orthogonality and the near/far problem', minutes: 16, level: 'Exam',
  lede: 'In CDMA everyone transmits at the same time on the same frequency. Each sender multiplies its bits by its own code; the receiver recovers one sender by correlating with that code. Here is Schiller’s worked example, step by step.',
  chips: [{ label: 'Sender', icon: 'phone' }, { label: 'Vector', icon: 'grid' }, { label: 'Result', icon: 'check' }],
  legend: [{ color: '#e8834d', label: 'sender A' }, { color: '#2f86ce', label: 'sender B' }],
  learn: ['Define orthogonal codes (inner product 0)', 'Spread a bit with a code and add two signals', 'Recover each bit with the inner product', 'Explain why the near/far effect breaks CDMA without power control', 'Compare SDMA, FDMA, TDMA and CDMA'],
  formulas: [{ label: 'Orthogonality', tex: 'A_k\\cdot B_k = \\sum_i a_i b_i = 0,\\quad A_k\\cdot A_k = n' }, { label: 'Decoding', tex: '\\text{bit}_A = \\operatorname{sign}\\big((A_s + B_s)\\cdot A_k\\big)' }],
  terms: [['Code (key)', 'A sequence of chips (±1) assigned to one sender; e.g. Ak = 010011 → (−1,+1,−1,−1,+1,+1).'], ['Inner product', 'Multiply element by element and add: the receiver’s correlation.'], ['Walsh codes', 'Families of perfectly orthogonal codes used in IS-95 and UMTS downlinks.']],
  steps: [
    { title: 'The idea', tag: 'idea', vals: ['A and B', 'codes', '—'],
      body: <><p>Every sender has a <strong>unique code</strong>. All send <strong>at the same time on the same frequency</strong>. The receiver “tunes in” to one sender by its code, like hearing one language in a room of many languages.</p><p>Bits are written bipolar: 0 → −1, 1 → +1.</p></>, changed: ['Same time, same band'] },
    { title: 'Orthogonal codes', tag: 'formula', vals: ['codes', 'Ak · Bk = 0', '—'],
      body: <><p>Schiller’s keys: <strong>Ak = 010011</strong> → (−1,+1,−1,−1,+1,+1) and <strong>Bk = 110101</strong> → (+1,+1,−1,+1,−1,+1).</p><p>Inner product: Ak·Bk = (−1)(+1) + (+1)(+1) + (−1)(−1) + (−1)(+1) + (+1)(−1) + (+1)(+1) = −1 + 1 + 1 − 1 − 1 + 1 = <Hl>0</Hl>, so the codes are <strong>orthogonal</strong>. A code with itself gives 6 (its length).</p></>, changed: ['Zero cross-correlation'] },
    { title: 'Spreading', tag: 'technique', vals: ['A sends 1, B sends 0', 'As = +Ak, Bs = −Bk', '—'],
      body: <><p>A sends bit <strong>1</strong> (+1): <strong>As = +1·Ak</strong> = (−1,+1,−1,−1,+1,+1).</p><p>B sends bit <strong>0</strong> (−1): <strong>Bs = −1·Bk</strong> = (−1,−1,+1,−1,+1,−1).</p></>, changed: ['Each bit becomes 6 chips'] },
    { title: 'On the air: the sum', tag: 'technique', vals: ['air', 'C = As + Bs', '(−2, 0, 0, −2, +2, 0)'],
      body: <><p>The signals add in the air: <strong>C = As + Bs = (−2, 0, 0, −2, +2, 0)</strong>. Neither sender’s bit is visible directly.</p></>, changed: ['Signals superimpose'] },
    { title: 'Decoding', tag: 'solution', vals: ['receiver', 'C·Ak, C·Bk', '+6 → 1, −6 → 0'],
      body: <><p>Receiver for A: <strong>C·Ak</strong> = 2 + 0 + 0 + 2 + 2 + 0 = <strong>+6</strong> → positive → bit <strong>1</strong>. ✓</p><p>Receiver for B: <strong>C·Bk</strong> = −2 + 0 + 0 − 2 − 2 + 0 = <strong>−6</strong> → bit <strong>0</strong>. ✓</p><p>Because the codes are orthogonal, the other sender contributes exactly 0.</p></>, changed: ['Correlation separates users'] },
    { title: 'Near/far and power control', tag: 'problem', vals: ['B 5× stronger', 'imperfect codes', 'A decoded wrongly'],
      body: <><p>Real codes are not perfectly orthogonal (asynchronous senders, noise, multipath). If B is near and arrives <strong>5× stronger</strong>, its leftover correlation can outweigh A’s signal and A is decoded wrongly.</p><p>So CDMA needs <strong>precise power control</strong>: IS-95 and UMTS adjust handset power hundreds to 1,500 times a second.</p></>, changed: ['Power control is essential'] },
  ],
  scene: ({ step, t }) => {
    const Ak = bip('010011'), Bk = bip('110101')
    const As = Ak, Bs = Bk.map((x) => -x), C = As.map((v, i) => v + Bs[i])
    const rows: [string, number[], string, boolean][] = [['Ak', Ak, '#e8834d', step >= 1], ['Bk', Bk, '#2f86ce', step >= 1], ['As = +Ak', As, '#e8834d', step >= 2], ['Bs = −Bk', Bs, '#2f86ce', step >= 2], ['C = As + Bs', C, '#7c63d0', step >= 3]]
    if (step === 0) return (
      <g>
        <Node x={-200} y={30} icon="phone" tone="orange" label="A" a={24} h={12} on t={t} />
        <Node x={200} y={30} icon="phone" tone="blue" label="B" a={24} h={12} on t={t + 1} />
        <Tower x={0} y={40} t={t} label="receiver" />
        <Rings x={-200} y={30} t={t} maxR={160} color="#e8834d" /><Rings x={200} y={30} t={t + 0.5} maxR={160} />
        <Pill x={0} y={-110} text="same frequency, same time, different codes" size={11} tone="warn" />
      </g>
    )
    return (
      <g transform="translate(-150 -125)">
        {rows.map(([lab, v, col, on], r) => on && (
          <g key={lab} transform={`translate(0 ${r * 40})`}><g className="fade-in">
            <text x={-10} y={20} textAnchor="end" fontSize="11" fontWeight={800}>{lab}</text>
            {v.map((x, i) => <g key={i}><rect x={i * 46} y={2} width={42} height={28} rx={5} fill={col} fillOpacity={0.15 + Math.abs(x) * 0.25} stroke="#211e1b" strokeWidth="1.2" /><text x={i * 46 + 21} y={21} textAnchor="middle" fontSize="12" fontWeight={800}>{x > 0 ? '+' + x : x}</text></g>)}
          </g></g>
        ))}
        {step === 1 && <g transform="translate(0 92)"><text x={0} y={14} fontSize="12" fontWeight={800}>Ak · Bk = −1 + 1 + 1 − 1 − 1 + 1 = 0  →  orthogonal</text></g>}
        {step >= 4 && (
          <g transform="translate(0 210)"><g className="fade-in">
            <text x={0} y={0} fontSize="12" fontWeight={800}>C · Ak = {dot(C, Ak)} → bit 1 (A)</text>
            <text x={0} y={22} fontSize="12" fontWeight={800}>C · Bk = {dot(C, Bk)} → bit 0 (B)</text>
          </g></g>
        )}
        {step === 5 && <g transform="translate(300 60)"><Pill x={0} y={0} text="B 5× stronger + imperfect code" size={10} tone="bad" /><Pill x={0} y={36} text="→ power control" size={10.5} tone="warn" /></g>}
      </g>
    )
  },
  Notes: N.cdmaNotes,
  Extras: () => {
    const [a, setA] = useState(1)
    const [b, setB] = useState(0)
    const [orth, setOrth] = useState(true)
    const [pw, setPw] = useState(1)
    const Ak = bip('010011'), Bk = bip(orth ? '110101' : '010111')
    const As = Ak.map((x) => x * (a ? 1 : -1)), Bs = Bk.map((x) => x * (b ? 1 : -1) * pw)
    const C = As.map((v, i) => v + Bs[i])
    const ca = dot(C, Ak), cb = dot(C, Bk)
    const da = ca > 0 ? 1 : 0, db = cb > 0 ? 1 : 0
    return (
      <>
        <Section kind="play" n="2" title="CDMA encoder / decoder">
          <Play title="Change the bits, the code of B and B’s power">
            <div className="row">
              <span>A sends</span><Seg value={a} onChange={setA} options={[{ v: 0, label: '0' }, { v: 1, label: '1' }]} />
              <span>B sends</span><Seg value={b} onChange={setB} options={[{ v: 0, label: '0' }, { v: 1, label: '1' }]} />
              <span>B’s code</span><Seg value={orth ? 1 : 0} onChange={(v) => setOrth(v === 1)} options={[{ v: 1, label: '110101 (orthogonal)' }, { v: 0, label: '010111 (poor)' }]} />
              <span>B’s power</span><Seg value={pw} onChange={setPw} options={[{ v: 1, label: '×1' }, { v: 5, label: '×5 (near)' }]} />
            </div>
            <div style={{ fontFamily: 'var(--font)', fontSize: 13, marginTop: 10, lineHeight: 1.9 }}>
              <div>Ak = {vec(Ak)} · Bk = {vec(Bk)} · Ak·Bk = <b>{dot(Ak, Bk)}</b></div>
              <div>As = {vec(As)}</div>
              <div>Bs = {vec(Bs)}</div>
              <div>C = As + Bs = <b>{vec(C)}</b></div>
              <div>C·Ak = <b>{ca}</b> → A decoded as <b>{da}</b> {da === a ? '✓' : '✗ wrong!'}</div>
              <div>C·Bk = <b>{cb}</b> → B decoded as <b>{db}</b> {db === b ? '✓' : '✗ wrong!'}</div>
            </div>
            {(da !== a || db !== b) && <div className="fb no"><strong>Near/far failure.</strong> With a poorly chosen code, the strong sender’s leftover correlation outweighs the weak one. Choose orthogonal codes and equal received power.</div>}
          </Play>
        </Section>
        <Section kind="check" n="3" title="Exercises">
          <Num id="cd-1" q="Codes X = (+1, −1, +1, −1) and Y = (+1, +1, −1, −1). Compute X·Y." answer={0} abs={0} solution={<>1 − 1 − 1 + 1 = <strong>0</strong>: they are orthogonal.</>} />
          <Num id="cd-2" q="With X and Y above, sender X sends 1 and Y sends 1. The receiver gets C = X + Y. Compute C·X." answer={4} abs={0} solution={<>C = (2, 0, 0, −2); C·X = 2 + 0 + 0 + 2 = <strong>4</strong> → positive → bit 1.</>} />
          <MCQ id="cd-3" q="Why must CDMA systems control transmit power so precisely?" opts={['To save licence fees', 'Because of the near/far effect: a strong nearby sender would swamp distant ones', 'To keep the codes orthogonal', 'To avoid hidden terminals']} answer={1} why="All users share time and frequency; unequal received powers break the separation." />
        </Section>
        <Section kind="formula" n="4" title="SDMA vs TDMA vs FDMA vs CDMA (Schiller, Table 3.1)">
          <Table head={['', 'SDMA', 'TDMA', 'FDMA', 'CDMA']} rows={[
            ['Idea', 'Segment space into cells/sectors', 'Segment sending time into disjoint slots', 'Segment the band into disjoint sub-bands', 'Spread the spectrum using orthogonal codes'],
            ['Terminals', 'Only one terminal active in a cell/sector', 'All on the same frequency, one at a time', 'Each on its own frequency, uninterrupted', 'All active at the same place and time'],
            ['Separation', 'Cell structure, directed antennas', 'Synchronisation in time', 'Filtering in frequency', 'Code plus special receivers'],
            ['Advantages', 'Very simple, increases capacity per km²', 'Established, fully digital, flexible', 'Simple, established, robust', 'Flexible, less frequency planning, soft handover'],
            ['Disadvantages', 'Inflexible, antennas typically fixed', 'Guard space for multipath, sync is hard', 'Inflexible, frequencies are scarce', 'Complex receivers, needs power control'],
            ['Comment', 'Only combined with TDMA, FDMA or CDMA', 'Standard in fixed networks; with FDMA/SDMA in mobile', 'Typically combined with TDMA (GSM)', 'Used in 3G (UMTS, IS-95, cdma2000)'],
          ]} />
        </Section>
        <Takeaways items={['Codes are orthogonal when their inner product is 0.', 'Send: multiply ±1 bit by your code. Air: signals add. Receive: inner product with the code; sign gives the bit.', 'Schiller example: C = (−2,0,0,−2,+2,0); C·Ak = +6 → 1; C·Bk = −6 → 0.', 'Near/far + imperfect codes break CDMA → precise power control.']} />
      </>
    )
  },
}

/* =========================================================================
   3.8 Classifying wireless networks: coverage
   ========================================================================= */
const classes: { n: string; r: number; range: string; std: string; rate: string; ex: string; tone: Tone }[] = [
  { n: 'WBAN', r: 20, range: '≈ 2 m (on/around the body)', std: 'IEEE 802.15.6, BLE', rate: 'kbit/s – Mbit/s', ex: 'Medical sensors, fitness bands', tone: 'rose' },
  { n: 'WPAN', r: 45, range: '≈ 10 m (personal operating space)', std: 'IEEE 802.15: Bluetooth, ZigBee, UWB', rate: '20 kbit/s – 3 Mbit/s (UWB more)', ex: 'Headset, keyboard, smartwatch', tone: 'orange' },
  { n: 'WLAN', r: 80, range: '≈ 100 m (building, campus)', std: 'IEEE 802.11 (Wi-Fi), HiperLAN', rate: '2 Mbit/s – multi-Gbit/s', ex: 'Campus Wi-Fi, home router', tone: 'green' },
  { n: 'WMAN', r: 130, range: 'up to ≈ 50 km (city)', std: 'IEEE 802.16 (WiMAX), HiperMAN', rate: 'tens – hundreds of Mbit/s', ex: 'City-wide broadband, rooftop links', tone: 'teal' },
  { n: 'WWAN', r: 185, range: 'region / country', std: '3GPP: GSM, UMTS, LTE, 5G', rate: 'kbit/s – Gbit/s', ex: 'Mobile phone network', tone: 'blue' },
  { n: 'Satellite', r: 240, range: 'continent / global', std: 'Iridium, Inmarsat, VSAT, LEO broadband', rate: 'kbit/s – 100+ Mbit/s', ex: 'Ships, remote villages', tone: 'purple' },
]
const netClasses: LessonDef = {
  id: 'network-classes', module: 'Classifying wireless networks', title: 'Classifying wireless networks by coverage: WBAN to WWAN', minutes: 10, level: 'Core',
  lede: 'The most common classification is by coverage area. Six classes, each with its own standards, range and rates. Get the acronyms and their IEEE numbers right.',
  chips: [{ label: 'Class', icon: 'grid' }, { label: 'Range', icon: 'pin' }, { label: 'Standard', icon: 'book' }],
  legend: [{ color: '#2f86ce', label: 'coverage' }],
  learn: ['Name the six coverage classes in order', 'Give the range, standards and an example of each', 'Match IEEE 802.11, 802.15, 802.16 to their classes'],
  terms: [['POS', 'Personal operating space: about 10 m around a person (IEEE 802.15).'], ['WiMAX', 'IEEE 802.16 broadband wireless for metropolitan areas.'], ['3GPP', 'The partnership that standardises GSM, UMTS, LTE and 5G.']],
  steps: classes.map((c, i) => ({
    title: c.n, tag: (i === 0 ? 'idea' : 'technique') as 'idea' | 'technique', vals: [c.n, c.range, c.std],
    body: <><p><strong>{c.n}</strong>: {['wireless body area network', 'wireless personal area network', 'wireless local area network', 'wireless metropolitan area network', 'wireless wide area network', 'satellite network'][i]}.</p><p>Range {c.range}. Standards: {c.std}. Rates {c.rate}. Example: {c.ex}.</p></>, changed: [c.n + ' coverage'],
  })),
  scene: ({ step, t }) => (
    <g>
      {classes.map((c, i) => <Range key={c.n} x={0} y={60} r={c.r} color={i <= step ? '#2f86ce' : '#a69d91'} opacity={i === step ? 1 : i < step ? 0.6 : 0.2} fill={i === step ? 0.08 : 0} dashed={i !== step} />)}
      <Ico name="user" x={0} y={50} size={26} />
      {classes.map((c, i) => i <= step && <Pill key={c.n} x={(i % 2 ? 1 : -1) * c.r * 0.74} y={60 - c.r * 0.36 - 6} text={c.n} size={10} tone={i === step ? 'warn' : 'info'} />)}
      {step === 5 && <g transform={`translate(0 ${Math.sin(t) * 3})`}><Ico name="sat" x={210} y={-130} size={34} /></g>}
      {step === 4 && <Tower x={180} y={30} t={t} scale={0.6} />}
      <Pill x={0} y={-150} text={`${classes[step].n}: ${classes[step].range}`} size={10.5} tone="warn" />
    </g>
  ),
  Notes: N.netClassNotes,
  Extras: () => (
    <>
      <Section kind="formula" n="2" title="The coverage classes">
        <Table head={['Class', 'Range', 'Standards', 'Typical rate', 'Example']} rows={classes.map((c) => [c.n, c.range, c.std, c.rate, c.ex])} />
        <Callout kind="trap">IEEE numbers: <strong>802.11 = WLAN</strong>, <strong>802.15 = WPAN</strong> (802.15.1 Bluetooth, 802.15.4 ZigBee, 802.15.6 BAN), <strong>802.16 = WMAN</strong> (WiMAX). Cellular WWANs are standardised by <strong>3GPP</strong>, not IEEE.</Callout>
      </Section>
      <Section kind="check" n="3" title="Check yourself">
        <MCQ id="nc-1" q="Which class covers about 10 m around a person?" opts={['WBAN', 'WPAN', 'WLAN', 'WMAN']} answer={1} why="WPAN: the personal operating space of IEEE 802.15." />
        <MCQ id="nc-2" q="WiMAX (IEEE 802.16) is a…" opts={['WPAN', 'WLAN', 'WMAN', 'WBAN']} answer={2} why="Metropolitan-area broadband over kilometres." />
        <MCQ id="nc-3" q="Put them in order of increasing range." opts={['WLAN < WPAN < WMAN < WWAN', 'WBAN < WPAN < WLAN < WMAN < WWAN', 'WPAN < WBAN < WLAN < WWAN', 'WMAN < WLAN < WPAN < WWAN']} answer={1} why="Body, personal, local, metropolitan, wide area (then satellite)." />
      </Section>
      <Takeaways items={['Order: WBAN (~2 m) < WPAN (~10 m) < WLAN (~100 m) < WMAN (~50 km) < WWAN (country) < satellite (global).', 'IEEE 802.15 = WPAN, 802.11 = WLAN, 802.16 = WMAN; cellular WWAN = 3GPP.']} />
    </>
  ),
}

/* =========================================================================
   3.8 Classifying by architecture, mobility, topology
   ========================================================================= */
const netArch: LessonDef = {
  id: 'network-architectures', module: 'Classifying wireless networks', title: 'Classifying by infrastructure, mobility, topology and spectrum', minutes: 12, level: 'Core',
  lede: 'Coverage is only one axis. Networks are also classified by whether they need infrastructure, how much their nodes move, how they are connected and which spectrum they use.',
  chips: [{ label: 'Axis', icon: 'grid' }, { label: 'Classes', icon: 'check' }, { label: 'Example', icon: 'wifi' }],
  legend: [{ color: '#2f8a43', label: 'access point / base station' }, { color: '#2f86ce', label: 'radio link' }],
  learn: ['Contrast infrastructure and ad hoc networks with pros and cons', 'Describe MANETs, wireless mesh, WSNs and VANETs', 'Classify by mobility (fixed, nomadic, mobile) and topology', 'Classify any network along several axes'],
  terms: [['Ad hoc network', 'Wireless nodes communicate directly without any infrastructure; may forward for each other (multi-hop).'], ['MANET', 'Mobile ad hoc network: self-configuring, multi-hop, nodes move.'], ['Wireless mesh network', 'Mesh routers (mostly fixed) form a multi-hop backbone for clients.'], ['VANET', 'Vehicular ad hoc network: car-to-car and car-to-roadside links.']],
  steps: [
    { title: 'Infrastructure-based', tag: 'technique', vals: ['Infrastructure', 'AP / base station', 'Wi-Fi, cellular'],
      body: <><p>Nodes talk <strong>only to an access point or base station</strong>, which controls access and bridges to other networks. Clients stay simple; the AP can poll for QoS.</p><p>But nothing works without the infrastructure, and it must be planned and paid for.</p></>, changed: ['Star around the AP'] },
    { title: 'Ad hoc (infrastructure-less)', tag: 'technique', vals: ['Ad hoc', 'peer to peer', 'Bluetooth piconet, MANET'],
      body: <><p>Nodes talk <strong>directly</strong> to each other; there is no AP. Nodes may <strong>forward</strong> for others (multi-hop). No planning, fast set-up, robust if a node fails.</p><p>But every node is more complex (routing, MAC), and capacity and security are harder.</p></>, changed: ['Peers talk directly'] },
    { title: 'Kinds of ad hoc networks', tag: 'technique', vals: ['MANET, mesh, WSN, VANET', 'multi-hop', '—'],
      body: <><p><strong>MANET</strong>: mobile, self-configuring, multi-hop (disaster relief, military). <strong>Wireless mesh</strong>: mostly fixed mesh routers form a backbone for clients (community Wi-Fi). <strong>WSN</strong>: many tiny battery sensors report to a sink. <strong>VANET</strong>: vehicles exchange warnings.</p></>, changed: ['Four families'] },
    { title: 'By mobility', tag: 'technique', vals: ['Mobility', 'fixed · nomadic · mobile', '—'],
      body: <><p><strong>Fixed wireless</strong>: endpoints never move (rooftop link). <strong>Nomadic</strong>: used at different places, not while moving (laptop on hotel Wi-Fi). <strong>Mobile</strong>: used while moving, with handover (cellular).</p></>, changed: ['How much do nodes move?'] },
    { title: 'By topology', tag: 'technique', vals: ['Topology', 'P2P · P2MP · mesh', '—'],
      body: <><p><strong>Point-to-point</strong> (one link, e.g. microwave), <strong>point-to-multipoint / star</strong> (one AP or base station, many clients), <strong>mesh / multi-hop</strong> (nodes relay for each other).</p></>, changed: ['How are links arranged?'] },
    { title: 'By spectrum and use', tag: 'solution', vals: ['Spectrum, use', 'licensed · licence-free', '—'],
      body: <><p><strong>Licensed</strong> (cellular) vs <strong>licence-free</strong> (Wi-Fi, Bluetooth, ZigBee). Also by <strong>use</strong>: public operator networks, private enterprise/campus, home, industrial IoT; and by <strong>switching</strong>: circuit (GSM voice) vs packet (Wi-Fi, LTE).</p></>, changed: ['More axes'] },
  ],
  scene: ({ step, t }) => {
    if (step === 0) return (
      <g>
        <Node x={0} y={0} icon="router" tone="green" label="access point" a={28} h={16} on t={t} />
        {[[-180, 70], [-100, 120], [100, 120], [180, 70], [0, 140]].map(([x, y], i) => <g key={i}><Link pts={[[0, 20], [x, y - 10]]} kind="flow" arrow="none" /><Node x={x} y={y} icon="laptop" a={18} h={8} /></g>)}
        <Link pts={[[0, -20], [0, -100]]} arrow="none" width={3} /><Node x={0} y={-120} icon="globe" tone="purple" label="wired network" a={22} h={10} />
      </g>
    )
    if (step === 1) {
      const pts: [number, number][] = [[-200, 0], [-90, -60], [-60, 70], [60, -20], [170, 50], [190, -80]]
      const links: [number, number][] = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5], [4, 5]]
      return (
        <g>
          {links.map(([a, b], i) => <Link key={i} pts={[pts[a], pts[b]]} kind="flow" arrow="none" />)}
          {pts.map(([x, y], i) => <Node key={i} x={x} y={y - 10} icon={i % 2 ? 'phone' : 'laptop'} a={18} h={8} on={i === Math.floor(t) % 6} t={t} />)}
          <Pill x={0} y={-140} text="no access point · nodes relay (multi-hop)" size={10.5} tone="info" />
        </g>
      )
    }
    if (step === 2) return (
      <g>
        {[['MANET', 'walk', -195, -50], ['Wireless mesh', 'router', -65, -50], ['WSN', 'eye', 65, -50], ['VANET', 'car', 195, -50]].map(([n, ic, x, y]) => <Node key={n as string} x={x as number} y={y as number} icon={ic as string} tone="teal" label={n as string} a={28} h={14} on t={t} />)}
        <Pill x={0} y={90} text="all infrastructure-less or self-organising" size={10.5} tone="good" />
      </g>
    )
    if (step === 3) return (
      <g>
        {[['Fixed', 'home', -190, 'rooftop link'], ['Nomadic', 'laptop', 0, 'hotel Wi-Fi'], ['Mobile', 'car', 190, 'cellular call']].map(([n, ic, x, s], i) => (
          <g key={n as string}><Block x={x as number} y={-10} a={44} h={20 + i * 10} tone={(['slab', 'yellow', 'green'] as Tone[])[i]} icon={ic as string} label={n as string} /><Txt x={x as number} y={90} size={10} w={700}>{s as string}</Txt></g>
        ))}
        <Link pts={[[-250, 120], [250, 120]]} arrow="end" /><Txt x={0} y={140} size={10} w={800}>more movement →</Txt>
      </g>
    )
    if (step === 4) return (
      <g>
        <g transform="translate(-190 0)"><Node x={-40} y={0} icon="tower" a={16} /><Node x={40} y={0} icon="tower" a={16} /><Link pts={[[-24, -6], [24, -6]]} kind="flow" arrow="both" /><Txt x={0} y={60} size={10.5} w={800}>point-to-point</Txt></g>
        <g transform="translate(0 0)"><Node x={0} y={-30} icon="router" tone="green" a={16} />{[-50, 0, 50].map((x) => <g key={x}><Link pts={[[0, -20], [x, 30]]} arrow="none" /><Node x={x} y={40} icon="phone" a={12} h={6} /></g>)}<Txt x={0} y={90} size={10.5} w={800}>point-to-multipoint</Txt></g>
        <g transform="translate(190 0)">{[[-40, -20], [40, -20], [-40, 40], [40, 40]].map(([x, y], i, arr) => <g key={i}>{arr.slice(i + 1).map(([x2, y2], j) => <Link key={j} pts={[[x, y], [x2, y2]]} arrow="none" kind="dash" />)}<Node x={x} y={y - 6} icon="router" a={12} h={6} /></g>)}<Txt x={0} y={90} size={10.5} w={800}>mesh</Txt></g>
      </g>
    )
    return (
      <g>
        <Fields x={-240} y={-40} fields={[{ label: 'licensed: cellular, broadcast', w: 240, color: '#f9c697' }, { label: 'licence-free: Wi-Fi, BT, ZigBee', w: 240, color: '#c3e1b2' }]} />
        <Fields x={-240} y={40} fields={[{ label: 'circuit-switched', w: 160, color: '#e6dbf4' }, { label: 'packet-switched', w: 320, color: '#bcd3ef' }]} />
        <Pill x={0} y={120} text="public · enterprise · home · industrial" size={10.5} tone="info" />
      </g>
    )
  },
  Notes: N.netArchNotes,
  Extras: () => {
    const nets: { n: string; a: [string, string, string, string] }[] = [
      { n: 'Campus Wi-Fi with many access points', a: ['Infrastructure', 'Nomadic/mobile', 'Point-to-multipoint', 'Licence-free'] },
      { n: 'Soldiers’ radios forming a network in the field', a: ['Ad hoc (MANET)', 'Mobile', 'Mesh', 'Licensed (military)'] },
      { n: '4G mobile network', a: ['Infrastructure', 'Mobile', 'Point-to-multipoint', 'Licensed'] },
      { n: 'Soil-moisture sensors reporting to a sink', a: ['Ad hoc (WSN)', 'Fixed', 'Mesh / tree', 'Licence-free'] },
      { n: 'Microwave link between two buildings', a: ['Infrastructure (fixed)', 'Fixed', 'Point-to-point', 'Licensed'] },
    ]
    const [i, setI] = useState(0)
    const [show, setShow] = useState(false)
    const it = nets[i % nets.length]
    return (
      <>
        <Section kind="formula" n="2" title="Infrastructure vs ad hoc">
          <Tiles>
            <Card tone="g" title="Infrastructure-based"><ul><li>Nodes talk via an AP / base station</li><li>AP controls access, bridges to other networks</li><li>Simple clients; QoS by polling possible</li><li>Needs planning and money; single point of failure</li><li>Wi-Fi infrastructure mode, cellular</li></ul></Card>
            <Card tone="b" title="Ad hoc (infrastructure-less)"><ul><li>Nodes talk directly; may relay (multi-hop)</li><li>No planning, fast set-up, robust to node failure</li><li>Complex nodes: routing, MAC, security</li><li>Harder to guarantee capacity</li><li>Bluetooth piconets, MANET, WSN, VANET</li></ul></Card>
          </Tiles>
        </Section>
        <Section kind="play" n="3" title="Classify on four axes">
          <Play title={`Network ${(i % nets.length) + 1} of ${nets.length}`}>
            <p><strong>{it.n}</strong></p>
            <p style={{ color: 'var(--muted)' }}>Decide: infrastructure? mobility? topology? spectrum? Then reveal.</p>
            {show && <Table head={['Infrastructure', 'Mobility', 'Topology', 'Spectrum']} rows={[it.a]} />}
            <div className="row" style={{ marginTop: 8 }}><button className="btn-pop" onClick={() => setShow((s) => !s)}>{show ? 'Hide' : 'Reveal'}</button><button className="btn-pop btn-pop--alt" onClick={() => { setShow(false); setI((x) => x + 1) }}>Next →</button></div>
          </Play>
        </Section>
        <Section kind="check" n="4" title="Check yourself">
          <MCQ id="na-1" q="Which network type needs no access point and lets nodes relay for each other?" opts={['Infrastructure WLAN', 'Mobile ad hoc network (MANET)', 'Cellular network', 'Point-to-point link']} answer={1} why="A MANET is self-configuring and multi-hop with no infrastructure." />
          <MCQ id="na-2" q="A laptop used on hotel Wi-Fi in different cities, never while moving, is…" opts={['Fixed', 'Nomadic', 'Mobile', 'Ad hoc']} answer={1} why="Nomadic: different places, not while moving." />
        </Section>
        <Takeaways items={['Infrastructure (AP/base station) vs ad hoc (direct, multi-hop).', 'Ad hoc families: MANET, wireless mesh, WSN, VANET.', 'Mobility: fixed, nomadic, mobile. Topology: point-to-point, point-to-multipoint, mesh. Spectrum: licensed vs licence-free. Switching: circuit vs packet.']} />
      </>
    )
  },
}

export const CH3MAC = { macWhy, aloha, reservation, cdma }
export const CH3NET = [netClasses, netArch]
void Phone; void Tile; void Hl; void Rings
