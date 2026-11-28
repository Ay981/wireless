import { useMemo, useState } from 'react'
import { Block, Ico, Link, Packet, Phone, Pill, Rings, Tile, Tower, Txt, type LessonDef, type Pt } from '../ui/stage'
import { Callout, Gen, Hl, MCQ, Num, Play, Readouts, Section, Seg, Slider, Table, Takeaways, Tile as Card, Tiles, Worked } from '../ui/kit'
import { F, Tex } from '../ui/Tex'
import { Board } from './b-signals'
import { fmt } from '../lib/math'

const TAU = Math.PI * 2
const UCOL = ['#e8834d', '#2f86ce', '#4fae5a', '#7c63d0', '#d9577a', '#e3ae3c']

/* =========================================================================
   E1  Multiple access
   ========================================================================= */
type MA = 'sdma' | 'fdma' | 'tdma' | 'cdma' | 'ofdma'
const MA_NAME: Record<MA, string> = { sdma: 'SDMA', fdma: 'FDMA', tdma: 'TDMA', cdma: 'CDMA', ofdma: 'OFDMA' }
/** Which user owns grid cell (col = time slot, row = frequency band) */
function owner(kind: MA, col: number, row: number, nT: number, nF: number, t: number): number {
  if (kind === 'fdma') return row % 4
  if (kind === 'tdma') return col % 4
  if (kind === 'ofdma') return (Math.floor(col / 2) + row * 2 + Math.floor(t * 0.6)) % 4
  return -1
}
function AccessGrid({ kind, t, x = -130, y = -85, w = 260, h = 180, users = 4 }: { kind: MA; t: number; x?: number; y?: number; w?: number; h?: number; users?: number }) {
  const nT = 8, nF = 4
  const cw = w / nT, ch = h / nF
  const cur = Math.floor(t * 2) % nT
  return (
    <g>
      <rect x={x - 3} y={y - 3} width={w + 6} height={h + 6} rx="8" fill="var(--pill-bg)" stroke="#211e1b" strokeWidth="1.8" />
      {Array.from({ length: nF }).flatMap((_, r) => Array.from({ length: nT }).map((__, c) => {
        let o = owner(kind, c, r, nT, nF, t)
        let fill = o >= 0 ? UCOL[o % users] : 'var(--paper-2)'
        let op = 0.85
        if (kind === 'cdma') { fill = '#c6bbac'; op = 0.35 }
        if (kind === 'sdma') { fill = UCOL[0]; op = 0.8 }
        return <rect key={r + '-' + c} x={x + c * cw + 1} y={y + (nF - 1 - r) * ch + 1} width={cw - 2} height={ch - 2} rx="3" fill={fill} opacity={op} stroke="#211e1b" strokeWidth="1" />
      }))}
      {kind === 'cdma' && [0, 1, 2, 3].map((u) => (
        <path key={u} d={Array.from({ length: 80 }, (_, i) => `${i ? 'L' : 'M'}${x + (i / 79) * w},${y + h / 2 + Math.sin(i * (0.9 + u * 0.5) + t * 3 + u * 2) * (h / 2 - 8) * 0.9}`).join(' ')} fill="none" stroke={UCOL[u]} strokeWidth="2.2" opacity=".9" />
      ))}
      <path d={`M${x + cur * cw},${y} v${h}`} stroke="#211e1b" strokeWidth="2" strokeDasharray="4 3" opacity=".6" />
      <Txt x={x + w / 2} y={y + h + 20} size={10} w={800}>time →</Txt>
      <text transform={`translate(${x - 12} ${y + h / 2}) rotate(-90)`} textAnchor="middle" fontSize="10" fontWeight={800}>frequency →</text>
    </g>
  )
}
const access: LessonDef = {
  id: 'multiple-access', module: 'Sharing & cellular', title: 'Sharing the medium: SDMA, FDMA, TDMA, CDMA, OFDMA', minutes: 15, level: 'Exam',
  lede: 'Many users, one slice of air. Multiple-access methods decide how to divide it: by space, frequency, time, code, or sub-carriers. Each has a picture: a frequency × time grid.',
  chips: [{ label: 'Divides by', icon: 'grid' }, { label: 'Users', icon: 'user' }, { label: 'Used in', icon: 'tower' }],
  legend: [{ color: '#e8834d', label: 'user 1' }, { color: '#2f86ce', label: 'user 2' }, { color: '#4fae5a', label: 'user 3' }, { color: '#7c63d0', label: 'user 4' }],
  learn: ['Define multiple access', 'Say what each of SDMA, FDMA, TDMA, CDMA, OFDMA separates', 'Match each to 1G–5G systems'],
  terms: [['Multiple access', 'Letting many users share the same radio resource.'], ['Guard band / guard time', 'Gap that prevents neighbouring users interfering.'], ['Spreading code', 'Unique chip sequence that identifies a CDMA user.'], ['Sub-carrier', 'One of many narrow frequency slices in OFDM.']],
  steps: [
    { title: 'One medium, many users', tag: 'problem', vals: ['—', '4 users', '—'], body: <><p>The radio spectrum is limited and shared. If four phones transmit at the same time on the same frequency in the same place, they collide. <Hl>Multiple access</Hl> schemes decide how to divide the resource so everyone gets through.</p><p>The picture is a grid: time across, frequency up.</p></>, changed: ['Empty frequency × time grid'] },
    { title: 'FDMA: split by frequency', tag: 'technique', vals: ['FDMA', 'frequency', '1G, GSM'], body: <><p><strong>Frequency Division Multiple Access</strong>: each user gets its own frequency band for the whole call. Needs guard bands between channels. Used by 1G (analog) and, combined with TDMA, by GSM.</p></>, changed: ['Horizontal stripes, one per user'] },
    { title: 'TDMA: split by time', tag: 'technique', vals: ['TDMA', 'time', '2G GSM'], body: <><p><strong>Time Division Multiple Access</strong>: users share the same frequency but take turns in repeating time slots, each using the whole band for a short burst. Needs guard times. GSM uses 8 slots per carrier.</p></>, changed: ['Vertical stripes, one per user'] },
    { title: 'CDMA: split by code', tag: 'technique', vals: ['CDMA', 'code', '3G'], body: <><p><strong>Code Division Multiple Access</strong>: everybody transmits at the same time on the same wide band, but each user’s bits are multiplied by a unique <em>spreading code</em>. The receiver uses the same code to pick out its user. Used by IS-95 and 3G (WCDMA, CDMA2000).</p></>, changed: ['All users overlap; separated by codes'] },
    { title: 'OFDMA: split into sub-carriers', tag: 'technique', vals: ['OFDMA', 'sub-carriers × time', '4G, 5G, Wi-Fi'], body: <><p><strong>Orthogonal FDMA</strong>: the band is divided into many narrow, orthogonal sub-carriers; each user gets a set of sub-carriers (and time slots) that can change from moment to moment. Used by LTE (4G), 5G NR and Wi-Fi 6.</p></>, changed: ['A fine mosaic of tiles'] },
    { title: 'SDMA: split by space', tag: 'technique', vals: ['SDMA', 'space', 'sectors, beams'], body: <><p><strong>Space Division Multiple Access</strong>: reuse the same resources in different places: sector antennas, narrow beams (beamforming) and cells. Users in different directions or cells do not interfere.</p></>, changed: ['Directional beams to different users'] },
  ],
  scene: ({ step, t }) => {
    const kind: MA = (['fdma', 'fdma', 'tdma', 'cdma', 'ofdma', 'sdma'] as MA[])[step]
    if (step === 5) {
      return (
        <g>
          <Tile x={0} y={85} a={250} tone="green" opacity={0.2} />
          <Tower x={0} y={40} t={t} scale={1.2} />
          {[[-150, 0], [0, -105], [150, 0]].map(([x, y], i) => {
            const p: Pt[] = [[0, -20], [x, y + 15]]
            return <g key={i}><path d={`M0,-30 L${x - 30},${y + 5} L${x + 30},${y + 40} Z`} fill={UCOL[i]} opacity=".22" /><Link pts={p} kind="flow" arrow="end" /><Phone x={x} y={y + 55} scale={0.85} /><Pill x={x} y={y + 80} text={`user ${i + 1}`} size={9.5} /></g>
          })}
          <Pill x={0} y={-135} text="same frequency & time, different direction" size={10.5} tone="violet" />
        </g>
      )
    }
    return (
      <g>
        {step === 0 ? (
          <g>
            <Tower x={0} y={30} t={t} scale={1.2} />
            {[-170, -90, 90, 170].map((x, i) => <g key={x}><Phone x={x} y={70 + (i % 2) * 20} scale={0.8} /><Link pts={[[x, 30], [i < 2 ? -14 : 14, -30]]} kind="flow" color="o" /></g>)}
            <Pill x={0} y={-120} text="all talking at once = collision" tone="bad" />
          </g>
        ) : (
          <>
            <AccessGrid kind={kind} t={t} />
            <Pill x={0} y={-120} text={`${MA_NAME[kind]}: ${['', 'each user = a frequency band', 'each user = a time slot', 'each user = a code (overlap in time & frequency)', 'each user = sub-carriers (varying)'][step]}`} size={10} tone="violet" />
          </>
        )}
      </g>
    )
  },
  Extras: () => {
    const [kind, setKind] = useState<MA>('tdma')
    const [a, setA] = useState(1)
    const [b, setB] = useState(-1)
    const cA = [1, 1, 1, 1], cB = [1, -1, 1, -1]
    const sent = [...cA.map((c) => c * a), ...cB.map((c) => c * b)]
    const sum = cA.map((c, i) => c * a + cB[i] * b)
    const dec = (code: number[]) => sum.reduce((s, v, i) => s + v * code[i], 0) / 4
    return (
      <>
        <Section kind="play" n="2" title="Play: the access grid">
          <Play>
            <Seg value={kind} onChange={setKind} options={(['fdma', 'tdma', 'cdma', 'ofdma', 'sdma'] as MA[]).map((v) => ({ v, label: MA_NAME[v] }))} />
            <svg className="viz" viewBox="-170 -110 340 240" style={{ maxHeight: 300 }}><AccessGrid kind={kind} t={0.6} users={4} x={-135} y={-80} w={270} h={170} /></svg>
          </Play>
          <Play title="CDMA in four chips: two users share the air at once">
            <p style={{ fontSize: 12.5 }}>User A has code <code>+ + + +</code>, user B has code <code>+ − + −</code> (they are orthogonal). Each sends one bit (±1) multiplied by its code. The air carries the <strong>sum</strong>.</p>
            <div className="row"><span>Bit of A:</span><Seg value={a} onChange={setA} options={[{ v: 1, label: '+1' }, { v: -1, label: '−1' }]} /><span>Bit of B:</span><Seg value={b} onChange={setB} options={[{ v: 1, label: '+1' }, { v: -1, label: '−1' }]} /></div>
            <Readouts items={[['A sends (chips)', cA.map((c) => c * a).join(' ')], ['B sends (chips)', cB.map((c) => c * b).join(' ')], ['Air carries (sum)', sum.join(' ')], ['A decodes (·code ÷4)', fmt(dec(cA), 2)], ['B decodes', fmt(dec(cB), 2)]]} />
            <div className="fb ok">Correlating the sum with A’s code returns A’s bit; correlating with B’s code returns B’s bit. The other user’s contribution cancels because the codes are orthogonal. That is how CDMA separates users that overlap in both time and frequency.</div>
            <span hidden>{sent.length}</span>
          </Play>
        </Section>
        <Section kind="formula" n="3" title="Comparison">
          <Table head={['Method', 'Separates users by', 'Needs', 'Used in']} rows={[
            ['SDMA', 'Space (sector, beam, cell)', 'Directional antennas, beamforming', 'Cells, sectors, 4G/5G MIMO beams'],
            ['FDMA', 'Frequency band', 'Guard bands', '1G (AMPS, NMT, TACS); GSM (with TDMA)'],
            ['TDMA', 'Time slot', 'Guard times, synchronisation', 'GSM (8 slots), IS-136'],
            ['CDMA', 'Spreading code', 'Power control, orthogonal codes', 'IS-95, WCDMA/UMTS, CDMA2000 (3G)'],
            ['OFDMA', 'Sub-carriers (+ time)', 'FFT processing', 'LTE (4G), 5G NR, Wi-Fi 6'],
          ]} />
          <Callout kind="note">The lecture lists SDMA, TDMA, FDMA, CDMA and OFDMA in its overview. The detailed GSM FDMA/TDMA arithmetic follows in the next lessons. Where the slides give only the overview, the descriptions above follow standard textbook definitions.</Callout>
        </Section>
        <Section kind="check" n="4" title="Check yourself">
          <MCQ id="ma-1" q="Each user transmits at the same time on the same wide band, separated by unique spreading codes. This is…" opts={['FDMA', 'TDMA', 'CDMA', 'SDMA']} answer={2} why="CDMA separates users by code, not by time or frequency." />
          <MCQ id="ma-2" q="GSM combines which two access methods?" opts={['CDMA and OFDMA', 'FDMA and TDMA', 'SDMA and CDMA', 'OFDMA and TDMA']} answer={1} why="GSM: 200 kHz frequency channels (FDMA), each divided into 8 time slots (TDMA)." />
          <MCQ id="ma-3" q="Which is used in 4G LTE downlink?" opts={['FDMA only', 'OFDMA', 'Analog AM', 'CDMA']} answer={1} why="LTE downlink uses OFDMA (SC-FDMA on the uplink)." />
          <MCQ id="ma-4" q="Beamforming to users in different directions is an example of…" opts={['FDMA', 'TDMA', 'SDMA', 'CDMA']} answer={2} why="Space Division Multiple Access." />
        </Section>
        <Takeaways items={['Multiple access = sharing the medium among users.', 'FDMA: frequency. TDMA: time. CDMA: code. OFDMA: sub-carriers. SDMA: space.', 'GSM = FDMA + TDMA. 3G = CDMA. 4G/5G = OFDMA (+ MIMO/SDMA).']} />
      </>
    )
  },
}

/* =========================================================================
   E2  GSM 900 card
   ========================================================================= */
const gsm: LessonDef = {
  id: 'gsm900', module: 'Sharing & cellular', title: 'GSM 900: the card to memorise', minutes: 12, level: 'Exam',
  lede: 'GSM 900 is the lecture’s reference 2G system. Ten numbers define it. Learn what each one is and how they fit together.',
  chips: [{ label: 'Uplink', icon: 'phone' }, { label: 'Downlink', icon: 'tower' }, { label: 'Channels', icon: 'grid' }],
  legend: [{ color: '#e8834d', label: 'uplink (mobile → base)' }, { color: '#2f86ce', label: 'downlink (base → mobile)' }],
  learn: ['Recite the uplink/downlink bands and 200 kHz spacing', 'Describe the 8-slot, 577 µs TDMA frame', 'Give the GMSK data rates and reuse pattern'],
  terms: [['Uplink', 'Mobile → base station.'], ['Downlink', 'Base station → mobile.'], ['ARFCN', 'Absolute radio frequency channel number (carrier index).'], ['Duplex', 'Two-way using a pair of frequencies.'], ['GMSK', 'Gaussian minimum shift keying.']],
  steps: [
    { title: 'Two bands', tag: 'technique', vals: ['890–915 MHz', '935–960 MHz', '—'], body: <><p>Uplink (mobile → base): <strong>890–915 MHz</strong>. Downlink (base → mobile): <strong>935–960 MHz</strong>. Each is 25 MHz wide, 45 MHz apart (duplex spacing).</p></>, changed: ['Two 25 MHz bands'] },
    { title: '200 kHz channels', tag: 'technique', vals: ['25 MHz each', '200 kHz channel', '124 + 124'], body: <><p>The bands are cut into <strong>200 kHz</strong> carriers. There are <strong>124 uplink and 124 downlink carriers</strong> (ARFCN 1–124), paired as duplex pairs. 124 × 200 kHz = <strong>24.8 MHz</strong> used per direction (the rest is guard).</p></>, changed: ['124 duplex pairs'] },
    { title: '8 time slots', tag: 'technique', vals: ['8 slots', '577 µs', '4.615 ms frame'], body: <><p>Each carrier is shared by <strong>8 users</strong> using TDMA: one frame = 8 slots, each slot <strong>577 µs</strong>, so a frame is about 4.615 ms (8 × 577 µs = 4.616 ms). A full-rate user owns one slot per frame.</p></>, changed: ['Frame of 8 slots'] },
    { title: 'GMSK modulation', tag: 'technique', vals: ['GMSK 1 bit/sym', '270.833 ksym/s', '14.4 kbps/slot'], body: <><p><strong>GMSK</strong> (Gaussian filtered FSK): constant envelope, 1 bit per symbol, 270.833 ksym/s per carrier. Voice user data rate per slot: raw 22.8 kbps, <strong>14.4 kbps maximum</strong> for data after coding.</p></>, changed: ['Constant-envelope modulation'] },
    { title: 'Reuse pattern', tag: 'technique', vals: ['u = 4', '—', '—'], body: <><p>Typical GSM frequency reuse pattern: <strong>u = 4</strong> (cluster of 4 cells; the lecture’s card writes it as u = 4). Larger clusters like 7 are also used. Reuse is covered in the cellular lesson.</p></>, changed: ['Cluster of 4 cells'] },
    { title: 'The whole card', tag: 'solution', vals: ['124 × 200 kHz', '8 slots × 577 µs', 'GMSK, u = 4'], body: <><p>Memorise: 890–915 / 935–960 MHz · 200 kHz channels · 124 + 124 carriers · 24.8 MHz per direction · 8 slots · 577 µs · GMSK · 14.4 kbps · u = 4.</p></>, changed: ['Everything together'] },
  ],
  scene: ({ step, t }) => {
    const X = (f: number, base: number) => -250 + ((f - base) / 25) * 220
    return (
      <g>
        <Txt x={-135} y={-140} size={11} w={800}>UPLINK 890–915 MHz</Txt>
        <rect x={-250} y={-125} width={220} height={36} rx="4" fill="#e8834d" opacity=".25" stroke="#211e1b" strokeWidth="1.8" />
        {step >= 1 && Array.from({ length: 24 }).map((_, i) => <path key={i} d={`M${-250 + 4 + i * 9},${-125} v36`} stroke="#c0582c" strokeWidth="1.2" />)}
        <Txt x={135} y={-140} size={11} w={800}>DOWNLINK 935–960 MHz</Txt>
        <rect x={30} y={-125} width={220} height={36} rx="4" fill="#2f86ce" opacity=".25" stroke="#211e1b" strokeWidth="1.8" />
        {step >= 1 && Array.from({ length: 24 }).map((_, i) => <path key={i} d={`M${30 + 4 + i * 9},${-125} v36`} stroke="#1f63a0" strokeWidth="1.2" />)}
        <Link pts={[[-30, -60], [30, -60]]} arrow="both" /><Pill x={0} y={-45} text="45 MHz" size={9.5} mono />
        {step >= 1 && <><Pill x={-135} y={-72} text="124 × 200 kHz = 24.8 MHz" size={9.5} mono tone="warn" /><Pill x={135} y={-72} text="124 × 200 kHz = 24.8 MHz" size={9.5} mono tone="info" /></>}
        {step >= 2 && (
          <g>
            <Txt x={0} y={-8} size={11} w={800}>one 200 kHz carrier = one TDMA frame (4.615 ms)</Txt>
            {Array.from({ length: 8 }).map((_, i) => <g key={i}><rect x={-200 + i * 50} y={5} width={46} height={34} rx="5" fill={i === Math.floor(t * 2) % 8 ? '#e8834d' : UCOL[i % 6]} opacity={i === Math.floor(t * 2) % 8 ? 1 : 0.55} stroke="#211e1b" strokeWidth="1.5" /><Txt x={-177 + i * 50} y={27} size={11} w={800}>{i}</Txt></g>)}
            <Pill x={0} y={58} text="slot = 577 µs  ·  frame = 8 × 577 µs = 4.615 ms" size={10} mono />
          </g>
        )}
        {step >= 3 && <><Block x={-130} y={105} a={26} h={10} tone="purple" label="GMSK" labelSize={9} /><Pill x={20} y={108} text="1 bit/symbol · 270.833 ksym/s · 14.4 kbps/slot" size={9.5} mono tone="violet" /></>}
        {step === 4 && <Pill x={0} y={140} text="reuse pattern u = 4" size={10.5} tone="good" />}
      </g>
    )
  },
  Extras: () => (
    <>
      <Section kind="formula" n="2" title="Memorise this card">
        <Table head={['#', 'Parameter', 'Value']} rows={[
          ['1', 'Uplink band (mobile → BTS)', '890 – 915 MHz'], ['2', 'Downlink band (BTS → mobile)', '935 – 960 MHz'], ['3', 'Channel width', '200 kHz'], ['4', 'Duplex pairs (carriers)', '124 uplink + 124 downlink (ARFCN 1–124)'],
          ['5', 'Used spectrum per direction', '124 × 200 kHz = 24.8 MHz (of 25 MHz)'], ['6', 'TDMA slots per carrier', '8'], ['7', 'Slot duration', '577 µs (frame = 4.615 ms)'], ['8', 'Modulation', 'GMSK (1 bit/symbol)'],
          ['9', 'Voice user data rate per slot', 'Raw 22.8 kbps; max 14.4 kbps'], ['10', 'Reuse pattern', 'u = 4 (typical)'],
        ]} />
        <Callout kind="exam">Rebuild this from memory before the next lecture: the 890–915 band, the GSM 900 λ ≈ 33 cm, and D = R√3N (the textbook asks you to “rebuild from memory the obstacle-versus-λ table, the GSM 900 band, D = R√(3N) and the 1G–5G ladder”).</Callout>
      </Section>
      <Section kind="check" n="3" title="Check yourself">
        <MCQ id="g9-1" q="GSM 900 uplink band?" opts={['935–960 MHz', '890–915 MHz', '1710–1785 MHz', '2.4 GHz']} answer={1} why="Uplink (mobile → base) 890–915 MHz; downlink 935–960 MHz." />
        <MCQ id="g9-2" q="GSM carrier spacing?" opts={['25 kHz', '200 kHz', '1.25 MHz', '5 MHz']} answer={1} why="200 kHz." />
        <MCQ id="g9-3" q="Duration of one GSM time slot?" opts={['4.615 ms', '10 ms', '577 µs', '1 ms']} answer={2} why="577 µs; eight slots make a 4.615 ms frame." />
        <Num id="g9-4" q="What is the duplex spacing between uplink and downlink (MHz)?" answer={45} abs={0.5} unit="MHz" solution={<>935 − 890 = 45 MHz.</>} />
      </Section>
      <Takeaways items={['GSM 900: UL 890–915, DL 935–960 MHz; 200 kHz carriers; 124+124 duplex pairs; 24.8 MHz used.', '8 TDMA slots × 577 µs = 4.615 ms frame; GMSK 1 bit/symbol; 14.4 kbps max per slot; reuse u = 4.']} />
    </>
  ),
}

/* =========================================================================
   E3  GSM arithmetic
   ========================================================================= */
const gsmArith: LessonDef = {
  id: 'gsm-arithmetic', module: 'Sharing & cellular', title: 'GSM FDMA and TDMA arithmetic', minutes: 14, level: 'Exam',
  lede: 'Six little calculations turn the GSM card into exam marks: channels, used spectrum, frame length, frames per second, duty cycle, and the famous “why 124 and not 125?”.',
  chips: [{ label: 'Channels', icon: 'grid' }, { label: 'Frame', icon: 'clock' }, { label: 'Duty', icon: 'bars' }],
  legend: [{ color: '#2f86ce', label: 'channels' }, { color: '#e8834d', label: 'time slots' }],
  learn: ['Count channels from bandwidth ÷ 200 kHz', 'Compute frame length and frames per second', 'Explain 124 vs 125 and the 12.5 % duty cycle'],
  formulas: [{ label: 'Channels', tex: 'N=\\dfrac{25\\,\\text{MHz}}{200\\,\\text{kHz}}=125' }, { label: 'Frame length', tex: 'T_{frame}=8\\times577\\,\\mu\\text{s}=4616\\,\\mu\\text{s}' }, { label: 'Frames per second', tex: 'f_{fr}=\\dfrac{1}{T_{frame}}\\approx217' }, { label: 'Duty cycle', tex: '\\dfrac{1}{8}=12.5\\%' }],
  terms: [['Duty cycle', 'Fraction of time a user transmits.'], ['Guard channel', 'Spare channel at the band edge to protect neighbouring bands.'], ['Frame', 'One repetition of the 8 slots.']],
  steps: [
    { title: 'Uplink band width', tag: 'technique', vals: ['25 MHz', '—', '—'], body: <><p>GSM 900 uplink: 890–915 MHz. Width = 915 − 890 = <strong>25 MHz</strong>.</p></>, changed: ['B = 25 MHz'] },
    { title: 'Number of channels', tag: 'technique', vals: ['25 MHz', '125 → 124 usable', '—'], body: <><p>Channels = 25 MHz / 200 kHz = 25 × 10⁶ / (200 × 10³) = <strong>125</strong>. Only 124 are used; one acts as a guard band at the band edge.</p></>, changed: ['125 slices; 124 used'] },
    { title: 'Used spectrum', tag: 'technique', vals: ['24.8 MHz', '124 channels', '—'], body: <><p>124 × 200 kHz = <strong>24.8 MHz</strong> used out of 25 MHz.</p></>, changed: ['24.8 MHz'] },
    { title: 'TDMA frame length', tag: 'technique', vals: ['24.8 MHz', '4.616 ms', '—'], body: <><p>8 slots × 577 µs = 4616 µs = <strong>4.616 ms</strong> (usually quoted 4.615 ms).</p></>, changed: ['Frame = 4.616 ms'] },
    { title: 'Frames per second', tag: 'technique', vals: ['217 frames/s', '4.616 ms', '—'], body: <><p>Frames/s = 1 / 0.004616 s ≈ <strong>216.6 ≈ 217 frames per second</strong>.</p></>, changed: ['≈ 217 frames/s'] },
    { title: 'Duty cycle', tag: 'technique', vals: ['12.5 %', '1 of 8', '—'], body: <><p>A full-rate user owns 1 slot out of 8: duty cycle = 1/8 = <strong>0.125 = 12.5 %</strong> of the carrier’s time. The phone transmits in bursts and rests the other 87.5 %.</p></>, changed: ['12.5 % transmit time'] },
    { title: 'Why 124, not 125?', tag: 'solution', vals: ['124', 'guard channel', '—'], body: <><p>25 MHz / 200 kHz = 125, but GSM keeps <strong>one channel spare as a guard</strong> against interference with neighbouring bands, leaving 124 traffic channels. (The textbook quotes 124 duplex pairs: 124 uplink + 124 downlink.)</p></>, changed: ['One guard channel'] },
  ],
  scene: ({ step, t }) => {
    return (
      <g>
        <Board x={0} y={-70} w={540} h={130}>
          <Txt x={0} y={-40} size={10.5} w={800}>25 MHz uplink = 125 slices of 200 kHz</Txt>
          {Array.from({ length: 25 }).map((_, i) => <rect key={i} x={-245 + i * 19.6} y={-22} width={18} height={40} rx="3" fill={i === 24 && step >= 6 ? '#d9577a' : step >= 1 ? '#7fb6e8' : 'var(--paper-2)'} stroke="#211e1b" strokeWidth="1.2" opacity={step === 1 && i === Math.floor(t * 6) % 25 ? 1 : 0.85} />)}
          <Txt x={-245} y={44} size={9.5} anchor="start">890 MHz</Txt><Txt x={245} y={44} size={9.5} anchor="end">915 MHz</Txt>
          {step >= 6 && <Pill x={200} y={65} text="guard channel" size={9} tone="bad" />}
        </Board>
        {step >= 3 && (
          <g>
            {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-200 + i * 50} y={50} width={46} height={34} rx="5" fill={step >= 5 && i === 0 ? '#e8834d' : UCOL[i % 6]} opacity={step >= 5 ? (i === 0 ? 1 : 0.25) : 0.7} stroke="#211e1b" strokeWidth="1.5" />)}
            <Pill x={0} y={110} text={step === 3 ? '8 × 577 µs = 4616 µs' : step === 4 ? '1 / 4.616 ms ≈ 217 frames/s' : '1 slot of 8 → 12.5 %'} mono size={10.5} tone="warn" />
          </g>
        )}
        {step <= 2 && <Pill x={0} y={90} text={['B = 915 − 890 = 25 MHz', '25 MHz / 200 kHz = 125', '124 × 200 kHz = 24.8 MHz'][step]} mono size={11} tone="violet" />}
      </g>
    )
  },
  Extras: () => (
    <>
      <Section kind="formula" n="2" title="The six calculations">
        <Table head={['#', 'Question', 'Working', 'Answer']} rows={[
          ['1', 'UL band width?', '915 − 890', '25 MHz'], ['2', 'Channels of 200 kHz in 25 MHz?', '25×10⁶ / (200×10³) = 125', '125 (124 after the edge guard)'], ['3', 'Used spectrum for 124 channels?', '124 × 200 kHz', '24.8 MHz'],
          ['4', '8 slots of 577 µs: frame length?', '8 × 577', '4616 µs = 4.616 ms'], ['5', 'Frames per second?', '1 / 0.004616', '≈ 217 frames/s'], ['6', 'Duty cycle of one full-rate user?', '1 / 8', '12.5 %'],
        ]} />
        <Worked title="Why 124 and not 125?" steps={[<>25 MHz / 200 kHz = 125 channel slots</>, <>GSM keeps a <strong>guard</strong> at the band edge to protect neighbouring bands, so one is not used for traffic</>, <>That leaves <strong>124 traffic channels</strong> per direction, a duplex pair each (124 uplink + 124 downlink)</>]} answer="125 − 1 guard = 124 (used spectrum 24.8 MHz)" />
      </Section>
      <Section kind="check" n="3" title="Exercises">
        <Gen id="ga-g" gen={(r) => ({ bw: [10, 15, 20, 25, 35][Math.floor(r() * 5)], ch: [200, 100, 25][Math.floor(r() * 3)] })} render={(g) => (
          <Num id={`ga-1-${g.bw}-${g.ch}`} q={<>A system has {g.bw} MHz of spectrum and {g.ch} kHz channels. How many channels (no guard)?</>} answer={(g.bw * 1000) / g.ch} abs={0.5} solution={<><Tex m={`${g.bw}\\,\\text{MHz}/${g.ch}\\,\\text{kHz}=${(g.bw * 1000) / g.ch}`} /></>} />
        )} />
        <Num id="ga-2" q="An operator has 10 MHz total bandwidth, 200 kHz channels, and reserves 2 channels as guard. How many traffic channels?" answer={48} abs={0.5} hint="10 MHz / 200 kHz = 50 total." solution={<>N_total = 50; N_traffic = 50 − 2 = 48.</>} />
        <Num id="ga-3" q="A GSM frame has 8 slots of 577 µs. How many frames per second?" answer={216.6} abs={0.6} unit="frames/s" solution={<>T = 4.616 ms ⇒ 1/0.004616 ≈ 216.6 ≈ 217.</>} />
        <Num id="ga-4" q="A user transmits in 1 slot out of 8. What is the duty cycle in %?" answer={12.5} abs={0.1} unit="%" solution={<>1/8 = 0.125 = 12.5 %.</>} />
        <MCQ id="ga-5" q="Why does GSM 900 use 124 traffic channels, not 125?" opts={['Rounding error', 'One channel is kept as a guard at the band edge', 'Each user needs two', 'Because 8 slots do not divide 125']} answer={1} why="25 MHz/200 kHz = 125; one is a guard. Used spectrum 124 × 200 kHz = 24.8 MHz." />
      </Section>
      <Takeaways items={['25 MHz / 200 kHz = 125 → 124 traffic channels (one guard) → 24.8 MHz used.', 'Frame = 8 × 577 µs = 4.616 ms → ≈ 217 frames per second.', 'Duty cycle of a full-rate user = 1/8 = 12.5 %.']} />
    </>
  ),
}

/* =========================================================================
   E4  Access in GSM, EDGE, CDMA family
   ========================================================================= */
const family: LessonDef = {
  id: 'access-systems', module: 'Sharing & cellular', title: 'FDMA/TDMA in GSM, EDGE and the CDMA family', minutes: 12, level: 'Core',
  lede: 'How the access methods turn into real systems: GSM, GPRS, EDGE (2G/2.5G) and the CDMA family (IS-95, WCDMA/UMTS, CDMA2000).',
  chips: [{ label: 'System', icon: 'tower' }, { label: 'Access', icon: 'grid' }, { label: 'Rate', icon: 'bars' }],
  legend: [{ color: '#2f86ce', label: '2G / 2.5G (TDMA)' }, { color: '#e8834d', label: '3G (CDMA)' }],
  learn: ['Say which systems use FDMA+TDMA and which use CDMA', 'Quote the modulation and rate for each', 'Link EDGE’s 8-PSK to higher rates'],
  terms: [['Chip', 'One bit of the spreading code (much faster than a data bit).'], ['Chip rate', 'Chips per second (Mcps).'], ['DSSS', 'Direct-sequence spread spectrum.'], ['GPRS', 'General Packet Radio Service: packet data over GSM time slots.']],
  steps: [
    { title: 'GSM: FDMA + TDMA', tag: 'technique', vals: ['GSM (2G)', 'FDMA + TDMA', '9.6–14.4 kbps'], body: <><p>200 kHz carriers (FDMA), each with 8 time slots (TDMA). Each carrier serves 8 users with GMSK modulation, 1 bit/symbol.</p></>, changed: ['124 carriers × 8 slots'] },
    { title: 'GPRS: packets on spare slots', tag: 'technique', vals: ['GPRS (2.5G)', 'FDMA + TDMA', 'packet, ≈ 40–50 kbps'], body: <><p><strong>GPRS</strong> adds <em>packet</em> data to GSM by using unused time slots (and bundling several). Modulation stays GMSK.</p></>, changed: ['Packet service on spare slots'] },
    { title: 'EDGE: 8-PSK', tag: 'technique', vals: ['EDGE (2.75G)', '8-PSK (3 bits/sym)', 'up to 384 kbps'], body: <><p><strong>EDGE</strong> keeps the 200 kHz carrier and symbol rate but replaces GMSK with <strong>8-PSK</strong>: 3 bits/symbol → up to 48 kbps per slot raw; combining slots with coding reaches ≈ 384 kbps.</p></>, changed: ['3× the bits per symbol'] },
    { title: 'IS-95 / cdmaOne', tag: 'technique', vals: ['cdmaOne (2G)', 'CDMA / DSSS', '9.6–14.4 kbps'], body: <><p>Introduced in 1995 by Qualcomm. <strong>1.2288 MHz</strong> channel, chip rate 1.2288 Mcps. Many users share the same 1.25 MHz carrier, separated by codes. Reuse factor close to 1.</p></>, changed: ['CDMA: everyone shares one carrier'] },
    { title: 'WCDMA / UMTS (3G)', tag: 'technique', vals: ['WCDMA (3G)', 'CDMA, 5 MHz', '384 kbps – 2 Mbps'], body: <><p>5 MHz channel, chip rate 3.84 Mcps, 10 ms frames of 15 slots, QPSK. Typical user rates 384 kbps up to 2 Mbps. Frequency reuse factor 1.</p></>, changed: ['Wide 5 MHz carrier'] },
    { title: 'CDMA2000 1x', tag: 'technique', vals: ['CDMA2000 1x (3G)', 'CDMA, 1.25 MHz', '50–150 kbps'], body: <><p>Evolution of IS-95: 1.2288 Mcps chip rate, backward compatible with IS-95; typical rates 50–150 kbps. IMT-2000 band near 2 GHz.</p></>, changed: ['Backward compatible'] },
  ],
  scene: ({ step, t }) => {
    const rows: [string, string, string, string][] = [['GSM', 'FDMA+TDMA', 'GMSK', '200 kHz'], ['GPRS', 'FDMA+TDMA', 'GMSK', '200 kHz'], ['EDGE', 'FDMA+TDMA', '8-PSK', '200 kHz'], ['IS-95', 'CDMA', 'QPSK/BPSK', '1.25 MHz'], ['WCDMA', 'CDMA', 'QPSK', '5 MHz'], ['CDMA2000', 'CDMA', 'QPSK', '1.25 MHz']]
    return (
      <g>
        {rows.map(([n, a, m, bw], i) => {
          const y = -110 + i * 38
          const on = step === i
          return (
            <g key={n} opacity={on ? 1 : 0.4}>
              <rect x={-260} y={y - 15} width={520} height={30} rx="8" fill={i < 3 ? '#cde0f5' : '#fcdcbd'} stroke="#211e1b" strokeWidth={on ? 2.2 : 1.2} />
              <Txt x={-245} y={y + 5} size={12.5} w={800} anchor="start">{n}</Txt>
              <Txt x={-130} y={y + 5} size={11} w={700} anchor="start">{a}</Txt><Txt x={0} y={y + 5} size={11} w={700} anchor="start">{m}</Txt><Txt x={110} y={y + 5} size={11} w={700} anchor="start">{bw}</Txt>
              {on && <Rings x={235} y={y} t={t} maxR={20} count={2} />}
            </g>
          )
        })}
      </g>
    )
  },
  Extras: () => (
    <>
      <Section kind="formula" n="2" title="The systems table">
        <Table head={['System', 'Multiple access', 'Modulation', 'Channel BW', 'Key parameters', 'Typical data rate']} rows={[
          ['GSM (2G)', 'FDMA + TDMA', 'GMSK (1 bit/sym)', '200 kHz', '8 slots, 577 µs, 4.616 ms frame', '9.6–14.4 kbps per user'],
          ['GPRS (2.5G)', 'FDMA + TDMA', 'GMSK', '200 kHz', 'Packet data on spare TDMA slots', '≈ 40–50 kbps'],
          ['EDGE (2.75G)', 'FDMA + TDMA', '8-PSK (3 bits/sym)', '200 kHz', 'Up to 48 kbps per slot raw', 'up to ≈ 384 kbps'],
          ['cdmaOne (IS-95)', 'CDMA (DSSS)', 'QPSK / BPSK', '1.2288 MHz', 'Chip rate 1.2288 Mcps', '9.6–14.4 kbps (voice)'],
          ['WCDMA (UMTS, 3G)', 'CDMA', 'QPSK', '5 MHz', '3.84 Mcps; 10 ms frame, 15 slots; reuse factor 1', '384 kbps – 2 Mbps'],
          ['CDMA2000 1x (3G)', 'CDMA', 'QPSK', '1.2288 MHz', '1.2288 Mcps; backward compatible with IS-95', '≈ 50–150 kbps'],
        ]} />
        <Callout kind="note">UMTS (3G) overall: typical user rates 100 kbps – 2 Mbps. The lecture notes that the 2G/3G rows are summary values; always quote the number on your lecturer’s table if it differs slightly.</Callout>
      </Section>
      <Section kind="check" n="3" title="Check yourself">
        <MCQ id="fy-1" q="Which pair is correct?" opts={['GSM: CDMA; WCDMA: TDMA', 'GSM: FDMA+TDMA; WCDMA: CDMA', 'EDGE: CDMA; IS-95: TDMA', 'GSM: OFDMA; LTE: FDMA']} answer={1} why="GSM combines FDMA and TDMA; WCDMA is a CDMA system." />
        <MCQ id="fy-2" q="EDGE improves GSM data rates mainly by…" opts={['Using a wider channel', 'Using 8-PSK (3 bits/symbol) instead of GMSK', 'Switching to CDMA', 'Using OFDMA']} answer={1} why="Same 200 kHz carrier and symbol rate, 3 bits per symbol instead of 1." />
        <MCQ id="fy-3" q="WCDMA channel bandwidth and chip rate?" opts={['200 kHz, 270.8 kcps', '1.25 MHz, 1.2288 Mcps', '5 MHz, 3.84 Mcps', '20 MHz, 30.72 Mcps']} answer={2} why="WCDMA: 5 MHz, 3.84 Mcps." />
      </Section>
      <Takeaways items={['GSM, GPRS, EDGE: FDMA+TDMA on 200 kHz carriers; EDGE uses 8-PSK for 3× the bits per symbol.', 'cdmaOne 1.2288 MHz; CDMA2000 1x 1.2288 Mcps; WCDMA 5 MHz, 3.84 Mcps, 10 ms frames of 15 slots, reuse factor 1.', '2G voice 9.6–14.4 kbps; 2.5G up to 384 kbps; 3G 100 kbps–2 Mbps.']} />
    </>
  ),
}

/* =========================================================================
   E5  Cells, reuse, handoff
   ========================================================================= */
function hexCells(radius: number) {
  const out: { q: number; r: number }[] = []
  for (let q = -radius; q <= radius; q++) for (let r = Math.max(-radius, -q - radius); r <= Math.min(radius, -q + radius); r++) out.push({ q, r })
  return out
}
const PAL = ['#fcd4ad', '#a9c5e8', '#cbbae6', '#cde6ba', '#f6cfc7', '#fbe5bd', '#bfe6e1', '#e9a0b1', '#d5b07a', '#b2d491', '#9fb4d8', '#f2b8c5', '#dcefd2']
function clusterColor(q: number, r: number, i: number, j: number, N: number) {
  const a = (((i + j) * q + j * r) % N + N) % N
  const b = ((-j * q + i * r) % N + N) % N
  return a * N + b
}
const CLUSTER: Record<number, [number, number]> = { 3: [1, 1], 4: [2, 0], 7: [2, 1], 12: [2, 2] }
function HexMap({ N, R = 22, rad = 4, hi = true, t = 0, cx = 0, cy = 0 }: { N: number; R?: number; rad?: number; hi?: boolean; t?: number; cx?: number; cy?: number }) {
  const [i, j] = CLUSTER[N] ?? [2, 1]
  const cells = useMemo(() => hexCells(rad), [rad])
  const keys = new Map<number, number>()
  const px = (q: number, r: number): Pt => [cx + R * Math.sqrt(3) * (q + r / 2), cy + R * 1.5 * r]
  const hex = (x: number, y: number) => Array.from({ length: 6 }, (_, k) => `${x + R * Math.cos((TAU / 6) * k + Math.PI / 6)},${y + R * Math.sin((TAU / 6) * k + Math.PI / 6)}`).join(' ')
  return (
    <g>
      {cells.map((c) => {
        const key = clusterColor(c.q, c.r, i, j, N)
        if (!keys.has(key)) keys.set(key, keys.size)
        const idx = keys.get(key)!
        const [x, y] = px(c.q, c.r)
        const isCo = hi && key === clusterColor(0, 0, i, j, N)
        return <polygon key={c.q + ',' + c.r} points={hex(x, y)} fill={PAL[idx % PAL.length]} stroke="#211e1b" strokeWidth={isCo ? 2.4 : 1.2} opacity={hi && !isCo ? 0.55 : 1} />
      })}
      {cells.map((c) => {
        const key = clusterColor(c.q, c.r, i, j, N)
        const idx = [...keys.keys()].indexOf(key)
        const [x, y] = px(c.q, c.r)
        return <text key={'t' + c.q + ',' + c.r} x={x} y={y + 4} textAnchor="middle" fontSize={R * 0.5} fontWeight="800" fill="#211e1b">{idx + 1}</text>
      })}
      {hi && cells.filter((c) => clusterColor(c.q, c.r, i, j, N) === clusterColor(0, 0, i, j, N) && (c.q !== 0 || c.r !== 0)).slice(0, 12).map((c) => {
        const [x, y] = px(c.q, c.r)
        return <circle key={'co' + c.q + c.r} cx={x} cy={y} r={R * 0.25 + Math.sin(t * 4) * 1} fill="#d0683a" stroke="#211e1b" />
      })}
    </g>
  )
}
const cellular: LessonDef = {
  id: 'cellular-reuse', module: 'Sharing & cellular', title: 'Cells, frequency reuse and D = R√(3N)', minutes: 18, level: 'Exam',
  lede: 'Cellular networks cover a large area with many small, low-power cells and REUSE the same frequencies in distant cells. One formula says how far apart those cells must be.',
  chips: [{ label: 'N (cluster)', icon: 'grid' }, { label: 'D / R', icon: 'scale' }, { label: 'Interference', icon: 'bolt' }],
  legend: [{ color: '#d0683a', label: 'co-channel cell (same frequencies)' }],
  learn: ['Explain what a cell is and why many small ones beat one big one', 'Use D = R√(3N) and D/R = √(3N)', 'Explain handoff and capacity techniques'],
  formulas: [{ label: 'Reuse distance', tex: 'D=R\\sqrt{3N}' }, { label: 'Reuse ratio', tex: '\\dfrac{D}{R}=\\sqrt{3N}' }, { label: 'Cluster size', tex: 'N=i^2+ij+j^2\\;(3,4,7,12\\ldots)' }],
  terms: [['Cell', 'Coverage area of one base station.'], ['Cluster', 'A group of N cells that together use all available frequencies once.'], ['Co-channel cell', 'Another cell using the same frequency set.'], ['Handoff', 'Transferring a call to the next cell while moving.'], ['R', 'Cell radius.']],
  steps: [
    { title: 'What is a cell?', tag: 'idea', vals: ['—', '—', '—'], body: <><p>A <strong>cell</strong> is the coverage area of one base station (tower and antennas). It provides radio coverage, handles calls (handoff) and contains the antenna and control equipment.</p><p>Instead of one big high-power transmitter, a cellular network uses <Hl>many low-power transmitters</Hl>, each covering a small area. Smaller cells mean lower transmit power and more capacity.</p></>, changed: ['Hexagonal cell model'] },
    { title: 'Frequency reuse', tag: 'technique', vals: ['N = 7', '—', '—'], body: <><p>Adjacent cells use <strong>different frequencies</strong> to avoid interference. After a distance D, the same frequencies can be <strong>reused</strong>. Cells numbered 1–7 form a <strong>cluster</strong>; the cluster repeats across the map.</p></>, changed: ['Colours = frequency groups'] },
    { title: 'The reuse distance', tag: 'formula', vals: ['N = 7', 'D = R√3N', 'D/R = 4.58'], body: <><p><Hl>D = R √(3N)</Hl>, where D = distance between centres of co-channel cells, R = cell radius, N = cluster size (3, 4, 7, 12…).</p><p>For N = 7: D/R = √21 ≈ <strong>4.58</strong>.</p></>, changed: ['Same-number cells are D apart'] },
    { title: 'Effect of cluster size', tag: 'technique', vals: ['N = 3/4/7/12', 'D/R = 3.00/3.46/4.58/6.00', 'less interference'], body: <><p>Larger N → co-channel cells farther apart → <strong>less interference</strong> but <strong>fewer channels per cell</strong> (capacity drops). Smaller N → more capacity but more interference.</p></>, changed: ['Trade-off: interference vs capacity'] },
    { title: 'Handoff at the boundary', tag: 'technique', vals: ['—', '—', 'call stays alive'], body: <><p>At the boundary between two cells, an ongoing call is handed off to the next base station: the network picks a new channel in the new cell and switches the connection without dropping the call.</p></>, changed: ['Moving phone, call transferred'] },
    { title: 'Making more capacity', tag: 'solution', vals: ['—', '—', 'techniques'], body: <><p>To serve more users: add more channels (spectrum), use frequency reuse with smaller cells, <strong>borrow</strong> channels from neighbours, <strong>split</strong> cells (cell splitting), <strong>sector</strong> sites (3 sectors per site) and deploy micro/pico/femto cells for indoor and hotspot coverage.</p></>, changed: ['Splitting, sectors, small cells'] },
  ],
  scene: ({ step, t }) => {
    const N = step === 3 ? [3, 4, 7, 12][Math.floor(t / 2) % 4] : 7
    const R = 17
    const [i, j] = CLUSTER[N]
    const walk = (Math.sin(t * 0.6) + 1) / 2
    return (
      <g>
        {step === 0 ? (
          <g>
            <Tile x={0} y={95} a={150} tone="green" opacity={0.25} />
            <polygon points={Array.from({ length: 6 }, (_, k) => `${Math.cos((TAU / 6) * k + Math.PI / 6) * 90},${Math.sin((TAU / 6) * k + Math.PI / 6) * 90 - 5}`).join(' ')} fill="#cde0f5" stroke="#211e1b" strokeWidth="2.4" />
            <Tower x={0} y={25} t={t} scale={1.1} />
            <Phone x={-50} y={50} glow /><Phone x={55} y={-5} />
            <Pill x={0} y={-105} text="one cell = one base station" size={10.5} tone="info" />
            <Pill x={150} y={0} text="R = radius" size={9.5} /><Link pts={[[0, -5], [90, -5]]} arrow="both" />
          </g>
        ) : step === 4 ? (
          <g>
            <HexMap N={3} R={34} rad={2} hi={false} cx={0} cy={-5} />
            <Ico name="car" x={-70 + walk * 140} y={-5} size={26} />
            <Pill x={0} y={118} text="handoff at the cell boundary" tone="good" />
            <Rings x={-70 + walk * 140} y={0} t={t} maxR={30} count={2} />
          </g>
        ) : step === 5 ? (
          <g>
            <HexMap N={7} R={26} rad={2} hi={false} cx={-110} cy={-5} />
            <HexMap N={7} R={14} rad={4} hi={false} cx={140} cy={-5} />
            <Pill x={-110} y={115} text="large cells" size={10} /><Pill x={140} y={115} text="split into small cells" size={10} tone="good" />
            <Link pts={[[-40, -5], [60, -5]]} color="o" />
          </g>
        ) : (
          <g>
            <HexMap N={N} R={R} rad={4} hi={step >= 2} t={t} />
            <Pill x={0} y={-135} text={`N = ${N}  →  D/R = √(3×${N}) = ${fmt(Math.sqrt(3 * N), 2)}`} mono size={11} tone="violet" />
            {step >= 2 && step !== 3 && <Pill x={0} y={135} text="orange dots = cells reusing the same frequencies" size={10} tone="warn" />}
          </g>
        )}
        <Txt x={-300} y={-170} size={0}>{i}{j}</Txt>
      </g>
    )
  },
  Extras: () => {
    const [N, setN] = useState(7)
    const [R, setR] = useState(2)
    const ratio = Math.sqrt(3 * N)
    return (
      <>
        <Section kind="play" n="2" title="Play: choose the cluster size">
          <Play title="Highlighted cells share the same frequency set">
            <Seg value={N} onChange={setN} options={[3, 4, 7, 12].map((n) => ({ v: n, label: 'N = ' + n }))} />
            <svg className="viz" viewBox="-250 -150 500 300" style={{ maxHeight: 380, marginTop: 8 }}><HexMap N={N} R={24} rad={4} hi t={0.3} /></svg>
            <Slider label="Cell radius R (km)" value={R} min={0.5} max={10} step={0.5} onChange={setR} />
            <Readouts items={[['D/R = √(3N)', fmt(ratio, 2)], ['D = R√(3N)', fmt(R * ratio, 2) + ' km'], ['Channels per cell', `total ÷ ${N}`], ['Interference', N >= 7 ? 'low' : N === 4 ? 'medium' : 'higher']]} />
          </Play>
        </Section>
        <Section kind="formula" n="3" title="The formula and its table">
          <F m="D=R\sqrt{3N}\qquad\frac{D}{R}=\sqrt{3N}" big />
          <Table head={['N', 'D/R = √3N', 'Interference', 'Channels per cell']} rows={[['3', '3.00', 'Higher', 'More'], ['4', '3.46', 'Medium', 'Medium'], ['7', '4.58', 'Lower', 'Fewer'], ['12', '6.00', 'Lowest', 'Fewest']]} />
          <Table head={['#', 'Given', 'Working', 'Answer', 'Comment']} rows={[
            ['1', 'N = 7. Find D/R.', '√(3×7) = √21', '4.58', 'Reuse ratio for N = 7'], ['2', 'N = 4. Find D/R.', '√12 = 2√3', '3.46', ''], ['3', 'N = 3. Find D/R.', '√9', '3.00', ''],
            ['4', 'R = 2 km, N = 7. Find D.', '4.58 × 2', '9.16 km', 'Multiply D/R by R'], ['5', 'R = 1.5 km; need D/R ≥ 5. Smallest N?', 'D/R² … 3N ≥ 25 → N ≥ 8.3 → choose 12', 'N = 12', 'Choose the next valid cluster size'],
            ['6', 'Which is tighter reuse: N=3 or N=7?', '3.00 vs 4.58', 'N = 3', 'Smaller D/R = tighter = more interference'],
          ]} />
          <Callout kind="exam">Always compute D/R = √(3N) first. Then multiply by R if the question wants a distance in km. Valid cluster sizes: N = i² + ij + j² → 1, 3, 4, 7, 9, 12, 13… Typical: 3, 4, 7, 12.</Callout>
        </Section>
        <Section kind="worked" n="4" title="Capacity techniques">
          <Tiles>
            <Card tone="b" title="Add channels"><p>More spectrum (new bands) means more users.</p></Card><Card tone="g" title="Reuse smaller cells"><p>Use lower-power transmitters and reuse frequencies more often (cell splitting).</p></Card>
            <Card tone="o" title="Borrow channels"><p>Borrow unused frequencies from neighbouring cells.</p></Card><Card tone="v" title="Sectors"><p>Split a cell into 3 sectors using directional antennas.</p></Card>
            <Card tone="r" title="Micro / pico / femto cells"><p>Indoor and hotspot coverage with tiny low-power cells.</p></Card>
          </Tiles>
        </Section>
        <Section kind="check" n="5" title="Exercises">
          <Gen id="cr-g" gen={(r) => ({ N: [3, 4, 7, 12][Math.floor(r() * 4)], R: [1, 1.2, 2, 3, 5][Math.floor(r() * 5)] })} render={(g) => (
            <Num id={`cr-1-${g.N}-${g.R}`} q={<>R = {g.R} km and cluster size N = {g.N}. Find the reuse distance D (km).</>} answer={g.R * Math.sqrt(3 * g.N)} tol={0.02} unit="km" solution={<><Tex m={`D=R\\sqrt{3N}=${g.R}\\sqrt{${3 * g.N}}=${fmt(g.R * Math.sqrt(3 * g.N), 2)}\\,\\text{km}`} /></>} />
          )} />
          <Num id="cr-2" q="Cell radius R = 1.2 km, cluster size N = 4. Find D (km)." answer={4.157} abs={0.03} unit="km" solution={<><Tex m="D=1.2\sqrt{12}=1.2\times3.464=4.157\,\text{km}" /></>} />
          <Num id="cr-3" q="What is D/R for N = 7?" answer={4.583} abs={0.01} solution={<>√21 = 4.58.</>} />
          <MCQ id="cr-4" q="Increasing the cluster size N will…" opts={['Reduce interference and reduce capacity per cell', 'Increase interference', 'Not change anything', 'Increase transmit power']} answer={0} why="Co-channel cells move farther apart (less interference) but each cell gets a smaller share of the channels." />
          <MCQ id="cr-5" q="At a cell boundary the call continues on a new channel in the next cell. This is…" opts={['Roaming', 'Handoff (handover)', 'Reuse', 'Beamforming']} answer={1} why="Handoff transfers the ongoing call to the next base station." />
        </Section>
        <Takeaways items={['A cell = coverage of one base station; many low-power cells beat one big one.', 'Adjacent cells use different frequencies; the same frequencies are reused at distance D = R√(3N).', 'Typical N = 3, 4, 7, 12 → D/R = 3.00, 3.46, 4.58, 6.00.', 'Larger N → less interference, fewer channels per cell. Smaller N → more capacity, more interference.', 'Handoff keeps a call alive across cells. Capacity: add channels, smaller cells, borrow, split, sector, pico/femto.']} />
      </>
    )
  },
}

/* =========================================================================
   E6  Generations
   ========================================================================= */
const GEN = [
  { g: '1G', era: '~1980s', tone: 'yellow' as const, tech: 'Analog cellular, voice only', access: 'FDMA, analog modulation, circuit switching', rate: 'Voice only', ex: 'AMPS, NMT, TACS' },
  { g: '2G', era: '~1990s', tone: 'orange' as const, tech: 'Digital voice + low-rate data', access: 'GSM (FDMA/TDMA), cdmaOne; circuit switching + packet data', rate: '9.6 / 14.4 / 19.2 kbps', ex: 'GSM, IS-95 (cdmaOne)' },
  { g: '2.5G', era: '~2000s', tone: 'rose' as const, tech: 'Packet data on GSM slots', access: 'GPRS (packet over TDMA slots), EDGE (8-PSK)', rate: 'Up to ≈ 384 kbps', ex: 'GPRS, EDGE' },
  { g: '3G', era: '~2000s', tone: 'blue' as const, tech: 'Wideband CDMA; higher data rates', access: 'WCDMA, CDMA2000, UMTS; packet switching', rate: '100 kbps – 2 Mbps', ex: 'WCDMA, CDMA2000, UMTS' },
  { g: '4G', era: '~2010s', tone: 'green' as const, tech: 'All-IP mobile broadband', access: 'OFDMA (downlink), SC-FDMA (uplink), MIMO, carrier aggregation', rate: '~100 Mbps typical; ~1 Gbps (LTE-Advanced)', ex: 'LTE, LTE-Advanced' },
  { g: '5G', era: '~2020s', tone: 'purple' as const, tech: 'eMBB, URLLC, mMTC; massive MIMO, beamforming, mmWave', access: 'Flexible OFDMA, sub-6 GHz and mmWave, network slicing', rate: 'Up to ≈ 20 Gbps peak class', ex: '5G NR' },
]
const gens: LessonDef = {
  id: 'generations', module: 'Sharing & cellular', title: 'The generation ladder: 1G → 5G', minutes: 12, level: 'Exam',
  lede: 'Each generation added higher data rates, new services and a more efficient radio. Know the decade, the headline technology and the typical rate for each rung.',
  chips: [{ label: 'Generation', icon: 'tower' }, { label: 'Era', icon: 'clock' }, { label: 'Rate', icon: 'bars' }],
  legend: [{ color: '#2f86ce', label: 'data rate grows ↑' }],
  learn: ['Recite 1G–5G with decade and main technology', 'Quote typical data rates', 'Name the three 5G service classes'],
  terms: [['eMBB', 'Enhanced Mobile Broadband: very high data rates.'], ['URLLC', 'Ultra-Reliable Low-Latency Communications.'], ['mMTC', 'Massive Machine-Type Communications: huge numbers of IoT devices.'], ['MIMO', 'Multiple-input multiple-output antennas.'], ['LTE', 'Long Term Evolution (4G).']],
  steps: GEN.map((x, i) => ({
    title: x.g + ' (' + x.era + ')', tag: 'technique' as const, vals: [x.g, x.era, x.rate],
    body: <><p><strong>{x.tech}.</strong></p><p>Radio / access: {x.access}.</p><p>Typical data rate: <Hl>{x.rate}</Hl>.</p><p>Examples: {x.ex}.</p></>, changed: [`${x.g}: ${x.rate}`],
    ...(i === 5 ? {} : {}),
  })),
  scene: ({ step, t }) => (
    <g>
      <Tile x={0} y={110} a={250} tone="green" opacity={0.2} />
      {GEN.map((x, i) => {
        const h = 14 + i * 20
        const cx = -230 + i * 92
        return (
          <g key={x.g} opacity={i <= step ? 1 : 0.2}>
            <Block x={cx} y={70 - h} a={30} h={h} tone={x.tone} label={x.g} pulse={i === step ? (Math.sin(t * 5) + 1) / 2 : 0} />
            {i === step && <Pill x={cx} y={-130 + 0} text={x.rate} size={10} mono tone="warn" />}
            {i === step && <Rings x={cx} y={70 - h} t={t} maxR={40} count={2} />}
          </g>
        )
      })}
      <Link pts={[[-250, 120], [220, 120]]} arrow="end" /><Txt x={0} y={140} size={10} w={800}>time and data rate →</Txt>
    </g>
  ),
  Extras: () => (
    <>
      <Section kind="formula" n="2" title="Generation ladder: the table">
        <Table head={['Generation', 'Time period', 'Main technology', 'Typical data rate', 'Radio / networking', 'Examples']} rows={GEN.map((x) => [x.g, x.era, x.tech, x.rate, x.access, x.ex])} />
        <Callout kind="note">The three 5G service classes (exam question 10): <strong>eMBB</strong> (enhanced mobile broadband), <strong>URLLC</strong> (ultra-reliable low-latency communications), <strong>mMTC</strong> (massive machine-type communications). 5G features: massive MIMO, beamforming, sub-6 GHz and mmWave, network slicing.</Callout>
        <Tiles>
          <Card tone="b" title="Networking evolution"><ul><li>1G: circuit switching</li><li>2G: circuit (voice) + low-rate packet</li><li>3G: packet switching</li><li>4G: all-IP</li><li>5G: all-IP + network slicing</li></ul></Card>
          <Card tone="g" title="Radio technology"><ul><li>1G analog FDMA</li><li>2G GSM FDMA/TDMA; IS-95 CDMA</li><li>3G wideband CDMA</li><li>4G OFDMA/SC-FDMA, MIMO</li><li>5G massive MIMO, beamforming</li></ul></Card>
        </Tiles>
      </Section>
      <Section kind="check" n="3" title="Check yourself">
        <MCQ id="ge-1" q="Which generation first offered digital voice with low-rate data (GSM, IS-95)?" opts={['1G', '2G', '3G', '4G']} answer={1} why="2G: digital voice, ~9.6–14.4 kbps data." />
        <MCQ id="ge-2" q="LTE downlink uses which access technique?" opts={['FDMA', 'TDMA', 'CDMA', 'OFDMA']} answer={3} why="4G uses OFDMA (downlink) and SC-FDMA (uplink)." />
        <MCQ id="ge-3" q="Which is NOT a 5G service class?" opts={['eMBB', 'URLLC', 'mMTC', 'VoLTE-only']} answer={3} why="The 5G classes are eMBB, URLLC and mMTC." />
        <MCQ id="ge-4" q="GPRS and EDGE are called…" opts={['1G', '2.5G (packet data on GSM)', '4G', '5G']} answer={1} why="They add packet data to GSM: 2.5G (EDGE sometimes 2.75G)." />
      </Section>
      <Takeaways items={['1G analog voice (AMPS, NMT, TACS) · 2G digital GSM/IS-95 · 2.5G GPRS/EDGE · 3G WCDMA/CDMA2000/UMTS · 4G LTE (OFDMA, MIMO, all-IP) · 5G NR (eMBB, URLLC, mMTC; massive MIMO, mmWave).', 'Rates: 2G 9.6–14.4 kbps · 2.5G up to 384 kbps · 3G 100 kbps–2 Mbps · 4G ~100 Mbps (≈1 Gbps LTE-A) · 5G up to ~20 Gbps.']} />
    </>
  ),
}

export const E: LessonDef[] = [access, gsm, gsmArith, family, cellular, gens]
void Packet; void Hl; void Slider; void Card; void Tiles
