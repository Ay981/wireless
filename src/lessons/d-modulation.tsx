import { useMemo, useState } from 'react'
import { Block, Ico, Link, Pill, Rings, Txt, Waveform, type LessonDef } from '../ui/stage'
import { Callout, Gen, Hl, MCQ, Num, Play, Readouts, Section, Seg, Slider, Table, Takeaways, Tile as Card, Tiles, Worked } from '../ui/kit'
import { F, Tex } from '../ui/Tex'
import { Board } from './b-signals'
import { fmt, gauss, seeded } from '../lib/math'

const TAU = Math.PI * 2

/* =========================================================================
   Shared: digital waveform generators + constellation
   ========================================================================= */
export type Scheme = 'ask' | 'fsk' | 'bpsk' | 'qpsk' | '8psk' | '16qam' | '64qam'
const BITS: Record<Scheme, number> = { ask: 1, fsk: 1, bpsk: 1, qpsk: 2, '8psk': 3, '16qam': 4, '64qam': 6 }
const GRAY8 = ['000', '001', '011', '010', '110', '111', '101', '100'] // k·45°
const QPSK_MAP: Record<string, number> = { '00': 45, '01': 135, '11': 225, '10': 315 }
const GRAY4_LEVEL: Record<string, number> = { '00': -3, '01': -1, '11': 1, '10': 3 }
const GRAY8_LEVEL: Record<string, number> = { '000': -7, '001': -5, '011': -3, '010': -1, '110': 1, '111': 3, '101': 5, '100': 7 }

/** Per-symbol (I,Q) or phase for a bit group */
function symbolOf(s: Scheme, g: string): { I: number; Q: number; phase: number; amp: number; f?: number } {
  if (s === 'ask') return { I: g === '1' ? 1 : 0, Q: 0, phase: 0, amp: g === '1' ? 1 : 0 }
  if (s === 'fsk') return { I: 1, Q: 0, phase: 0, amp: 1, f: g === '1' ? 2 : 1 }
  if (s === 'bpsk') { const p = g === '1' ? 180 : 0; return { I: Math.cos((p * Math.PI) / 180), Q: Math.sin((p * Math.PI) / 180), phase: p, amp: 1 } }
  if (s === 'qpsk') { const p = QPSK_MAP[g]; return { I: Math.cos((p * Math.PI) / 180), Q: Math.sin((p * Math.PI) / 180), phase: p, amp: 1 } }
  if (s === '8psk') { const k = GRAY8.indexOf(g); const p = k * 45; return { I: Math.cos((p * Math.PI) / 180), Q: Math.sin((p * Math.PI) / 180), phase: p, amp: 1 } }
  if (s === '16qam') { const I = GRAY4_LEVEL[g.slice(0, 2)], Q = GRAY4_LEVEL[g.slice(2)]; return { I: I / 3, Q: Q / 3, phase: (Math.atan2(Q, I) * 180) / Math.PI, amp: Math.hypot(I, Q) / (3 * Math.SQRT2) } }
  const I = GRAY8_LEVEL[g.slice(0, 3)], Q = GRAY8_LEVEL[g.slice(3)]
  return { I: I / 7, Q: Q / 7, phase: (Math.atan2(Q, I) * 180) / Math.PI, amp: Math.hypot(I, Q) / (7 * Math.SQRT2) }
}
function groupBits(bits: string, s: Scheme): string[] {
  const k = BITS[s]
  const out: string[] = []
  for (let i = 0; i + k <= bits.length; i += k) out.push(bits.slice(i, i + k))
  return out
}
/** Sample the modulated carrier. x = time in symbol units. cyc = carrier cycles per symbol. */
function sampleMod(s: Scheme, groups: string[], x: number, cyc: number): number {
  const i = Math.min(groups.length - 1, Math.max(0, Math.floor(x)))
  const sym = symbolOf(s, groups[i])
  const local = x - i
  if (s === 'ask') return sym.amp * Math.sin(TAU * cyc * x)
  if (s === 'fsk') {
    let ph = 0
    for (let j = 0; j < i; j++) ph += TAU * cyc * (symbolOf('fsk', groups[j]).f ?? 1) * 0.75
    return Math.sin(ph + TAU * cyc * (sym.f ?? 1) * 0.75 * local)
  }
  if (s === 'bpsk' || s === 'qpsk' || s === '8psk') return Math.sin(TAU * cyc * x + (sym.phase * Math.PI) / 180)
  // QAM: s = I cos − Q sin ; scaled
  return (sym.I * Math.cos(TAU * cyc * x) - sym.Q * Math.sin(TAU * cyc * x)) * 0.8
}
function constellation(s: Scheme): { I: number; Q: number; label: string }[] {
  const out: { I: number; Q: number; label: string }[] = []
  const k = BITS[s]
  const n = 1 << k
  for (let v = 0; v < n; v++) {
    const g = v.toString(2).padStart(k, '0')
    const sym = symbolOf(s, g)
    if (s === 'ask') out.push({ I: sym.I, Q: 0, label: g })
    else if (s === 'fsk') out.push({ I: g === '1' ? 1 : -1, Q: 0, label: g })
    else out.push({ I: sym.I, Q: sym.Q, label: g })
  }
  return out
}

export function Constellation({ scheme, size = 220, highlight = -1, noise = 0, seed = 7, showLabels = true }: { scheme: Scheme; size?: number; highlight?: number; noise?: number; seed?: number; showLabels?: boolean }) {
  const pts = constellation(scheme)
  const R = size / 2 - 22
  const scale = scheme === '16qam' || scheme === '64qam' ? 1 : 1
  const rng = useMemo(() => seeded(seed), [seed])
  const cloud = useMemo(() => {
    if (!noise) return []
    const out: { x: number; y: number; ok: boolean }[] = []
    const r = seeded(seed)
    const per = Math.max(4, Math.floor(160 / pts.length))
    pts.forEach((p) => {
      for (let i = 0; i < per; i++) {
        const nx = p.I + gauss(r) * noise, ny = p.Q + gauss(r) * noise
        let best = 0, bd = 1e9
        pts.forEach((q, j) => { const d = (nx - q.I) ** 2 + (ny - q.Q) ** 2; if (d < bd) { bd = d; best = j } })
        out.push({ x: nx, y: ny, ok: pts[best] === p })
      }
    })
    return out
    // eslint-disable-next-line
  }, [scheme, noise, seed])
  void rng
  const span = scheme === 'ask' || scheme === 'fsk' ? 1.5 : 1.3
  const X = (v: number) => size / 2 + (v / span) * R * scale
  const Y = (v: number) => size / 2 - (v / span) * R * scale
  const errs = cloud.filter((c) => !c.ok).length
  return (
    <div>
      <svg viewBox={`0 0 ${size} ${size}`} className="viz" style={{ maxWidth: size }}>
        <rect x="1" y="1" width={size - 2} height={size - 2} rx="12" fill="var(--paper-2)" stroke="var(--line-strong)" />
        <path d={`M10 ${size / 2}H${size - 10}M${size / 2} 10V${size - 10}`} stroke="var(--muted-2)" strokeDasharray="3 4" />
        {(scheme === 'bpsk' || scheme === 'qpsk' || scheme === '8psk') && <circle cx={size / 2} cy={size / 2} r={R / span} fill="none" stroke="var(--line-strong)" strokeDasharray="3 4" />}
        {cloud.map((c, i) => <circle key={i} cx={X(c.x)} cy={Y(c.y)} r="1.7" fill={c.ok ? 'var(--wave-a)' : 'var(--bad)'} opacity=".75" />)}
        {pts.map((p, i) => (
          <g key={i}>
            <circle cx={X(p.I)} cy={Y(p.Q)} r={i === highlight ? 7 : 4.5} fill={i === highlight ? 'var(--rust)' : 'var(--green-2)'} stroke="var(--ink)" strokeWidth="1.5" />
            {showLabels && pts.length <= 16 && <text x={X(p.I)} y={Y(p.Q) - 9} textAnchor="middle" fontSize="8.5" fontWeight="700">{p.label}</text>}
          </g>
        ))}
        <text x={size - 8} y={size / 2 - 5} fontSize="9" textAnchor="end" className="muted">I</text>
        <text x={size / 2 + 5} y="16" fontSize="9" className="muted">Q</text>
      </svg>
      {noise > 0 && <div className="readout" style={{ marginTop: 6 }}><small>Symbol errors (sample)</small>{errs} / {cloud.length} = {fmt((100 * errs) / Math.max(1, cloud.length), 1)} %</div>}
    </div>
  )
}

/** Waveform + constellation lab with typed bits. */
export function DigitalLab({ scheme: s0 }: { scheme?: Scheme }) {
  const [scheme, setScheme] = useState<Scheme>(s0 ?? 'qpsk')
  const [raw, setRaw] = useState('10110010')
  const [tb, setTb] = useState(1)
  const k = BITS[scheme]
  const clean = raw.replace(/[^01]/g, '').slice(0, 24)
  const bits = clean.padEnd(Math.ceil(Math.max(clean.length, k) / k) * k, '0')
  const groups = groupBits(bits, scheme)
  const cyc = scheme === 'fsk' ? 2.2 : 3
  const W = 600, H = 150
  const d = Array.from({ length: 401 }, (_, i) => { const x = (i / 400) * groups.length; return `${i ? 'L' : 'M'}${(i / 400) * W},${H / 2 - sampleMod(scheme, groups, Math.min(groups.length - 1e-6, x), cyc) * 52}` }).join(' ')
  const Rs = 1 / tb
  return (
    <Play title="Digital modulation lab: type your own bits">
      <div className="row">
        {!s0 && <Seg value={scheme} onChange={setScheme} options={[{ v: 'ask', label: 'ASK' }, { v: 'fsk', label: 'FSK' }, { v: 'bpsk', label: 'BPSK' }, { v: 'qpsk', label: 'QPSK' }, { v: '8psk', label: '8-PSK' }, { v: '16qam', label: '16-QAM' }]} />}
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>Bits <input type="text" value={raw} onChange={(e) => setRaw(e.target.value)} aria-label="bit string" style={{ width: 200 }} /></label>
      </div>
      <div className="row" style={{ marginTop: 8 }}><Slider label="Symbol duration Ts (ms)" value={tb} min={0.25} max={4} step={0.25} onChange={setTb} /></div>
      <div className="canvas-wrap" style={{ marginTop: 10 }}>
        <svg className="viz" viewBox={`0 0 ${W} ${H}`}>
          {groups.map((g, i) => <g key={i}><rect x={(i / groups.length) * W} y="0" width={W / groups.length} height={H} fill={i % 2 ? 'transparent' : 'var(--line-soft)'} opacity=".6" /><text x={((i + 0.5) / groups.length) * W} y="12" textAnchor="middle" fontSize="10" fontWeight="800">{g}</text></g>)}
          <path d={`M0 ${H / 2}H${W}`} stroke="var(--muted-2)" strokeDasharray="4 4" /><path d={d} fill="none" stroke="var(--wave-a)" strokeWidth="2.2" />
        </svg>
      </div>
      <div className="row" style={{ alignItems: 'flex-start', marginTop: 10 }}>
        <Constellation scheme={scheme} size={210} />
        <div style={{ flex: 1, minWidth: 220 }}>
          <Readouts items={[['Bits per symbol k = log₂M', String(k)], ['Symbol rate Rs = 1/Ts', fmt(Rs, 2) + ' ksym/s'], ['Bit rate Rb = k·Rs', fmt(k * Rs, 2) + ' kbps'], ['Symbols sent', String(groups.length)]]} />
        </div>
      </div>
    </Play>
  )
}

/** Scene builder for digital lessons */
function digitalScene(scheme: Scheme, bitsStr: string, descr: (step: number) => string) {
  const k = BITS[scheme]
  const groups = groupBits(bitsStr, scheme)
  const cyc = scheme === 'fsk' ? 2.2 : 3
  const C = constellation(scheme)
  return ({ step, t }: { step: number; t: number; st: number }) => {
    const cur = Math.floor(t * 0.7) % groups.length
    const shown = step === 0 ? 0 : step === 1 ? groups.length : groups.length
    void shown
    const W = 300, L = -280
    const idx = (g: string) => C.findIndex((c) => c.label === g)
    return (
      <g>
        <Board x={-95} y={-20} w={380} h={230}>
          {/* bit row */}
          {groups.map((g, i) => (
            <g key={i}>
              <rect x={-190 + 28 + (i / groups.length) * (W - 26)} y={-96} width={(W - 26) / groups.length - 3} height={20} rx="4" fill={i === cur && step >= 2 ? '#e8834d' : 'var(--green-tile)'} stroke="#211e1b" strokeWidth="1.3" />
              <text x={-190 + 28 + ((i + 0.5) / groups.length) * (W - 26)} y={-82} textAnchor="middle" fontSize="11" fontWeight="800" fill="#211e1b">{g}</text>
            </g>
          ))}
          <Txt x={-190 + 6} y={-84} size={9} anchor="start" op={0.6}>bits</Txt>
          {/* carrier */}
          {step >= 1 && <Waveform x={-190 + 28} y={-34} w={W - 26} h={34} fn={(u) => Math.sin(TAU * cyc * groups.length * u - t * 5)} color="var(--wave-b)" sw={1.6} />}
          {step >= 1 && <Txt x={-190 + 6} y={-30} size={9} anchor="start" op={0.6}>carrier</Txt>}
          {/* modulated */}
          {step >= 2 && <Waveform x={-190 + 28} y={44} w={W - 26} h={72} fn={(u) => sampleMod(scheme, groups, Math.min(groups.length - 1e-6, u * groups.length), cyc)} color="var(--wave-a)" sw={2.4} samples={300} />}
          {step >= 2 && <Txt x={-190 + 6} y={50} size={9} anchor="start" op={0.6}>sent</Txt>}
          {step >= 2 && <path d={`M${-190 + 28 + (cur / groups.length) * (W - 26)},-100 v200 M${-190 + 28 + ((cur + 1) / groups.length) * (W - 26)},-100 v200`} stroke="#d0683a" strokeWidth="1.6" strokeDasharray="4 4" />}
        </Board>
        <g transform="translate(190 -20)">
          <rect x="-95" y="-110" width="190" height="220" rx="12" fill="var(--pill-bg)" stroke="#211e1b" strokeWidth="1.8" />
          <Txt x={0} y={-92} size={10.5} w={800}>constellation</Txt>
          <path d="M-85,0 H85 M0,-85 V85" stroke="#8b847a" strokeDasharray="3 4" />
          {(scheme === 'bpsk' || scheme === 'qpsk' || scheme === '8psk') && <circle r="62" fill="none" stroke="#c6bbac" strokeDasharray="3 4" />}
          {C.map((c, i) => {
            const sp = scheme === 'ask' || scheme === 'fsk' ? 1.5 : 1.3
            const active = step >= 3 && i === idx(groups[cur])
            return (
              <g key={i}>
                <circle cx={(c.I / sp) * 70} cy={-(c.Q / sp) * 70} r={active ? 8 : 5} fill={active ? '#e8834d' : '#b2d491'} stroke="#211e1b" strokeWidth="1.6" />
                {C.length <= 16 && <text x={(c.I / sp) * 70} y={-(c.Q / sp) * 70 - 9} textAnchor="middle" fontSize="9" fontWeight="800" fill="#211e1b">{c.label}</text>}
              </g>
            )
          })}
        </g>
        <Pill x={0} y={128} text={descr(step)} mono size={10.5} tone="violet" />
        <Txt x={L + 0} y={0} size={0}>{k}</Txt>
      </g>
    )
  }
}

/** Analog scene builder (AM / FM / PM) */
type AKind = 'am' | 'fm' | 'pm'
function analogSignals(kind: AKind, t: number, mu: number, beta: number) {
  const fmCyc = 2, fcCyc = 22
  const m = (u: number) => Math.cos(TAU * fmCyc * u - t * 1.5)
  const carrier = (u: number) => Math.sin(TAU * fcCyc * u - t * 6)
  let mod: (u: number) => number
  if (kind === 'am') mod = (u) => (1 + mu * m(u)) / (1 + mu) * Math.sin(TAU * fcCyc * u - t * 6)
  else if (kind === 'fm') mod = (u) => Math.sin(TAU * fcCyc * u - t * 6 + beta * Math.sin(TAU * fmCyc * u - t * 1.5) * 1.0)
  else mod = (u) => Math.sin(TAU * fcCyc * u - t * 6 + (beta * 0.35) * m(u))
  return { m, carrier, mod }
}
function analogScene(kind: AKind, labels: string[]) {
  return ({ step, t }: { step: number; t: number; st: number }) => {
    const mu = step === 4 ? 0.2 + 0.7 * (Math.sin(t * 0.8) + 1) / 2 : 0.5
    const beta = kind === 'fm' ? (step === 4 ? 1.5 + 3 * (Math.sin(t * 0.8) + 1) / 2 : 3.2) : 3
    const { m, carrier, mod } = analogSignals(kind, t, mu, beta)
    const x = -215, w = 430
    const rows = [-95, -25, 55]
    return (
      <g>
        <Board x={0} y={-8} w={500} h={290}>
          {[0, 1, 2].map((i) => <g key={i}><path d={`M${x + 10},${rows[i] + 8} H${x + w}`} stroke="#c6bbac" strokeDasharray="3 4" /></g>)}
          {step >= 1 && <><Waveform x={x + 14} y={rows[0] + 8} w={w - 20} h={44} fn={m} color="var(--wave-b)" sw={2.6} /><Txt x={x + 2} y={rows[0] - 22} size={10} anchor="start" w={800}>{labels[0]}</Txt></>}
          {step >= 2 && <><Waveform x={x + 14} y={rows[1] + 8} w={w - 20} h={44} fn={carrier} color="var(--wave-d)" sw={1.5} samples={400} /><Txt x={x + 2} y={rows[1] - 22} size={10} anchor="start" w={800}>{labels[1]}</Txt></>}
          {step >= 3 && <><Waveform x={x + 14} y={rows[2] + 8} w={w - 20} h={44} fn={mod} color="var(--wave-a)" sw={2} samples={500} />
            {kind === 'am' && <><Waveform x={x + 14} y={rows[2] + 8} w={w - 20} h={44} fn={(u) => (1 + mu * m(u)) / (1 + mu)} color="var(--rust)" sw={1.6} /><Waveform x={x + 14} y={rows[2] + 8} w={w - 20} h={44} fn={(u) => -(1 + mu * m(u)) / (1 + mu)} color="var(--rust)" sw={1.6} /></>}
            <Txt x={x + 2} y={rows[2] - 22} size={10} anchor="start" w={800}>{labels[2]}</Txt></>}
        </Board>
        {step === 0 && <><Block x={-170} y={-70} a={30} h={14} tone="orange" icon="mic" /><Block x={0} y={-70} a={30} h={14} tone="purple" icon="wave" label="modulator" labelSize={9} /><Block x={170} y={-70} a={30} h={14} tone="blue" icon="tower" /><Link pts={[[-135, -56], [-34, -56]]} /><Link pts={[[35, -56], [134, -56]]} /></>}
        {step === 0 && <Pill x={0} y={90} text={labels[3]} tone="violet" />}
      </g>
    )
  }
}

/* =========================================================================
   D1  Why modulate / the carrier equation
   ========================================================================= */
const carrier: LessonDef = {
  id: 'carrier', module: 'Modulation', title: 'Modulation: the carrier equation', minutes: 9, level: 'Core',
  lede: 'A modulator takes a slow message and a fast carrier and varies one property of the carrier in step with the message. Three properties, three families: AM, FM, PM.',
  chips: [{ label: 'Varied', icon: 'wave' }, { label: 'Family', icon: 'grid' }, { label: 'Constant', icon: 'lock' }],
  legend: [{ color: '#d0683a', label: 'message' }, { color: '#2f86ce', label: 'modulated carrier' }],
  learn: ['Write the carrier equation', 'Name what AM, FM and PM each vary', 'Say why a carrier is used'],
  formulas: [{ label: 'Carrier', tex: 's_c(t)=S_0\\sin(2\\pi f_c t+\\phi_0)' }, { label: 'AM', tex: 's_{AM}(t)=[S_0+k_a m(t)]\\sin(2\\pi f_c t+\\phi_0)' }, { label: 'FM', tex: 's_{FM}(t)=S_0\\sin\\!\\Big[2\\pi f_c t+2\\pi k_f\\!\\int_0^t m(\\tau)d\\tau+\\phi_0\\Big]' }, { label: 'PM', tex: 's_{PM}(t)=S_0\\sin[2\\pi f_c t+\\phi_0+k_p m(t)]' }],
  terms: [['Message m(t)', 'The baseband information signal.'], ['Carrier', 'A high-frequency sinusoid that carries the message.'], ['S₀', 'Carrier peak amplitude (V).'], ['f_c', 'Carrier frequency (Hz).'], ['φ₀', 'Initial phase at t = 0.']],
  steps: [
    { title: 'A message and a carrier', tag: 'idea', vals: ['—', '—', '—'], body: <><p>The <strong>information (baseband) signal</strong> m(t), such as voice at 0.1–8 kHz or music to 16 kHz, is slow. The <strong>carrier</strong> is a fast sinusoid:</p><p style={{ textAlign: 'center' }}><Tex m="s_c(t)=S_0\sin(2\pi f_c t+\phi_0)" /></p><p>S₀ = peak amplitude, f_c = carrier frequency, φ₀ = initial phase.</p></>, changed: ['Two ingredients'] },
    { title: 'Vary the amplitude → AM', tag: 'technique', vals: ['Amplitude S₀', 'AM', 'f_c, φ'], body: <><p><Hl>Amplitude Modulation</Hl>: S₀ changes with m(t); frequency and phase stay constant.</p><p><Tex m="s_{AM}=[S_0+k_a m(t)]\sin(2\pi f_c t+\phi_0)" /></p></>, changed: ['The envelope follows the message'] },
    { title: 'Vary the frequency → FM', tag: 'technique', vals: ['Frequency f', 'FM', 'S₀'], body: <><p><Hl>Frequency Modulation</Hl>: the instantaneous frequency moves with m(t); amplitude stays constant.</p><p><Tex m="s_{FM}=S_0\sin\!\big[2\pi f_c t+2\pi k_f\!\int m\,d\tau+\phi_0\big]" /></p></>, changed: ['Compressed and stretched cycles'] },
    { title: 'Vary the phase → PM', tag: 'technique', vals: ['Phase φ', 'PM', 'S₀, f_c'], body: <><p><Hl>Phase Modulation</Hl>: the instantaneous phase moves with m(t); amplitude stays constant. FM and PM are closely related (FM is the integral of PM’s message).</p><p><Tex m="s_{PM}=S_0\sin[2\pi f_c t+\phi_0+k_p m(t)]" /></p></>, changed: ['Phase shifts with the message'] },
    { title: 'Why bother?', tag: 'solution', vals: ['all three', 'any', '—'], body: <><p>Modulation: (1) uses a high-frequency carrier that <strong>radiates efficiently</strong> from a small antenna; (2) lets the signal occupy an <strong>assigned band</strong>; (3) makes wireless transmission practical for mobile devices.</p><p>Analogy: the message is a letter; the carrier is the coloured envelope the postal system knows how to carry.</p></>, changed: ['Antenna, band, sharing'] },
  ],
  scene: ({ step, t }) => {
    const m = (u: number) => Math.cos(TAU * 2 * u - t * 1.5)
    const c = (u: number) => Math.sin(TAU * 20 * u - t * 6)
    const x = -215, w = 430
    const fn = [null, (u: number) => (1 + 0.5 * m(u)) / 1.5 * c(u), (u: number) => Math.sin(TAU * 20 * u - t * 6 + 3 * Math.sin(TAU * 2 * u - t * 1.5)), (u: number) => Math.sin(TAU * 20 * u - t * 6 + 1.1 * m(u)), null][step]
    return (
      <g>
        <Board x={0} y={-8} w={500} h={250}>
          <Waveform x={x + 14} y={-80} w={w - 20} h={40} fn={m} color="var(--wave-b)" sw={2.6} /><Txt x={x + 2} y={-108} size={10} anchor="start" w={800}>message m(t): slow</Txt>
          <Waveform x={x + 14} y={-12} w={w - 20} h={40} fn={c} color="var(--wave-d)" sw={1.5} samples={400} /><Txt x={x + 2} y={-40} size={10} anchor="start" w={800}>carrier: fast</Txt>
          {fn && <><Waveform x={x + 14} y={64} w={w - 20} h={44} fn={fn} color="var(--wave-a)" sw={2} samples={500} /><Txt x={x + 2} y={34} size={10} anchor="start" w={800}>{['', 'AM: amplitude varies', 'FM: frequency varies', 'PM: phase varies'][step]}</Txt></>}
        </Board>
        {step === 4 && <><Ico name="tower" x={-120} y={-148} size={26} /><Pill x={20} y={-148} text="small antenna · assigned band · many users" size={10} tone="good" /></>}
      </g>
    )
  },
  Extras: () => (
    <>
      <Section kind="formula" n="2" title="The three families side by side">
        <Table head={['Family', 'What varies', 'Equation', 'Constant']} rows={[
          ['AM', 'Peak amplitude (envelope)', 's_AM = [S₀ + k_a m(t)] sin(2πf_c t + φ₀)', 'frequency, phase'],
          ['FM', 'Instantaneous frequency', 's_FM = S₀ sin[2πf_c t + 2πk_f ∫m dτ + φ₀]', 'amplitude'],
          ['PM', 'Instantaneous phase', 's_PM = S₀ sin[2πf_c t + φ₀ + k_p m(t)]', 'amplitude'],
        ]} />
        <Callout kind="exam">AM, FM and PM each vary one property of the carrier: <strong>amplitude, frequency, phase</strong>. AM keeps frequency and phase constant; FM and PM keep amplitude constant.</Callout>
      </Section>
      <Section kind="check" n="3" title="Check yourself">
        <MCQ id="ca-1" q="In FM, which carrier property is constant?" opts={['Frequency', 'Phase', 'Amplitude', 'None']} answer={2} why="FM and PM keep amplitude constant; only the instantaneous frequency/phase moves with m(t)." />
        <MCQ id="ca-2" q="Which statement about the carrier is true?" opts={['It carries the information as its own slow variation', 'It is a high-frequency sinusoid whose amplitude, frequency or phase is varied by the message', 'It has the same frequency as the message', 'It is only used in cables']} answer={1} why="The message modifies the carrier’s amplitude (AM), frequency (FM) or phase (PM)." />
      </Section>
      <Takeaways items={['Carrier: s_c = S₀ sin(2πf_c t + φ₀).', 'AM varies S₀; FM varies frequency; PM varies phase.', 'Modulation lets small antennas radiate efficiently, places the signal in an assigned band, and lets many users share the medium.']} />
    </>
  ),
}

/* =========================================================================
   D2  AM
   ========================================================================= */
const am: LessonDef = {
  id: 'am', module: 'Modulation', title: 'Amplitude Modulation (AM)', minutes: 16, level: 'Exam',
  lede: 'The message shapes the carrier’s height. Learn the equation, the modulation index μ, the envelope, and the spectrum: a carrier plus two sidebands.',
  chips: [{ label: 'Index μ', icon: 'bars' }, { label: 'Envelope', icon: 'wave' }, { label: 'Bandwidth', icon: 'scale' }],
  legend: [{ color: '#d0683a', label: 'message / envelope' }, { color: '#2f86ce', label: 'AM signal' }],
  learn: ['Write and read the AM equation', 'Compute μ, A_max and A_min', 'Draw the AM spectrum and find bandwidth B = 2f_m'],
  formulas: [{ label: 'AM signal', tex: 's_{AM}(t)=S_0[1+\\mu\\,m(t)]\\sin(2\\pi f_c t)' }, { label: 'Modulation index', tex: '\\mu=\\dfrac{k_aA_m}{S_0}=\\dfrac{A_{max}-A_{min}}{A_{max}+A_{min}}' }, { label: 'Envelope', tex: 'A(t)=S_0[1+\\mu\\,m(t)]' }, { label: 'Sidebands & bandwidth', tex: 'f_{LSB}=f_c-f_m,\\; f_{USB}=f_c+f_m,\\; B=2f_m' }],
  terms: [['Modulation index μ', 'Depth of modulation, 0 ≤ μ ≤ 1 for distortion-free AM.'], ['Envelope', 'The outline traced by the peaks of the AM wave; it follows the message.'], ['Sideband', 'Frequency components at f_c ± f_m.'], ['k_a', 'Amplitude sensitivity (V per normalised message unit).']],
  steps: [
    { title: 'The idea', tag: 'idea', vals: ['—', '—', '—'], body: <><p>In AM the <strong>amplitude</strong> of a high-frequency carrier is varied in proportion to the message; frequency and phase stay constant.</p><p><Tex m="s_{AM}(t)=[S_0+k_a m(t)]\sin(2\pi f_c t+\phi_0)" /></p></>, changed: ['Message → modulator → carrier'] },
    { title: 'Message', tag: 'technique', vals: ['—', 'm = cos(2000πt)', 'f_m = 1 kHz'], body: <><p>Example message: <Tex m="m(t)=\cos(2\pi f_m t)" /> with f_m = 1 kHz, a peak value of 1 (normalised).</p></>, changed: ['A 1 kHz tone'] },
    { title: 'Carrier', tag: 'technique', vals: ['—', 'S₀ = 10 V', 'f_c = 100 kHz'], body: <><p>Carrier: S₀ = 10 V peak, f_c = 100 kHz. Much faster than the message, so the picture shows it compressed (about 11 carrier cycles per message cycle in the real numbers, 100 in total).</p></>, changed: ['A fast 100 kHz carrier'] },
    { title: 'The AM signal', tag: 'technique', vals: ['μ = 0.5', '15 V / 5 V', '—'], body: <><p>Substitute: s_AM = 10[1 + 0.5 cos(2000πt)] sin(2π·100 000 t). The <strong>envelope</strong> A(t) = 10[1 + 0.5 cos(2000πt)] swings between A_max = 15 V and A_min = 5 V.</p></>, changed: ['Envelope drawn in orange'] },
    { title: 'Modulation index', tag: 'formula', vals: ['μ = 0.5 (animated)', 'A_max, A_min', '—'], body: <><p><Hl>μ = k_a A_m / S₀ = (A_max − A_min)/(A_max + A_min)</Hl>. Here μ = (15−5)/(15+5) = 0.5 = 50 %. For distortion-free AM keep 0 ≤ μ ≤ 1; above 1 you get over-modulation.</p><p>Watch μ slide and the envelope deepen.</p></>, changed: ['μ controls the depth'] },
    { title: 'Spectrum', tag: 'technique', vals: ['μ = 0.5', 'USB/LSB 2.5 V', 'B = 2 kHz'], body: <><p>AM contains three components: the carrier (10 V at 100 kHz) and two sidebands at f_c ± f_m (99 kHz and 101 kHz), each μS₀/2 = <strong>2.5 V</strong>. Bandwidth <Hl>B = 2 f_m = 2 kHz</Hl>.</p><p><Tex m="s_{AM}=10\sin(2\pi\,100\text{k}\,t)+2.5\sin(2\pi\,101\text{k}\,t)+2.5\sin(2\pi\,99\text{k}\,t)" /></p></>, changed: ['Carrier + two sidebands'] },
    { title: 'Recovering the message', tag: 'solution', vals: ['—', '—', 'm̂(t) ≈ m(t)'], body: <><p>An <strong>envelope detector</strong> at the receiver follows the outline of the AM wave and recovers m̂(t) ≈ m(t). AM is simple and widely used, but sensitive to noise because noise adds to the amplitude.</p></>, changed: ['Demodulator output'] },
  ],
  scene: (c) => {
    if (c.step === 5) {
      const bars: [string, number, number][] = [['99 kHz\nLSB', 99, 2.5], ['100 kHz\ncarrier', 100, 10], ['101 kHz\nUSB', 101, 2.5]]
      return (
        <g>
          <Board x={0} y={-8} w={500} h={290}>
            <path d="M-205,95 H215" stroke="#211e1b" strokeWidth="2" markerEnd="url(#arrow)" />
            <path d="M-205,95 V-120" stroke="#211e1b" strokeWidth="2" markerEnd="url(#arrow)" />
            {bars.map(([l, f, v]) => { const x = (f - 100) * 110; const h = v * 18; return (
              <g key={l}><path d={`M${x},95 V${95 - h}`} stroke="#c0392b" strokeWidth="5" strokeLinecap="round" /><circle cx={x} cy={95 - h} r="4" fill="#c0392b" /><Txt x={x} y={80 - h - 4} size={11} w={800}>{v + ' V'}</Txt><Txt x={x} y={112} size={10} w={700}>{l.split('\n')[0]}</Txt><Txt x={x} y={125} size={9.5} w={700} op={0.7}>{l.split('\n')[1]}</Txt></g>
            ) })}
            <path d="M-110,-48 H110" stroke="#211e1b" strokeWidth="1.8" markerStart="url(#arrow)" markerEnd="url(#arrow)" /><Pill x={0} y={-68} text="B = 2 f_m = 2 kHz" mono tone="info" />
            <Txt x={-60} y={-110} size={10} anchor="end" op={0.7}>amplitude</Txt><Txt x={205} y={86} size={10} anchor="end" op={0.7}>f (kHz)</Txt>
          </Board>
        </g>
      )
    }
    return analogScene('am', ['message m(t) = cos(2π·1 kHz·t)', 'carrier 10 V, 100 kHz', 'AM signal (orange = envelope)', 'amplitude varies with the message'])(c)
  },
  Extras: () => {
    const [mu, setMu] = useState(0.5)
    const [fm, setFm] = useState(1)
    const S0 = 10
    const W = 600, H = 190
    const d = (sign: number) => Array.from({ length: 401 }, (_, i) => { const u = i / 400; return `${i ? 'L' : 'M'}${u * W},${H / 2 - sign * S0 * (1 + mu * Math.cos(TAU * 2 * u)) * 4.2}` }).join(' ')
    const w = Array.from({ length: 1201 }, (_, i) => { const u = i / 1200; return `${i ? 'L' : 'M'}${u * W},${H / 2 - S0 * (1 + mu * Math.cos(TAU * 2 * u)) * Math.sin(TAU * 40 * u) * 4.2}` }).join(' ')
    const Amax = S0 * (1 + mu), Amin = S0 * (1 - mu)
    return (
      <>
        <Section kind="play" n="2" title="Play: the modulation index">
          <Play title="s(t) = 10 [1 + μ cos(2π f_m t)] sin(2π f_c t)">
            <div className="canvas-wrap"><svg className="viz" viewBox={`0 0 ${W} ${H}`}><path d={`M0 ${H / 2}H${W}`} stroke="var(--muted-2)" strokeDasharray="4 4" /><path d={w} fill="none" stroke="var(--wave-a)" strokeWidth="1.4" /><path d={d(1)} fill="none" stroke="var(--rust)" strokeWidth="2.2" /><path d={d(-1)} fill="none" stroke="var(--rust)" strokeWidth="2.2" /></svg></div>
            <div className="row"><Slider label="Modulation index μ" value={mu} min={0} max={1.4} step={0.05} onChange={setMu} show={(v) => v.toFixed(2) + (v > 1 ? '  (over-modulated!)' : '')} /><Slider label="Message frequency f_m (kHz)" value={fm} min={0.5} max={5} step={0.5} onChange={setFm} /></div>
            <Readouts items={[['A_max = S₀(1+μ)', fmt(Amax, 2) + ' V'], ['A_min = S₀(1−μ)', fmt(Math.max(Amin, 0), 2) + ' V'], ['μ = (Amax−Amin)/(Amax+Amin)', fmt((Amax - Amin) / (Amax + Amin), 2)], ['Sideband voltage μS₀/2', fmt((mu * S0) / 2, 2) + ' V'], ['Bandwidth 2f_m', 2 * fm + ' kHz']]} />
            {mu > 1 && <div className="fb no">Over-modulation: the envelope crosses zero and the shape no longer matches the message, so an envelope detector gives a distorted output.</div>}
          </Play>
        </Section>
        <Section kind="formula" n="3" title="Equations and parameters">
          <F m="s_{AM}(t)=[S_0+k_a m(t)]\sin(2\pi f_c t+\phi_0)" big />
          <Table head={['Symbol', 'Meaning', 'Value in the example']} rows={[['S₀', 'Unmodulated carrier peak amplitude', '10 V'], ['k_a', 'Amplitude sensitivity (V per normalised message unit)', '5 V'], ['m(t)', 'Normalised message (peak 1)', 'cos(2000πt)'], ['f_c', 'Carrier frequency', '100 kHz'], ['f_m', 'Message frequency', '1 kHz'], ['μ', 'Modulation index = k_aA_m/S₀', '0.5 (50 %)'], ['A_max, A_min', 'Envelope extremes S₀(1±μ)', '15 V, 5 V'], ['B', 'Bandwidth 2f_m', '2 kHz']]} />
          <Callout kind="trap">A_max and A_min are <strong>envelope amplitudes</strong>, not the carrier amplitude. k_a (5 V) and μ (0.5) are different quantities: μ is dimensionless, k_a has volts. μ = k_a·A_m / S₀ = 5×1/10.</Callout>
        </Section>
        <Section kind="worked" n="4" title="Derivation: from the general form to the numbers">
          <Worked title="m(t) = cos(2000πt), S₀ = 10 V, k_a = 5 V, f_c = 100 kHz" steps={[<>General: s = [S₀ + k_a m(t)] sin(2πf_c t)</>, <>Substitute: s = [10 + 5 cos(2000πt)] sin(200000πt)</>, <>Factor out S₀: s = 10[1 + (5/10) cos(2000πt)] sin(200000πt)</>, <>Identify μ = k_aA_m/S₀ = 0.5 = 50 %</>, <>Envelope A(t) = 10[1 + 0.5 cos(2000πt)] ⇒ A_max = 15 V, A_min = 5 V</>, <>Check: μ = (15−5)/(15+5) = 0.5 ✓</>]} answer="s_AM(t) = 10[1 + 0.5cos(2000πt)] sin(200000πt); carrier 10 V, sidebands 2.5 V at 99 and 101 kHz; B = 2 kHz" />
        </Section>
        <Section kind="check" n="5" title="Exercises">
          <Gen id="am-g" gen={(r) => ({ S0: [8, 10, 12, 20][Math.floor(r() * 4)], mu: [0.25, 0.4, 0.5, 0.6, 0.8][Math.floor(r() * 5)] })} render={(g) => (
            <Num id={`am-1-${g.S0}-${g.mu}`} q={<>An AM carrier has S₀ = {g.S0} V and μ = {g.mu}. What is A_max (V)?</>} answer={g.S0 * (1 + g.mu)} abs={0.02} unit="V" solution={<><Tex m={`A_{max}=S_0(1+\\mu)=${g.S0}(1+${g.mu})=${fmt(g.S0 * (1 + g.mu), 2)}\\,\\text{V}`} /></>} />
          )} />
          <Num id="am-2" q="An AM envelope has A_max = 15 V and A_min = 5 V. What is μ?" answer={0.5} abs={0.01} solution={<><Tex m="\mu=(15-5)/(15+5)=0.5" /></>} />
          <Num id="am-3" q="A 4 kHz tone modulates a 600 kHz carrier. What is the AM bandwidth in kHz?" answer={8} abs={0.01} unit="kHz" hint="B = 2 f_m." solution={<>B = 2 × 4 = 8 kHz (sidebands at 596 and 604 kHz).</>} />
          <Num id="am-4" q="S₀ = 10 V, μ = 0.5. What is the peak voltage of EACH sideband?" answer={2.5} abs={0.01} unit="V" solution={<><Tex m="\mu S_0/2=0.5\times10/2=2.5\,\text{V}" /></>} />
          <MCQ id="am-5" q="Which component carries the information in AM?" opts={['The carrier alone', 'The sidebands at f_c ± f_m', 'The DC level', 'Only the upper harmonics']} answer={1} why="The carrier carries no information; the two sidebands do. The carrier is needed by simple envelope detectors." />
        </Section>
        <Takeaways items={['s_AM = [S₀ + k_a m(t)] sin(2πf_c t) = S₀[1 + μ m(t)] sin(2πf_c t).', 'μ = k_aA_m/S₀ = (A_max − A_min)/(A_max + A_min); keep 0 ≤ μ ≤ 1.', 'Envelope A(t) = S₀[1+μ m(t)]. Example: S₀ = 10, μ = 0.5 → 15 V / 5 V.', 'Spectrum: carrier at f_c, sidebands at f_c ± f_m with μS₀/2 each; bandwidth B = 2 f_m.', 'Demodulate with an envelope detector.']} />
      </>
    )
  },
}

/* =========================================================================
   D3  FM
   ========================================================================= */
const fmL: LessonDef = {
  id: 'fm', module: 'Modulation', title: 'Frequency Modulation (FM)', minutes: 14, level: 'Exam',
  lede: 'In FM the message moves the carrier’s frequency while its amplitude stays fixed. Learn frequency deviation Δf, the index β = Δf/f_m and Carson’s rule for bandwidth.',
  chips: [{ label: 'Deviation Δf', icon: 'wave' }, { label: 'Index β', icon: 'bars' }, { label: 'Bandwidth', icon: 'scale' }],
  legend: [{ color: '#d0683a', label: 'message' }, { color: '#2f86ce', label: 'FM signal' }],
  learn: ['Say how the instantaneous frequency follows m(t)', 'Compute Δf, β, f_max, f_min', 'Estimate bandwidth with Carson’s rule'],
  formulas: [{ label: 'FM signal', tex: 's_{FM}=S_0\\sin\\!\\Big[2\\pi f_ct+2\\pi k_f\\!\\int_0^tm(\\tau)d\\tau+\\phi_0\\Big]' }, { label: 'Instantaneous frequency', tex: 'f_i(t)=f_c+k_f\\,m(t)' }, { label: 'Deviation & index', tex: '\\Delta f=k_fA_m,\\quad \\beta=\\dfrac{\\Delta f}{f_m}' }, { label: 'Carson’s rule', tex: 'B\\approx2(\\Delta f+f_m)' }],
  terms: [['k_f', 'Frequency sensitivity (Hz per unit of message).'], ['Δf', 'Peak frequency deviation from the carrier.'], ['β', 'FM modulation index: deviation relative to message frequency.'], ['Carson’s rule', 'Rule-of-thumb for FM bandwidth.']],
  steps: [
    { title: 'The idea', tag: 'idea', vals: ['—', '—', '—'], body: <><p>In FM the <strong>instantaneous frequency</strong> varies in proportion to the message m(t), while amplitude stays constant. Positive m(t) squeezes the cycles together (higher frequency); negative m(t) stretches them (lower).</p></>, changed: ['Constant-amplitude carrier'] },
    { title: 'Message', tag: 'technique', vals: ['—', 'm = cos(2π·1 kHz·t)', '—'], body: <><p>Example: m(t) = cos(2π f_m t), f_m = 1 kHz, normalised to peak 1.</p></>, changed: ['1 kHz message'] },
    { title: 'Carrier', tag: 'technique', vals: ['—', 'S₀ = 10 V', 'f_c = 100 kHz'], body: <><p>Carrier: S₀ = 10 V, f_c = 100 kHz, amplitude constant.</p></>, changed: ['Carrier'] },
    { title: 'The FM signal', tag: 'technique', vals: ['Δf = 5 kHz', 'β = 5', 'f_i = f_c + k_f m'], body: <><p>The frequency swings above and below f_c. The instantaneous frequency is f_i(t) = f_c + k_f m(t). With Δf = k_f A_m = 5 kHz it ranges from f_min = 95 kHz to f_max = 105 kHz.</p><p><Tex m="s_{FM}=10\sin\!\big[2\pi\,100\text{k}\,t+5\sin(2\pi\,1\text{k}\,t)\big]" /></p></>, changed: ['Frequency swings 95–105 kHz'] },
    { title: 'Index and deviation', tag: 'formula', vals: ['Δf = 5 kHz (animated)', 'β = Δf/f_m = 5', '—'], body: <><p><Hl>Δf = k_f A_m</Hl> is the peak deviation. The modulation index <Hl>β = Δf / f_m</Hl> = 5 kHz / 1 kHz = 5. Larger Δf means a wider swing and a wider spectrum.</p></>, changed: ['β = 5'] },
    { title: 'Spectrum & Carson’s rule', tag: 'technique', vals: ['Δf = 5 kHz', 'β = 5', 'B ≈ 12 kHz'], body: <><p>FM produces a carrier plus <strong>many sidebands</strong> at f_c ± n f_m (amplitudes given by Bessel functions J_n(β)). In practice: <Hl>B ≈ 2(Δf + f_m)</Hl> = 2(5 + 1) = <strong>12 kHz</strong>, far wider than AM’s 2 kHz.</p></>, changed: ['Wide spectrum of sidebands'] },
    { title: 'Demodulation', tag: 'solution', vals: ['—', '—', 'm̂ ≈ m'], body: <><p>A <strong>frequency discriminator</strong> or a <strong>phase-locked loop (PLL)</strong> converts frequency variation back to voltage and recovers m̂(t) ≈ m(t). Constant amplitude makes FM much more noise-resistant than AM, at the cost of bandwidth.</p></>, changed: ['Discriminator / PLL'] },
  ],
  scene: (c) => {
    if (c.step === 5) {
      const bes = [0.18, 0.33, 0.05, 0.36, 0.39, 0.26, 0.13, 0.05, 0.02]
      return (
        <g>
          <Board x={0} y={-8} w={500} h={290}>
            <path d="M-205,95 H215" stroke="#211e1b" strokeWidth="2" markerEnd="url(#arrow)" /><path d="M-205,95 V-120" stroke="#211e1b" strokeWidth="2" markerEnd="url(#arrow)" />
            {Array.from({ length: 13 }, (_, i) => i - 6).map((n) => { const a = Math.abs([0.18, 0.33, 0.05, 0.36, 0.39, 0.26, 0.13][Math.abs(n)] ?? 0.04); const x = n * 30; const h = (n === 0 ? 0.18 : a) * 230; return <g key={n}><path d={`M${x},95 V${95 - h}`} stroke={n === 0 ? '#c0392b' : '#2f86ce'} strokeWidth="5" strokeLinecap="round" /><Txt x={x} y={112} size={9} w={700}>{n === 0 ? 'f_c' : (n > 0 ? '+' : '') + n}</Txt></g> })}
            <path d="M-175,-60 H175" stroke="#211e1b" strokeWidth="1.8" markerStart="url(#arrow)" markerEnd="url(#arrow)" /><Pill x={0} y={-82} text="B ≈ 2(Δf + f_m) = 12 kHz" mono tone="info" />
            <Txt x={205} y={86} size={10} anchor="end" op={0.7}>f_c ± n·f_m</Txt>
            {bes.length === 0 && null}
          </Board>
        </g>
      )
    }
    return analogScene('fm', ['message m(t)', 'carrier (constant amplitude)', 'FM: frequency follows m(t)', 'frequency varies with the message'])(c)
  },
  Extras: () => {
    const [df, setDf] = useState(5)
    const [fmk, setFmk] = useState(1)
    const fc = 100
    const beta = df / fmk
    const W = 600, H = 150
    const w = Array.from({ length: 1201 }, (_, i) => { const u = i / 1200; return `${i ? 'L' : 'M'}${u * W},${H / 2 - Math.sin(TAU * 30 * u + Math.min(10, beta) * 1.4 * Math.sin(TAU * 2 * u)) * 52}` }).join(' ')
    return (
      <>
        <Section kind="play" n="2" title="Play: deviation and index">
          <Play title="s(t) = S₀ sin[2πf_c t + β sin(2πf_m t)]">
            <div className="canvas-wrap"><svg className="viz" viewBox={`0 0 ${W} ${H}`}><path d={`M0 ${H / 2}H${W}`} stroke="var(--muted-2)" strokeDasharray="4 4" /><path d={w} fill="none" stroke="var(--wave-a)" strokeWidth="1.6" /></svg></div>
            <div className="row"><Slider label="Peak deviation Δf (kHz)" value={df} min={0.5} max={15} step={0.5} onChange={setDf} /><Slider label="Message frequency f_m (kHz)" value={fmk} min={0.5} max={5} step={0.5} onChange={setFmk} /></div>
            <Readouts items={[['β = Δf/f_m', fmt(beta, 2)], ['f_max = f_c+Δf', fc + df + ' kHz'], ['f_min = f_c−Δf', fc - df + ' kHz'], ['Carson B ≈ 2(Δf+f_m)', fmt(2 * (df + fmk), 1) + ' kHz'], ['AM would need', 2 * fmk + ' kHz']]} />
          </Play>
        </Section>
        <Section kind="formula" n="3" title="Equations, example and relations">
          <F m="s_{FM}(t)=S_0\sin\Big[2\pi f_ct+2\pi k_f\int_0^t m(\tau)\,d\tau+\phi_0\Big]" big />
          <Table head={['Quantity', 'Formula', 'Example (S₀=10 V, f_c=100 kHz, f_m=1 kHz, Δf=5 kHz)']} rows={[['Instantaneous frequency', 'f_i = f_c + k_f m(t)', 'swings 95 → 105 kHz'], ['Frequency deviation', 'Δf = k_f A_m', '5 kHz'], ['Modulation index', 'β = Δf / f_m', '5'], ['f_max, f_min', 'f_c ± Δf', '105 kHz, 95 kHz'], ['Bandwidth (Carson)', 'B ≈ 2(Δf + f_m)', '2(5+1) = 12 kHz'], ['Signal', 'S₀ sin[2πf_c t + β sin(2πf_m t)]', '10 sin[2π·100k·t + 5 sin(2π·1k·t)]']]} />
          <Callout kind="note">FM’s spectrum has a carrier plus infinite sidebands at f_c ± n f_m, with amplitudes S₀|J_n(β)| (Bessel functions). In practice Carson’s rule gives the bandwidth that contains almost all the power.</Callout>
        </Section>
        <Section kind="check" n="4" title="Exercises">
          <Gen id="fm-g" gen={(r) => ({ df: [5, 10, 15, 75][Math.floor(r() * 4)], fm: [1, 2, 5, 15][Math.floor(r() * 4)] })} render={(g) => (
            <Num id={`fm-1-${g.df}-${g.fm}`} q={<>An FM signal has Δf = {g.df} kHz and f_m = {g.fm} kHz. Find the bandwidth by Carson’s rule (kHz).</>} answer={2 * (g.df + g.fm)} abs={0.1} unit="kHz" solution={<><Tex m={`B\\approx2(${g.df}+${g.fm})=${2 * (g.df + g.fm)}\\,\\text{kHz}`} /></>} />
          )} />
          <Num id="fm-2" q="Δf = 5 kHz, f_m = 1 kHz. Find the modulation index β." answer={5} abs={0.01} solution={<><Tex m="\beta=\Delta f/f_m=5" /></>} />
          <Num id="fm-3" q="f_c = 100 kHz, Δf = 5 kHz. What is f_max in kHz?" answer={105} abs={0.1} unit="kHz" solution={<>f_max = f_c + Δf = 105 kHz.</>} />
          <MCQ id="fm-4" q="Compared with AM, FM is generally…" opts={['Narrower in bandwidth and noisier', 'Wider in bandwidth and more noise-resistant', 'Identical in both', 'Impossible to demodulate']} answer={1} why="Constant amplitude makes FM resistant to amplitude noise but the bandwidth 2(Δf+f_m) is much larger." />
        </Section>
        <Takeaways items={['FM: amplitude constant; instantaneous frequency f_i = f_c + k_f m(t).', 'Δf = k_f A_m; β = Δf/f_m; f_max/f_min = f_c ± Δf.', 'Carson: B ≈ 2(Δf + f_m). Example: 12 kHz vs AM’s 2 kHz.', 'Demodulate with a frequency discriminator or PLL.']} />
      </>
    )
  },
}

/* =========================================================================
   D4  PM
   ========================================================================= */
const pm: LessonDef = {
  id: 'pm', module: 'Modulation', title: 'Phase Modulation (PM)', minutes: 10, level: 'Core',
  lede: 'The message nudges the carrier’s phase forward or backward. PM and FM are two views of angle modulation: FM is PM of the integral of the message.',
  chips: [{ label: 'Varied', icon: 'grid' }, { label: 'k_p', icon: 'scale' }, { label: 'Amplitude', icon: 'lock' }],
  legend: [{ color: '#d0683a', label: 'message' }, { color: '#2f86ce', label: 'PM signal' }],
  learn: ['Write the PM equation', 'Say when phase advances and retards', 'Relate PM to FM'],
  formulas: [{ label: 'PM signal', tex: 's_{PM}=S_0\\sin[2\\pi f_ct+\\phi_0+k_pm(t)]' }, { label: 'Instantaneous phase', tex: '\\phi(t)=2\\pi f_ct+\\phi_0+k_pm(t)' }, { label: 'Instantaneous frequency', tex: 'f_i=f_c+\\dfrac{k_p}{2\\pi}\\dfrac{dm}{dt}' }],
  terms: [['k_p', 'Phase sensitivity (rad per unit of message).'], ['Phase advance', 'The wave runs “ahead”, cycles come earlier.'], ['Phase retard', 'The wave runs “behind”, cycles come later.']],
  steps: [
    { title: 'The idea', tag: 'idea', vals: ['—', '—', '—'], body: <><p>In PM the <strong>instantaneous phase</strong> of a constant-amplitude, constant-frequency carrier varies in proportion to m(t). Amplitude stays S₀.</p></>, changed: ['Phase follows the message'] },
    { title: 'Message', tag: 'technique', vals: ['—', 'A_m = 1', 'f_m = 1 kHz'], body: <><p>Message m(t) = A_m sin(2π f_m t), f_m = 1 kHz.</p></>, changed: ['Message'] },
    { title: 'Carrier', tag: 'technique', vals: ['—', 'S₀ = 1', 'f_c = 100 kHz'], body: <><p>Constant carrier S₀ sin(2π f_c t), f_c = 100 kHz.</p></>, changed: ['Carrier'] },
    { title: 'The PM signal', tag: 'technique', vals: ['k_p = π/2 rad', '± 90° shift', 'S₀ const'], body: <><p><Tex m="s_{PM}=S_0\sin[2\pi f_ct+k_pm(t)]" />. When m(t) &gt; 0 the phase <strong>advances</strong>; when m(t) &lt; 0 it <strong>retards</strong>. With k_p = π/2 rad and A_m = 1 the phase deviation is ±90°.</p></>, changed: ['Cycles bunch and stretch'] },
    { title: 'Relation to FM', tag: 'solution', vals: ['f_i = f_c + (k_p/2π)·dm/dt', 'FM: integrates', '—'], body: <><p>Frequency is the rate of change of phase, so PM’s instantaneous frequency is f_i = f_c + (k_p/2π) dm/dt. FM and PM are closely related: <Hl>FM is the time derivative / integral view of PM</Hl>.</p></>, changed: ['FM ↔ PM'] },
  ],
  scene: analogScene('pm', ['message m(t)', 'carrier', 'PM: phase follows m(t)', 'phase varies with the message']),
  Extras: () => {
    const [kp, setKp] = useState(1.57)
    const W = 600, H = 150
    const mk = (kp2: number) => Array.from({ length: 901 }, (_, i) => { const u = i / 900; return `${i ? 'L' : 'M'}${u * W},${H / 2 - Math.sin(TAU * 20 * u + kp2 * Math.sin(TAU * 2 * u)) * 52}` }).join(' ')
    return (
      <>
        <Section kind="play" n="2" title="Play: phase deviation">
          <Play>
            <div className="canvas-wrap"><svg className="viz" viewBox={`0 0 ${W} ${H}`}><path d={`M0 ${H / 2}H${W}`} stroke="var(--muted-2)" strokeDasharray="4 4" /><path d={mk(0)} fill="none" stroke="var(--wave-d)" strokeWidth="1" opacity=".5" /><path d={mk(kp)} fill="none" stroke="var(--wave-a)" strokeWidth="2" /></svg></div>
            <Slider label="Phase sensitivity k_p (rad)" value={kp} min={0} max={3.14} step={0.05} onChange={setKp} show={(v) => v.toFixed(2) + ' rad = ' + Math.round((v * 180) / Math.PI) + '°'} />
            <Readouts items={[['Peak phase deviation', fmt((kp * 180) / Math.PI, 0) + '°'], ['Amplitude', 'constant = S₀']]} />
            <p style={{ fontSize: 12, color: 'var(--muted)' }}>Grey = unmodulated carrier; blue = PM wave.</p>
          </Play>
        </Section>
        <Section kind="formula" n="3" title="Compare AM, FM, PM">
          <Table head={['Parameter', 'AM', 'FM', 'PM']} rows={[['Amplitude', 'Varies', 'Constant', 'Constant'], ['Frequency', 'Constant', 'Varies (∝ m)', 'Varies (∝ dm/dt)'], ['Phase', 'Constant', 'Varies (∝ ∫m)', 'Varies (∝ m)'], ['Information in', 'Amplitude (envelope)', 'Frequency', 'Phase']]} />
          <Callout kind="exam">“AM varies amplitude; FM varies the instantaneous frequency; PM varies the instantaneous phase. FM and PM keep amplitude constant.”</Callout>
        </Section>
        <Section kind="check" n="4" title="Check yourself">
          <MCQ id="pm-1" q="In PM, when m(t) > 0 the carrier phase…" opts={['Retards', 'Advances', 'Stays constant', 'Is undefined']} answer={1} why="Phase advances when m(t) > 0 and retards when m(t) < 0." />
          <MCQ id="pm-2" q="Which pair of schemes both keep the carrier amplitude constant?" opts={['AM and FM', 'FM and PM', 'AM and PM', 'AM only']} answer={1} why="FM and PM are angle modulations: amplitude stays constant." />
        </Section>
        <Takeaways items={['s_PM = S₀ sin[2πf_c t + φ₀ + k_p m(t)]: phase ∝ message.', 'Phase advances for m>0, retards for m<0; amplitude constant.', 'FM and PM are closely related: frequency is the derivative of phase.']} />
      </>
    )
  },
}

/* =========================================================================
   D5  Digital modulation overview
   ========================================================================= */
const digi: LessonDef = {
  id: 'digital-modulation', module: 'Modulation', title: 'Digital modulation: names you must attach to bits', minutes: 12, level: 'Exam',
  lede: 'Digital modulation maps groups of bits to changes in amplitude, frequency or phase. Learn the six names, what each varies and how many bits a symbol carries.',
  chips: [{ label: 'Scheme', icon: 'grid' }, { label: 'Varies', icon: 'wave' }, { label: 'Bits/symbol', icon: 'bars' }],
  legend: [{ color: '#2f86ce', label: 'modulated carrier' }],
  learn: ['Match ASK, FSK, BPSK, QPSK, 8-PSK, QAM to what they vary', 'State the number of constellation points and bits per symbol', 'Link higher order to higher SNR need'],
  formulas: [{ label: 'Bits per symbol', tex: 'k=\\log_2 M' }],
  terms: [['Symbol', 'One signalling element carrying k bits.'], ['Constellation', 'Plot of the allowed (I, Q) points of a scheme.'], ['SNR', 'Signal-to-noise ratio.'], ['Gray coding', 'Neighbouring points differ by one bit, so small errors cost 1 bit.']],
  steps: [
    { title: 'From bits to waveform', tag: 'idea', vals: ['—', '—', '—'], body: <><p>Digital modulation maps <strong>groups of bits to changes in a carrier</strong>. Which property changes defines the scheme: amplitude (ASK), frequency (FSK), phase (PSK), or both amplitude and phase (QAM).</p></>, changed: ['Six schemes'] },
    { title: 'ASK, FSK, BPSK', tag: 'technique', vals: ['ASK · FSK · BPSK', '1 bit', '2 points'], body: <><p><strong>ASK</strong>: two amplitudes (on/off). <strong>FSK</strong>: two frequencies. <strong>BPSK</strong>: two phases, 0° and 180°. All carry <strong>1 bit per symbol</strong>.</p></>, changed: ['Three 1-bit schemes'] },
    { title: 'QPSK', tag: 'technique', vals: ['QPSK', '2 bits', '4 points'], body: <><p><strong>QPSK</strong>: four phases (45°, 135°, 225°, 315°) → <strong>2 bits per symbol</strong>. Twice BPSK’s rate in the same bandwidth. Used in LTE and satellite links.</p></>, changed: ['4-point constellation'] },
    { title: '8-PSK', tag: 'technique', vals: ['8-PSK', '3 bits', '8 points'], body: <><p><strong>8-PSK</strong>: eight phases 45° apart → <strong>3 bits per symbol</strong>. Used in EDGE (2.75G).</p></>, changed: ['8 points on a circle'] },
    { title: '16-QAM and 64-QAM', tag: 'technique', vals: ['16 / 64-QAM', '4 / 6 bits', '16 / 64 points'], body: <><p><strong>QAM</strong> varies both amplitude and phase. 16-QAM: <strong>4 bits per symbol</strong>; 64-QAM: <strong>6 bits per symbol</strong> (used in Wi-Fi, LTE, 5G, cable). Higher efficiency but needs a cleaner channel (higher SNR).</p></>, changed: ['Grid of points'] },
    { title: 'Bits per symbol', tag: 'formula', vals: ['k = log₂ M', 'M = 2ᵏ', '—'], body: <><p><Hl>k = log₂ M</Hl>. M = number of distinct symbols: BPSK M=2 → k=1; QPSK 4 → 2; 8-PSK 8 → 3; 16-QAM 16 → 4; 64-QAM 64 → 6.</p></>, changed: ['The rule'] },
  ],
  scene: ({ step, t }) => {
    const schemes: [Scheme, string][] = [['bpsk', 'BPSK'], ['qpsk', 'QPSK'], ['8psk', '8-PSK'], ['16qam', '16-QAM'], ['64qam', '64-QAM']]
    const show = step === 0 ? schemes : step === 1 ? [schemes[0]] : step === 2 ? [schemes[1]] : step === 3 ? [schemes[2]] : step === 4 ? [schemes[3], schemes[4]] : schemes
    const base = show.length
    return (
      <g>
        {show.map(([s, n], i) => {
          const cx = (i - (base - 1) / 2) * (base === 5 ? 116 : 200)
          const sc = base === 5 ? 0.55 : base === 2 ? 0.85 : 1.0
          const pts = constellation(s)
          const sp = s === 'bpsk' ? 1.5 : 1.3
          return (
            <g key={s} transform={`translate(${cx} -15) scale(${sc})`}>
              <rect x="-100" y="-105" width="200" height="210" rx="14" fill="var(--pill-bg)" stroke="#211e1b" strokeWidth="2" />
              <path d="M-90,0 H90 M0,-90 V90" stroke="#8b847a" strokeDasharray="3 4" />
              {['bpsk', 'qpsk', '8psk'].includes(s) && <circle r="70" fill="none" stroke="#c6bbac" strokeDasharray="3 4" />}
              {pts.map((p, j) => <circle key={j} cx={(p.I / sp) * 72} cy={-(p.Q / sp) * 72} r={s === '64qam' ? 3.5 : 6} fill={j === Math.floor(t * 2) % pts.length ? '#e8834d' : '#b2d491'} stroke="#211e1b" strokeWidth="1.5" />)}
              <Txt x={0} y={-82} size={16} w={800}>{n}</Txt>
              <Txt x={0} y={95} size={13} w={800}>{BITS[s]} bit{BITS[s] > 1 ? 's' : ''} · M = {1 << BITS[s]}</Txt>
            </g>
          )
        })}
        {step === 5 && <Pill x={0} y={125} text="k = log₂(M)   2 → 1   4 → 2   8 → 3   16 → 4   64 → 6" mono size={11} tone="violet" />}
      </g>
    )
  },
  Extras: () => {
    const [noise, setNoise] = useState(0.12)
    const [s, setS] = useState<Scheme>('16qam')
    return (
      <>
        <Section kind="play" n="2" title="Play: why high-order schemes need a clean channel">
          <Play title="Add noise and watch symbols cross decision boundaries (red = error)">
            <Seg value={s} onChange={setS} options={[{ v: 'bpsk', label: 'BPSK' }, { v: 'qpsk', label: 'QPSK' }, { v: '8psk', label: '8-PSK' }, { v: '16qam', label: '16-QAM' }, { v: '64qam', label: '64-QAM' }]} />
            <Slider label="Noise level" value={noise} min={0} max={0.4} step={0.01} onChange={setNoise} show={(v) => v.toFixed(2)} />
            <div style={{ maxWidth: 320, margin: '8px auto 0' }}><Constellation scheme={s} size={300} noise={noise} seed={11} showLabels={false} /></div>
            <p style={{ fontSize: 12, color: 'var(--muted)', marginTop: 6 }}>Same noise: BPSK survives easily, 64-QAM points are packed close, so noise pushes them into the wrong cell. That is the price of 6 bits/symbol.</p>
          </Play>
        </Section>
        <Section kind="formula" n="3" title="The summary table">
          <Table head={['Scheme', 'What varies', 'Constellation', 'Bits/symbol', 'Typical use']} rows={[
            ['ASK', 'Amplitude', '2 amplitudes (on/off)', '1', 'Simple, low-cost; hates fading'],
            ['FSK', 'Frequency', '2 frequencies (two tones)', '1', 'Robust; pagers, telemetry, low-power radio'],
            ['BPSK', 'Phase 0°/180°', '2 points on the I-axis', '1', 'Widely used in satellite, wireless links'],
            ['GMSK', 'Continuous phase (Gaussian-filtered FSK)', 'Constant envelope', '1', 'GSM air interface (200 kHz neighbour)'],
            ['QPSK', '4 phases (π/4 family)', '4 points', '2', 'LTE, satellite, Wi-Fi'],
            ['8-PSK', '8 phases', '8 points', '3', 'EDGE (2.75G)'],
            ['16-QAM', 'Phase + amplitude', '16 points (4×4)', '4', 'Higher spectral efficiency: Wi-Fi, LTE, WiMAX'],
            ['64-QAM', 'Phase + amplitude', '64 points (8×8)', '6', 'High data rate: Wi-Fi, LTE, 5G; needs high SNR'],
          ]} />
          <Callout kind="note"><strong>Gray coding</strong> assigns bit patterns so that neighbouring constellation points differ by exactly one bit. A small noise error then causes only a single bit error.</Callout>
        </Section>
        <DigitalLab />
        <Section kind="check" n="4" title="Check yourself">
          <MCQ id="dg-1" q="How many bits per symbol does 8-PSK carry?" opts={['1', '2', '3', '4']} answer={2} why="log₂8 = 3." />
          <MCQ id="dg-2" q="Which scheme changes BOTH amplitude and phase?" opts={['ASK', 'FSK', 'QPSK', 'QAM']} answer={3} why="QAM combines amplitude and phase (I/Q levels)." />
          <MCQ id="dg-3" q="Which scheme needs the highest SNR to work reliably?" opts={['BPSK', 'QPSK', '16-QAM', '64-QAM']} answer={3} why="Points are packed closest together; noise causes errors sooner." />
          <MCQ id="dg-4" q="BPSK uses two carrier phases separated by…" opts={['45°', '90°', '180°', '360°']} answer={2} why="0° and 180°." />
        </Section>
        <Takeaways items={['ASK: amplitude. FSK: frequency. PSK: phase. QAM: amplitude + phase.', 'Bits per symbol k = log₂M: BPSK 1, QPSK 2, 8-PSK 3, 16-QAM 4, 64-QAM 6.', 'Higher order → higher spectral efficiency but needs higher SNR.', 'Examples: GSM uses GMSK (1 bit/symbol); EDGE uses 8-PSK (3 bits); LTE/Wi-Fi/5G use QPSK to 64-QAM.']} />
      </>
    )
  },
}

/* =========================================================================
   D6..D11 individual digital schemes
   ========================================================================= */
const ask: LessonDef = {
  id: 'ask', module: 'Modulation', title: 'Amplitude Shift Keying (ASK)', minutes: 9, level: 'Exam',
  lede: 'The simplest digital scheme: carrier on for a 1, carrier off for a 0. Cheap, but easily upset by noise and fading.',
  chips: [{ label: 'Bit time Tb', icon: 'clock' }, { label: 'Bit rate Rb', icon: 'bars' }, { label: 'M', icon: 'grid' }],
  legend: [{ color: '#2f86ce', label: 'ASK signal' }, { color: '#d0683a', label: 'current bit' }],
  learn: ['Write s(t) = A·b(t)·cos(2πf_c t)', 'Sketch an ASK waveform for any bit string', 'Compute the bit rate R_b = 1/T_b'],
  formulas: [{ label: 'ASK model', tex: 's(t)=A\\,b(t)\\cos(2\\pi f_ct),\\; b(t)\\in\\{0,1\\}' }, { label: 'Bit rate', tex: 'R_b=\\dfrac{1}{T_b}' }],
  terms: [['b(t)', 'The binary data signal, 1 or 0.'], ['T_b', 'Bit duration.'], ['R_b', 'Bit rate in bits per second.']],
  steps: [
    { title: 'Bits in', tag: 'idea', vals: ['1 ms', '—', '2'], body: <><p>Binary data b(t) is 1 or 0 for T_b seconds each. Example: <strong>1 0 1 1 0</strong>.</p></>, changed: ['Bit sequence 10110'] },
    { title: 'Carrier', tag: 'technique', vals: ['1 ms', '—', '2'], body: <><p>Carrier A cos(2π f_c t) with A = 5 V and f_c = 1 kHz.</p></>, changed: ['Carrier'] },
    { title: 'Modulate', tag: 'technique', vals: ['1 ms', '1 kbps', '2'], body: <><p><Tex m="s(t)=A\,b(t)\cos(2\pi f_ct)" />. A 1 sends the carrier at amplitude A = 5 V; a 0 sends <strong>no carrier</strong> (0 V). Frequency and phase never change.</p></>, changed: ['On–off keying'] },
    { title: 'Constellation', tag: 'technique', vals: ['1 ms', '1 kbps', '2: A=0, A=5'], body: <><p>Two points on the I axis: 0 (bit 0) and A (bit 1). <strong>1 bit per symbol</strong>, so R_b = 1/T_b = 1/1 ms = <strong>1 kbps</strong>.</p></>, changed: ['Two constellation points'] },
  ],
  scene: digitalScene('ask', '10110', (s) => ['b(t) = 1 0 1 1 0', 'carrier A cos(2πf_c t)', 's(t) = A·b(t)·cos(2πf_c t)', '2 points: A=0 (bit 0), A=5 V (bit 1)'][s]),
  Extras: () => (
    <>
      <DigitalLab scheme="ask" />
      <Section kind="worked" n="3" title="Worked question (exam style)">
        <Worked title="ASK with A = 5 V, f_c = 1 kHz, T_b = 1 ms, bits 1 0 1 1 0. Write s(t), sketch it, find R_b." steps={[<>s(t) = A·b(t)·cos(2π·1000·t) with b = 1 or 0</>, <>For bit 1 (0–1 ms, 2–4 ms): s = 5cos(2π·1000 t) (5 V amplitude)</>, <>For bit 0 (1–2 ms, 4–5 ms): s = 0 (no carrier)</>, <><Tex m="R_b=1/T_b=1/(1\,\text{ms})=1000\,\text{bps}" /></>]} answer="R_b = 1 kbps; carrier appears only during 1-bits" />
        <Tiles>
          <Card tone="g" title="Advantages"><ul><li>Simple, low-cost implementation</li><li>Low bandwidth requirement</li></ul></Card>
          <Card tone="r" title="Disadvantages"><ul><li>Sensitive to noise, interference and fading</li><li>Not suitable for high-reliability links</li></ul></Card>
        </Tiles>
      </Section>
      <Section kind="check" n="4" title="Exercises">
        <Num id="ask-1" q="ASK with T_b = 0.5 ms. Bit rate in kbps?" answer={2} abs={0.01} unit="kbps" solution={<><Tex m="R_b=1/0.5\,\text{ms}=2\,\text{kbps}" /></>} />
        <MCQ id="ask-2" q="In ASK what represents a binary 0?" opts={['Carrier at lower frequency', 'No carrier (or very low amplitude)', 'Phase shift of 180°', 'A different carrier']} answer={1} why="Amplitude carries the data; a 0 is zero (or low) amplitude." />
        <MCQ id="ask-3" q="Which is a disadvantage of ASK?" opts={['High bandwidth', 'Sensitive to noise and fading', 'Needs 64 levels', 'Cannot carry binary data']} answer={1} why="Amplitude errors from noise and fading directly flip bits." />
      </Section>
      <Takeaways items={['s(t) = A b(t) cos(2πf_c t): 1 → carrier on, 0 → carrier off.', 'M = 2, 1 bit/symbol, R_b = 1/T_b.', 'Pros: simple, low bandwidth. Cons: noise, interference and fading sensitivity.']} />
    </>
  ),
}

const fsk: LessonDef = {
  id: 'fsk', module: 'Modulation', title: 'Frequency Shift Keying (FSK)', minutes: 9, level: 'Exam',
  lede: 'One tone for a 0, another tone for a 1. The amplitude never changes, so it shrugs off amplitude noise better than ASK.',
  chips: [{ label: 'f₁ (bit 1)', icon: 'wave' }, { label: 'f₀ (bit 0)', icon: 'wave' }, { label: 'Rate', icon: 'bars' }],
  legend: [{ color: '#2f86ce', label: 'FSK signal' }],
  learn: ['Write the two-frequency FSK model', 'Sketch the waveform for a bit string', 'Compute R_b and say when FSK is used'],
  formulas: [{ label: 'FSK model', tex: 's(t)=\\begin{cases}A\\cos(2\\pi f_1t)&b=1\\\\A\\cos(2\\pi f_0t)&b=0\\end{cases}' }],
  terms: [['f₁, f₀', 'Carrier frequencies for bit 1 and bit 0.'], ['Constant envelope', 'Amplitude does not change with the data.']],
  steps: [
    { title: 'Two tones', tag: 'idea', vals: ['f₀ = 1 kHz', 'f₁ = 2 kHz', 'A = 5 V'], body: <><p>FSK uses <strong>two carrier frequencies</strong>: f₀ for bit 0 and f₁ for bit 1. Example: f₀ = 1000 Hz, f₁ = 2000 Hz, A = 5 V, T_b = 1 ms.</p></>, changed: ['Two frequencies'] },
    { title: 'Bits', tag: 'technique', vals: ['f₀ = 1 kHz', 'f₁ = 2 kHz', 'A = 5 V'], body: <><p>Bits: 1 0 1 1 0.</p></>, changed: ['Bit pattern'] },
    { title: 'Modulate', tag: 'technique', vals: ['1 → 2 kHz', '0 → 1 kHz', '1 kbps'], body: <><p>Bit 1 → A cos(2π·2000 t) (2 cycles per ms); bit 0 → A cos(2π·1000 t) (1 cycle per ms). Amplitude stays 5 V; phase is continuous in practice.</p></>, changed: ['Fast tone vs slow tone'] },
    { title: 'Constellation', tag: 'technique', vals: ['M = 2', '1 bit/symbol', 'R_b = 1/T_b'], body: <><p>Binary FSK has two orthogonal “points” (two frequencies). 1 bit per symbol, R_b = 1/T_b = 1 kbps. Needs <strong>more bandwidth</strong> than PSK schemes but is robust; used in telemetry, paging, low-power radio and (as GMSK) in GSM.</p></>, changed: ['Robust, wider'] },
  ],
  scene: digitalScene('fsk', '10110', (s) => ['two frequencies: f₀ = 1 kHz, f₁ = 2 kHz', 'bits 1 0 1 1 0', 's(t) = A cos(2πf₁t) or A cos(2πf₀t)', 'amplitude constant · 1 bit/symbol'][s]),
  Extras: () => (
    <>
      <DigitalLab scheme="fsk" />
      <Section kind="worked" n="3" title="Worked question">
        <Worked title="BFSK: f₀ = 1 kHz, f₁ = 2 kHz, A = 5 V, T_b = 1 ms, bits 1 0 1 1 0" steps={[<>s(t) = 5cos(2π·2000 t) for b=1; 5cos(2π·1000 t) for b=0</>, <>1-bits: two full cycles per bit period; 0-bits: one cycle</>, <><Tex m="R_b=1/T_b=1\,\text{kbps}" /></>]} answer="Waveform: 2 kHz, 1 kHz, 2 kHz, 2 kHz, 1 kHz; R_b = 1 kbps" />
        <Callout kind="note">Used in telemetry and data links, paging, low-power devices; GSM uses GMSK, a Gaussian-filtered form of FSK with 1 bit/symbol that keeps a constant envelope and a narrow spectrum. FSK needs more bandwidth than PSK schemes.</Callout>
      </Section>
      <Section kind="check" n="4" title="Exercises">
        <MCQ id="fsk-1" q="In BFSK which carrier property carries the data?" opts={['Amplitude', 'Frequency', 'Phase', 'Both amplitude and phase']} answer={1} why="Frequency. Amplitude and (ideally) phase continuity remain unchanged." />
        <MCQ id="fsk-2" q="For f₀ = 1 kHz, f₁ = 2 kHz and T_b = 1 ms, how many carrier cycles occur in a 1-bit?" opts={['1', '2', '3', '4']} answer={1} why="f₁ × T_b = 2000 Hz × 1 ms = 2 cycles." />
        <Num id="fsk-3" q="BFSK with T_b = 2 ms. Bit rate in bps?" answer={500} abs={1} unit="bps" solution={<><Tex m="R_b=1/0.002=500\,\text{bps}" /></>} />
      </Section>
      <Takeaways items={['FSK: f₁ for bit 1, f₀ for bit 0; amplitude constant.', 'M = 2, 1 bit/symbol, R_b = 1/T_b.', 'Good noise immunity vs ASK; uses more bandwidth; GSM’s GMSK is a form of FSK.']} />
    </>
  ),
}

const bpsk: LessonDef = {
  id: 'bpsk', module: 'Modulation', title: 'Binary Phase Shift Keying (BPSK)', minutes: 9, level: 'Exam',
  lede: 'Two phases, 0° and 180°, one bit per symbol. A simple and robust scheme: the building block for QPSK.',
  chips: [{ label: 'Bit 0 phase', icon: 'grid' }, { label: 'Bit 1 phase', icon: 'grid' }, { label: 'R_b', icon: 'bars' }],
  legend: [{ color: '#2f86ce', label: 'BPSK signal' }],
  learn: ['Write the BPSK model', 'Sketch the waveform and constellation', 'Compute R_b'],
  formulas: [{ label: 'BPSK', tex: 's(t)=A\\cos(2\\pi f_ct+\\phi),\\;\\phi=0\\ (b=0),\\ \\pi\\ (b=1)' }],
  terms: [['Phase reversal', 'A 180° shift, equivalent to flipping the sign of the carrier.']],
  steps: [
    { title: 'Two phases', tag: 'idea', vals: ['0°', '180°', 'A = 5 V'], body: <><p>BPSK sends data by shifting the carrier phase between <strong>two states 180° apart</strong>: φ = 0° for bit 0, φ = 180° (π rad) for bit 1. Amplitude and frequency stay constant.</p></>, changed: ['Two phases'] },
    { title: 'Bits', tag: 'technique', vals: ['0°', '180°', 'A = 5 V'], body: <><p>Example bits 1 0 1 1 0, A = 5 V, f_c = 1 kHz, T_b = 1 ms.</p></>, changed: ['Bits'] },
    { title: 'Modulate', tag: 'technique', vals: ['0° → +5cos', '180° → −5cos', '1 kbps'], body: <><p>Bit 0: s = 5cos(2π·1000t). Bit 1: s = 5cos(2π·1000t + π) = −5cos(2π·1000t). Watch the waveform <strong>flip upside down</strong> at every change of bit.</p></>, changed: ['Sign flips at phase reversals'] },
    { title: 'Constellation', tag: 'technique', vals: ['M = 2', '2 points ±A', 'R_b = 1/T_b'], body: <><p>Two points on the I axis, +A (0°) and −A (180°), the furthest apart possible for given power: very robust. R_b = 1/T_b = 1 kbps. Used in satellite and wireless links.</p></>, changed: ['Antipodal points'] },
  ],
  scene: digitalScene('bpsk', '10110', (s) => ['φ = 0° (bit 0), 180° (bit 1)', 'bits 1 0 1 1 0', 's(t) = A cos(2πf_ct + φ)', '2 antipodal points: very noise-robust'][s]),
  Extras: () => (
    <>
      <DigitalLab scheme="bpsk" />
      <Section kind="worked" n="3" title="Worked question">
        <Worked title="BPSK: f_c = 1 kHz, T_b = 1 ms, A = 5 V, bits 1 0 1 0 0 1" steps={[<>Bit 0 → s₀(t) = 5cos(2π·1000 t) (φ = 0)</>, <>Bit 1 → s₁(t) = 5cos(2π·1000 t + π) = −5cos(2π·1000 t)</>, <>Waveform: phase flips at each change between 0 and 1</>, <>Constellation: two points ±A on the I axis, 180° apart</>, <><Tex m="R_b=1/T_b=1\,\text{kbps};\;R_s=R_b" /></>]} answer="R_b = 1 kbps; 1 bit per symbol" />
        <Callout kind="note">BPSK is a simple and robust scheme (good noise immunity) but has lower spectral efficiency than QPSK or QAM.</Callout>
      </Section>
      <Section kind="check" n="4" title="Exercises">
        <MCQ id="bpsk-1" q="BPSK bit 1 corresponds to a carrier phase of…" opts={['0°', '90°', '180°', '270°']} answer={2} why="φ = π for bit 1 (by this convention)." />
        <MCQ id="bpsk-2" q="BPSK compared with ASK is…" opts={['Less noise-robust', 'More noise-robust (constant amplitude, antipodal points)', 'The same', 'Only for analog']} answer={1} why="Phase reversal gives maximum separation between the two symbols." />
        <Num id="bpsk-3" q="BPSK with symbol duration 4 µs. What is the bit rate in kbps?" answer={250} abs={0.5} unit="kbps" solution={<>R_b = 1/4 µs = 250 kbps (1 bit/symbol).</>} />
      </Section>
      <Takeaways items={['BPSK: φ = 0° (0) and 180° (1); amplitude constant.', 'Constellation: two antipodal points ±A. M = 2, k = 1, R_b = 1/T_b.', 'Robust but spectrally less efficient than QPSK/QAM.']} />
    </>
  ),
}

const qpsk: LessonDef = {
  id: 'qpsk', module: 'Modulation', title: 'Quadrature Phase Shift Keying (QPSK)', minutes: 14, level: 'Exam',
  lede: 'Two bits per symbol using four phases. QPSK doubles the data rate of BPSK in the same bandwidth by using two carriers 90° apart: I (cos) and Q (sin).',
  chips: [{ label: 'Bits / symbol', icon: 'bars' }, { label: 'Symbol rate', icon: 'clock' }, { label: 'Bit rate', icon: 'wave' }],
  legend: [{ color: '#2f86ce', label: 'QPSK signal' }, { color: '#d0683a', label: 'current symbol' }],
  learn: ['Map bit pairs to phases with Gray coding', 'Write s(t) = I cos − Q sin', 'Compute R_s and R_b = 2R_s'],
  formulas: [{ label: 'QPSK', tex: 's(t)=I_k\\cos(2\\pi f_ct)-Q_k\\sin(2\\pi f_ct),\\;I_k,Q_k\\in\\{\\pm1\\}' }, { label: 'Rates', tex: 'R_s=\\dfrac{1}{T_s},\\quad R_b=2R_s' }],
  terms: [['I / Q', 'In-phase and quadrature components (cos and sin carriers).'], ['Symbol rate R_s', 'Symbols per second (baud).'], ['Gray coding', 'Neighbouring phases differ by one bit.']],
  steps: [
    { title: 'Bit pairs', tag: 'idea', vals: ['—', '4 phases', '2 bits'], body: <><p>QPSK splits the bit stream into <strong>pairs</strong> (b₁b₀). Each pair picks one of four phases of the carrier. Example sequence: <strong>00 01 11 10</strong>.</p></>, changed: ['Bits grouped in pairs'] },
    { title: 'Two carriers: I and Q', tag: 'technique', vals: ['I cos + Q sin', '90° apart', '—'], body: <><p>Two orthogonal carriers cos(2πf_c t) (I, in-phase) and sin(2πf_c t) (Q, quadrature) are each BPSK-modulated with I_k, Q_k ∈ {'{'}+1, −1{'}'} and added: <Hl>s = I cos − Q sin</Hl>.</p></>, changed: ['Two BPSK streams in quadrature'] },
    { title: 'Gray mapping', tag: 'technique', vals: ['00→45°', '01→135°', '11→225°, 10→315°'], body: <><table className="tbl"><thead><tr><th>b₁b₀</th><th>I</th><th>Q</th><th>φ</th></tr></thead><tbody><tr><td>00</td><td>+1</td><td>+1</td><td>45°</td></tr><tr><td>01</td><td>−1</td><td>+1</td><td>135°</td></tr><tr><td>11</td><td>−1</td><td>−1</td><td>225°</td></tr><tr><td>10</td><td>+1</td><td>−1</td><td>315°</td></tr></tbody></table></>, changed: ['Gray: neighbours differ by 1 bit'] },
    { title: 'Waveform', tag: 'technique', vals: ['Ts = 1 ms', 'Rs = 1 ksym/s', 'phase jumps'], body: <><p>Each symbol lasts T_s. At every symbol boundary the phase jumps to the next pair’s phase: 45° → 135° → 225° → 315°. The amplitude is constant.</p></>, changed: ['Phase jumps between symbols'] },
    { title: 'Rates', tag: 'formula', vals: ['T_s = 1 ms', 'R_s = 1 ksym/s', 'R_b = 2 kbps'], body: <><p><Hl>R_s = 1/T_s = 1/1 ms = 1000 symbols/s</Hl>. 2 bits per symbol ⇒ <Hl>R_b = 2R_s = 2000 bps = 2 kbps</Hl>. QPSK carries <strong>twice the data of BPSK</strong> in the same bandwidth.</p></>, changed: ['R_b = 2 kbps'] },
  ],
  scene: digitalScene('qpsk', '00011110', (s) => ['bit pairs 00 01 11 10', 'I cos(2πf_ct) − Q sin(2πf_ct)', 'Gray: 00→45°  01→135°  11→225°  10→315°', 'phase jumps at symbol boundaries', 'Rb = 2 Rs = 2 kbps'][s]),
  Extras: () => (
    <>
      <DigitalLab scheme="qpsk" />
      <Section kind="worked" n="3" title="Exam question and worked solution">
        <Worked title="QPSK: f_c = 2 kHz, T_s = 1 ms, A = 4 V, bits 00 01 11 10" steps={[<>(a) s(t) = I_k cos(2π·2000 t) − Q_k sin(2π·2000 t) (scaled so the amplitude is A)</>, <>(b) Mapping: 00→45°, 01→135°, 11→225°, 10→315°</>, <>(c) Waveform: A cos(2π·2000 t − φ_k) with a phase jump each 1 ms</>, <>(d) Constellation: 4 points at (±A/√2, ±A/√2)</>, <>(e) R_s = 1/T_s = 1 ksym/s; R_b = 2R_s = <strong>2 kbps</strong></>]} answer="R_s = 1 ksym/s, R_b = 2 kbps" />
        <Callout kind="note">Worked symbol: for 01 → I = −1, Q = +1 ⇒ φ = 135°. Then s(t) = −cos(2π f_c t) − sin(2π f_c t) = √2 cos(2π f_c t − 135°), and with amplitude A: A cos(2π f_c t − 135°).</Callout>
      </Section>
      <Section kind="check" n="4" title="Exercises">
        <Gen id="qp-g" gen={(r) => ({ ts: [0.5, 1, 2, 4][Math.floor(r() * 4)] })} render={(g) => (
          <Num id={`qp-1-${g.ts}`} q={<>QPSK with symbol duration T_s = {g.ts} ms. Find the bit rate in kbps.</>} answer={2 / g.ts} abs={0.01} unit="kbps" solution={<><Tex m={`R_s=1/${g.ts}\\,\\text{ms}=${fmt(1 / g.ts, 2)}\\,\\text{ksym/s};\\;R_b=2R_s=${fmt(2 / g.ts, 2)}\\,\\text{kbps}`} /></>} />
        )} />
        <Num id="qp-2" q="A QPSK system sends 100 ksym/s. What bit rate (kbps)?" answer={200} abs={0.5} unit="kbps" solution={<>R_b = 2 × 100 = 200 kbps.</>} />
        <MCQ id="qp-3" q="How many constellation points does QPSK have?" opts={['2', '4', '8', '16']} answer={1} why="M = 4 → 2 bits/symbol." />
        <MCQ id="qp-4" q="QPSK compared with BPSK, in the same bandwidth:" opts={['Half the bit rate', 'The same bit rate', 'Twice the bit rate', 'Four times']} answer={2} why="2 bits per symbol instead of 1." />
      </Section>
      <Takeaways items={['QPSK: 4 phases (45°, 135°, 225°, 315°), 2 bits/symbol; s = I cos − Q sin with I,Q = ±1.', 'Gray map: 00→45°, 01→135°, 11→225°, 10→315°.', 'R_s = 1/T_s; R_b = 2R_s. Twice BPSK’s rate in the same bandwidth.', 'Used in LTE, satellite, Wi-Fi.']} />
    </>
  ),
}

const psk8: LessonDef = {
  id: '8psk', module: 'Modulation', title: 'Eight-Phase Shift Keying (8-PSK)', minutes: 11, level: 'Exam',
  lede: 'Three bits per symbol using eight equally spaced phases. Same amplitude every time; only the phase changes. EDGE uses it.',
  chips: [{ label: 'Bits / symbol', icon: 'bars' }, { label: 'Phases', icon: 'grid' }, { label: 'Bit rate', icon: 'wave' }],
  legend: [{ color: '#2f86ce', label: '8-PSK signal' }],
  learn: ['Map bit triples to phases (Gray)', 'Compute R_s = 1/T_s and R_b = 3R_s', 'Compare 8-PSK with QPSK'],
  formulas: [{ label: '8-PSK', tex: 's_k(t)=A\\cos(2\\pi f_ct+\\phi_k),\\;\\phi_k=k\\cdot45^\\circ' }, { label: 'Rates', tex: 'R_b=3R_s=3/T_s' }],
  terms: [['Gray code', '000, 001, 011, 010, 110, 111, 101, 100: one bit changes per step.'], ['EDGE', 'Enhanced Data rates for GSM Evolution; uses 8-PSK.']],
  steps: [
    { title: 'Bit triples', tag: 'idea', vals: ['8 phases', '3 bits', 'R_s = 1 ksym/s'], body: <><p>Bits are grouped in <strong>threes</strong> (2³ = 8 combinations). Each triple selects one of eight phases spaced 45° apart. Amplitude is constant.</p></>, changed: ['Triples e.g. 010 111 000 101'] },
    { title: 'Gray mapping', tag: 'technique', vals: ['k·45°', 'Gray order', '—'], body: <><p>Phases φ_k = k × 45°, k = 0…7, assigned in Gray order so neighbours differ by one bit:</p><p>000→0° · 001→45° · 011→90° · 010→135° · 110→180° · 111→225° · 101→270° · 100→315°</p></>, changed: ['Gray mapping table'] },
    { title: 'Waveform', tag: 'technique', vals: ['A = 4 V', 'T_s = 1 ms', 'phase jumps'], body: <><p>Each symbol is A cos(2π f_c t + φ_k) for T_s. Symbols 010, 111, 000, 101 → phases 135°, 225°, 0°, 270°.</p></>, changed: ['Four symbols drawn'] },
    { title: 'Constellation', tag: 'technique', vals: ['8 points', 'radius A', '45° apart'], body: <><p>Eight points evenly spaced on a circle of radius A. Closer together than QPSK’s four, so 8-PSK needs a cleaner channel.</p></>, changed: ['8-point circle'] },
    { title: 'Rates', tag: 'formula', vals: ['R_s = 1 ksym/s', 'k = 3', 'R_b = 3 kbps'], body: <><p>R_s = 1/T_s = 1/1 ms = 1000 sym/s. R_b = 3R_s = <Hl>3 kbps</Hl>. EDGE: 270.833 ksym/s × 3 bits = 812.5 kbps raw (before coding).</p></>, changed: ['R_b = 3R_s'] },
  ],
  scene: digitalScene('8psk', '010111000101', (s) => ['triples e.g. 010 111 000 101', 'φ = k·45°, Gray coded', 's = A cos(2πf_ct + φ_k)', '8 points, 45° apart', 'R_b = 3·R_s'][s]),
  Extras: () => (
    <>
      <DigitalLab scheme="8psk" />
      <Section kind="formula" n="3" title="Gray mapping table">
        <Table head={['Bits b₂b₁b₀', 'k', 'Phase φ_k', 'I = A cos φ', 'Q = A sin φ']} rows={GRAY8.map((g, k) => [g, String(k), `${k * 45}°`, fmt(Math.cos((k * Math.PI) / 4), 3) + 'A', fmt(Math.sin((k * Math.PI) / 4), 3) + 'A'])} />
        <Worked title="8-PSK: f_c = 2 kHz, T_s = 1 ms, A = 4 V, bits 010 111 000 101" steps={[<>010 → k=3 → 135° · 111 → k=5 → 225° · 000 → 0° · 101 → k=6 → 270°</>, <>s_k(t) = 4cos(2π·2000 t + φ_k)</>, <>R_s = 1/T_s = 1 ksym/s</>, <>R_b = 3R_s = 3 kbps</>]} answer="R_s = 1 ksym/s, R_b = 3 kbps" />
      </Section>
      <Section kind="check" n="4" title="Exercises">
        <Num id="p8-1" q="8-PSK at T_s = 1 µs. Bit rate in Mbps?" answer={3} abs={0.01} unit="Mbps" solution={<>R_s = 1 Msym/s; R_b = 3 Mbps.</>} />
        <Num id="p8-2" q="EDGE sends 270.833 ksym/s using 8-PSK. What is the raw bit rate in kbps?" answer={812.5} tol={0.01} unit="kbps" solution={<>R_b = 3 × 270.833 = 812.5 kbps (raw).</>} />
        <MCQ id="p8-3" q="Which bits map to 90° in the Gray mapping above?" opts={['001', '011', '010', '110']} answer={1} why="k=2 → 90° → 011." />
        <MCQ id="p8-4" q="8-PSK vs QPSK at the same symbol rate:" opts={['Same bit rate', '1.5× the bit rate', '2× the bit rate', 'Half the bit rate']} answer={1} why="3 bits vs 2 bits per symbol → 1.5×." />
      </Section>
      <Takeaways items={['8-PSK: 8 phases 45° apart; 3 bits/symbol; constant amplitude.', 'φ_k = k·45°, Gray mapped: 000→0°, 001→45°, 011→90°, 010→135°, 110→180°, 111→225°, 101→270°, 100→315°.', 'R_s = 1/T_s; R_b = 3R_s. EDGE (2.75G) uses 8-PSK.']} />
    </>
  ),
}

const qam: LessonDef = {
  id: 'qam', module: 'Modulation', title: 'Quadrature Amplitude Modulation (QAM)', minutes: 14, level: 'Exam',
  lede: 'Vary both amplitude and phase to pack many bits into each symbol: 16-QAM carries 4, 64-QAM carries 6. The workhorse of Wi-Fi, LTE and 5G.',
  chips: [{ label: 'Points M', icon: 'grid' }, { label: 'Bits / symbol', icon: 'bars' }, { label: 'Bit rate', icon: 'wave' }],
  legend: [{ color: '#2f86ce', label: 'QAM signal' }],
  learn: ['Describe a 16-QAM grid with levels ±1, ±3', 'Gray-map 4 bits to (I, Q)', 'Compute R_s and R_b = 4R_s'],
  formulas: [{ label: 'QAM', tex: 's(t)=I_k\\cos(2\\pi f_ct)-Q_k\\sin(2\\pi f_ct)' }, { label: '16-QAM levels', tex: 'I_k,Q_k\\in\\{-3,-1,+1,+3\\}' }, { label: 'Rates', tex: 'k=\\log_2M,\\;R_b=kR_s' }],
  terms: [['I-Q grid', 'Amplitude levels on in-phase and quadrature axes.'], ['Spectral efficiency', 'Bits per second per hertz.']],
  steps: [
    { title: 'Amplitude and phase together', tag: 'idea', vals: ['16 points', '4 bits', '—'], body: <><p>QAM uses <strong>two amplitude levels on each of two carriers in quadrature</strong>. It combines ASK on the I and Q axes: effectively varying both amplitude and phase.</p></>, changed: ['A 4×4 grid'] },
    { title: 'The 16-QAM grid', tag: 'technique', vals: ['I, Q ∈ {−3,−1,+1,+3}', '16 points', '4 bits'], body: <><p>Each of I and Q takes one of four levels (−3, −1, +1, +3). 4 × 4 = 16 points, so <strong>4 bits per symbol</strong>: 2 bits choose I, 2 bits choose Q.</p></>, changed: ['16 constellation points'] },
    { title: 'Gray coding', tag: 'technique', vals: ['00→−3', '01→−1', '11→+1 · 10→+3', '2 bits per axis'], body: <><p>Per axis: 00 → −3, 01 → −1, 11 → +1, 10 → +3 (neighbouring levels differ by one bit). First two bits → I, last two → Q. Example 1101 → I = +1, Q = −1.</p></>, changed: ['Gray per axis'] },
    { title: 'Waveform', tag: 'technique', vals: ['T_s = 0.5 ms', 'amp + phase change', '—'], body: <><p>Each symbol: s = I cos(2πf_c t) − Q sin(2πf_c t). Both the <strong>amplitude and phase</strong> of the result change from symbol to symbol, as the plot shows.</p></>, changed: ['Varying envelope'] },
    { title: 'Rates', tag: 'formula', vals: ['T_s = 0.5 ms', 'R_s = 2 ksym/s', 'R_b = 8 kbps'], body: <><p>R_s = 1/T_s = 1/0.5 ms = 2 ksym/s. R_b = k R_s = 4 × 2000 = <Hl>8 kbps</Hl>. 64-QAM: k = 6.</p></>, changed: ['R_b = 4R_s'] },
  ],
  scene: digitalScene('16qam', '11010110', (s) => ['16 points, 4 bits/symbol', 'I,Q ∈ {−3,−1,+1,+3}', 'Gray: 00→−3 01→−1 11→+1 10→+3', 'amplitude and phase vary per symbol', 'Rb = 4·Rs'][s]),
  Extras: () => (
    <>
      <DigitalLab scheme="16qam" />
      <Section kind="formula" n="3" title="Families, efficiency and an exam example">
        <Table head={['Scheme', 'Bits/symbol', 'Points', 'Typical use']} rows={[['4-QAM (QPSK)', '2', '4', 'Robust links'], ['16-QAM', '4', '16', 'Wi-Fi, LTE'], ['64-QAM', '6', '64', 'High data rate, needs good SNR'], ['256-QAM', '8', '256', 'Cable, 5G']]} />
        <Worked title="16-QAM, Gray coded, f_c = 2 kHz, T_s = 0.5 ms, bits 1101 0110" steps={[<>1101: I from 11 → +1, Q from 01 → −1 (with the per-axis Gray above)</>, <>0110: I from 01 → −1, Q from 10 → +3</>, <><Tex m="R_s=1/T_s=1/0.5\,\text{ms}=2\,\text{ksym/s}" /></>, <><Tex m="k=\log_2 16=4\Rightarrow R_b=4\times2000=8\,\text{kbps}" /></>]} answer="R_s = 2 ksym/s; R_b = 8 kbps" />
        <Callout kind="note">Mapping tables vary between textbooks and exam papers. In an exam, use the Gray table <em>given in the question</em>; the method (I and Q levels → s = I cos − Q sin, R_b = kR_s) is always the same.</Callout>
      </Section>
      <Section kind="check" n="4" title="Exercises">
        <Gen id="qm-g" gen={(r) => ({ rs: [10, 15, 20, 80, 250][Math.floor(r() * 5)], m: [16, 64][Math.floor(r() * 2)] })} render={(g) => (
          <Num id={`qm-1-${g.rs}-${g.m}`} q={<>{g.m}-QAM at {g.rs} ksym/s. What is the bit rate in kbps?</>} answer={g.rs * Math.log2(g.m)} abs={0.5} unit="kbps" solution={<><Tex m={`k=\\log_2${g.m}=${Math.log2(g.m)};\\;R_b=${g.rs}\\times${Math.log2(g.m)}=${g.rs * Math.log2(g.m)}\\,\\text{kbps}`} /></>} />
        )} />
        <Num id="qm-2" q="64-QAM carries how many bits per symbol?" answer={6} abs={0.01} solution={<>log₂64 = 6.</>} />
        <MCQ id="qm-3" q="16-QAM with Gray coding per axis: what 2 bits give I = +3?" opts={['00', '01', '11', '10']} answer={3} why="00→−3, 01→−1, 11→+1, 10→+3." />
        <MCQ id="qm-4" q="Why is 64-QAM used only when the channel is good?" opts={['Its symbols are packed close, so noise easily causes errors', 'It uses less bandwidth', 'It has no carrier', 'It only works on cables']} answer={0} why="Smaller distance between points → needs higher SNR." />
      </Section>
      <Takeaways items={['QAM varies amplitude and phase: s = I cos − Q sin.', '16-QAM: I,Q ∈ {−3,−1,+1,+3}, 4 bits/symbol. 64-QAM: 6 bits/symbol.', 'R_b = k·R_s with k = log₂M.', 'Higher order = more bits per Hz but needs more SNR.']} />
    </>
  ),
}

const bitrate: LessonDef = {
  id: 'bits-per-symbol', module: 'Modulation', title: 'Bits per symbol and bit rate', minutes: 12, level: 'Exam',
  lede: 'The modulation scheme decides how many bits each symbol carries. The symbol rate then turns that into a bit rate. Two formulas answer almost every rate question.',
  chips: [{ label: 'M', icon: 'grid' }, { label: 'k = log₂M', icon: 'bars' }, { label: 'R_b = R_s·k', icon: 'wave' }],
  legend: [{ color: '#2f86ce', label: 'symbols' }],
  learn: ['Use k = log₂ M', 'Use R_b = R_s × k (and R_s = R_b/k)', 'Solve “which scheme is needed for this bit rate?”'],
  formulas: [{ label: 'Bits per symbol', tex: 'k=\\log_2M' }, { label: 'Bit rate', tex: 'R_b=R_s\\,k' }, { label: 'Find the order', tex: 'M=2^{R_b/R_s}' }],
  terms: [['M', 'Number of constellation points (distinct symbols).'], ['R_s', 'Symbol rate (symbols per second, baud).'], ['R_b', 'Bit rate (bits per second).']],
  steps: [
    { title: 'Symbols carry bits', tag: 'idea', vals: ['M', '—', '—'], body: <><p>If a scheme has <strong>M</strong> distinct symbols, each symbol can represent <Hl>k = log₂ M</Hl> bits. BPSK M=2 → 1 bit; QPSK M=4 → 2; 8-PSK → 3; 16-QAM → 4; 32-QAM → 5; 64-QAM → 6.</p></>, changed: ['k = log₂ M'] },
    { title: 'From symbol rate to bit rate', tag: 'formula', vals: ['M', 'R_s', 'R_b = R_s·k'], body: <><p><Hl>R_b = R_s × k</Hl>. Example: QPSK at 100 ksym/s → 100 × 2 = 200 kbps.</p></>, changed: ['R_b = R_s k'] },
    { title: 'GSM vs EDGE', tag: 'technique', vals: ['M = 2 / 8', '270.833 ksym/s', '270.8 / 812.5 kbps'], body: <><p>GSM (GMSK, M=2, k=1): 270.833 ksym/s → <strong>270.833 kbps</strong> raw on a 200 kHz carrier. EDGE (8-PSK, k=3): same symbol rate → <strong>812.5 kbps</strong> raw, 3× faster. Real user rates are lower after coding and overhead.</p></>, changed: ['Same Rs, 3× the bits'] },
    { title: 'Which scheme do I need?', tag: 'technique', vals: ['R_b = 1 Mbps', 'R_s = 250 ksym/s', 'k = 4 → 16-QAM'], body: <><p>Need R_b = 1 Mbps at R_s = 250 ksym/s: k = R_b/R_s = 4 ⇒ M = 2⁴ = 16 ⇒ <strong>16-QAM</strong>.</p></>, changed: ['Work backwards'] },
  ],
  scene: ({ step, t }) => {
    const rows: [string, number][] = [['BPSK', 1], ['QPSK', 2], ['8-PSK', 3], ['16-QAM', 4], ['32-QAM', 5], ['64-QAM', 6]]
    return (
      <g>
        {rows.map(([n, k], i) => {
          const y = -105 + i * 36
          const hi = step === 0 || (step === 1 && k === 2) || (step === 2 && (k === 1 || k === 3)) || (step === 3 && k === 4)
          return (
            <g key={n} opacity={hi ? 1 : 0.3}>
              <Txt x={-215} y={y + 5} size={12} w={800} anchor="start">{n}</Txt>
              {Array.from({ length: 6 }).map((_, j) => <rect key={j} x={-130 + j * 34} y={y - 11} width={28} height={22} rx="5" fill={j < k ? (j === Math.floor(t * 3) % k ? '#e8834d' : '#b2d491') : 'var(--paper-2)'} stroke="#211e1b" strokeWidth="1.5" />)}
              <Txt x={90} y={y + 5} size={11.5} w={800} anchor="start">{`${k} bit${k > 1 ? 's' : ''} · M = ${1 << k}`}</Txt>
            </g>
          )
        })}
        {step === 1 && <Pill x={150} y={-60} text="100 ksym/s × 2 = 200 kbps" mono tone="good" size={10.5} />}
        {step === 2 && <><Pill x={160} y={-90} text="GMSK 270.8 kbps" mono tone="info" size={10.5} /><Pill x={160} y={0} text="8-PSK 812.5 kbps" mono tone="good" size={10.5} /></>}
        {step === 3 && <Pill x={160} y={30} text="1 Mbps ÷ 250 k = 4 → 16-QAM" mono tone="warn" size={10.5} />}
      </g>
    )
  },
  Extras: () => (
    <>
      <Section kind="formula" n="2" title="Worked examples (from the lecture)">
        <Table head={['#', 'Given', 'k', 'Calculation', 'Result']} rows={[
          ['1', 'QPSK, R_s = 100 ksym/s', '2', 'R_b = 100 × 2', '200 kbps'], ['2', '8-PSK (EDGE), R_s = 270.833 ksym/s', '3', 'R_b = 270.833 × 3', '812.5 kbps (raw)'],
          ['3', '64-QAM, R_s = 15 ksym/s', '6', 'R_b = 15 × 6', '90 kbps'], ['4', 'Need 1 Mbps with 16-QAM', '4', 'R_s = 1 000 000 / 4', '250 ksym/s'],
          ['5', 'Scheme with 5 bits/symbol', '5', 'M = 2⁵', '32 constellation points'],
        ]} />
        <Callout kind="note">GSM (GMSK): 1 bit/symbol → raw 270.833 kbps; EDGE (8-PSK): 3 bits/symbol → 812.5 kbps raw. Higher-order modulation increases the capacity of the same 200 kHz carrier, but needs a stronger signal.</Callout>
      </Section>
      <Section kind="check" n="3" title="Exercises">
        <Gen id="bs-g" gen={(r) => ({ m: [2, 4, 8, 16, 32, 64][Math.floor(r() * 6)], rs: [10, 15, 50, 80, 100][Math.floor(r() * 5)] })} render={(g) => (
          <Num id={`bs-1-${g.m}-${g.rs}`} q={<>A {g.m}-point constellation runs at {g.rs} ksym/s. Bit rate (kbps)?</>} answer={g.rs * Math.log2(g.m)} abs={0.5} unit="kbps" solution={<><Tex m={`k=\\log_2${g.m}=${Math.log2(g.m)};\\;R_b=${g.rs}\\times${Math.log2(g.m)}=${g.rs * Math.log2(g.m)}\\,\\text{kbps}`} /></>} />
        )} />
        <Num id="bs-2" q="A system sends 640 kb/s at 80 ksym/s. What is the QAM order M?" answer={256} abs={0.5} hint="k = R_b/R_s = 8." solution={<>k = 640/80 = 8 ⇒ M = 2⁸ = 256 (256-QAM).</>} />
        <Num id="bs-3" q="64-QAM at 15 ksym/s: bit rate in kb/s?" answer={90} abs={0.5} unit="kbps" solution={<>R_b = 15 × 6 = 90 kb/s.</>} />
        <Num id="bs-4" q="You need 1 Mbps using 16-QAM. What symbol rate (ksym/s)?" answer={250} abs={0.5} unit="ksym/s" solution={<>R_s = 1000/4 = 250 ksym/s.</>} />
        <Num id="bs-5" q="A scheme carries 5 bits/symbol. How many constellation points?" answer={32} abs={0.01} solution={<>M = 2⁵ = 32.</>} />
      </Section>
      <Takeaways items={['k = log₂ M. R_b = R_s × k. R_s = R_b / k. M = 2^k.', 'GSM GMSK: 1 bit/sym → 270.833 kbps raw; EDGE 8-PSK: 3 bits/sym → 812.5 kbps raw.', 'QPSK 100 ksym/s → 200 kbps; 64-QAM 15 ksym/s → 90 kbps; 1 Mbps at 16-QAM → 250 ksym/s.']} />
    </>
  ),
}

export const D: LessonDef[] = [carrier, am, fmL, pm, digi, ask, fsk, bpsk, qpsk, psk8, qam, bitrate]
void Ico; void Rings; void Hl; void Link
