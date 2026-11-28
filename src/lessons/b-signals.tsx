import { useState } from 'react'
import { Block, Building, Ico, Link, Packet, Pill, Rings, Stream, Tile, Tower, Txt, Waveform, type LessonDef, type Pt } from '../ui/stage'
import { Callout, Gen, Hl, MCQ, Num, Play, Readouts, Section, Seg, Slider, Table, Takeaways, Tile as Card, Tiles, Worked } from '../ui/kit'
import { F, Tex } from '../ui/Tex'
import { fmt, fmtFreq, fmtLen, clamp } from '../lib/math'

const TAU = Math.PI * 2

/** A 2-D "oscilloscope" board drawn inside the iso scene */
export function Board({ x = 0, y = -20, w = 440, h = 170, children }: { x?: number; y?: number; w?: number; h?: number; children?: React.ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2 + 3} y={-h / 2 + 4} width={w} height={h} rx="12" fill="#211e1b" opacity=".85" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="12" fill="var(--pill-bg)" stroke="#211e1b" strokeWidth="1.8" />
      <path d={`M${-w / 2 + 28},0 H${w / 2 - 14}`} stroke="#8b847a" strokeWidth="1.2" strokeDasharray="4 4" />
      <path d={`M${-w / 2 + 28},${-h / 2 + 12} V${h / 2 - 12}`} stroke="#211e1b" strokeWidth="1.5" />
      {children}
    </g>
  )
}

/* =========================================================================
   B1  What is a signal
   ========================================================================= */
const signal: LessonDef = {
  id: 'signal', module: 'Signals & media', title: 'What is a signal?', minutes: 10, level: 'Beginner',
  lede: 'Everything in this course is built on one idea: information riding on a wave. Learn the three knobs of a wave (amplitude, frequency, phase) and half of modulation is already clear.',
  chips: [{ label: 'Amplitude A', icon: 'bars' }, { label: 'Frequency f', icon: 'wave' }, { label: 'Period T', icon: 'clock' }, { label: 'Phase φ', icon: 'grid' }],
  legend: [{ color: '#2f86ce', label: 'the signal' }, { color: '#d0683a', label: 'reference / shifted' }],
  learn: ['Say what a signal is in one sentence', 'Name and measure amplitude, frequency, phase', 'Tell analog from digital signals'],
  formulas: [{ label: 'Sine signal', tex: 's(t)=A\\sin(2\\pi f t+\\phi)' }, { label: 'Period ↔ frequency', tex: 'f=\\dfrac{1}{T}\\qquad T=\\dfrac{1}{f}' }],
  terms: [['Signal', 'A time-varying physical quantity that represents information.'], ['Hertz (Hz)', 'Cycles per second.'], ['Radian', 'Angle unit; a full cycle is 2π rad = 360°.'], ['Bit', 'A binary digit: 0 or 1.']],
  steps: [
    { title: 'A signal carries information', tag: 'idea', vals: ['—', '—', '—', '—'],
      body: <><p>A <Hl>signal</Hl> is a <strong>time-varying physical quantity</strong> that represents information: a voltage, a light intensity, a radio field.</p><p>Analog signals change continuously. Digital information is bits (0 and 1) that are then encoded or modulated onto a physical signal.</p></>, changed: ['A wave moves across the screen'] },
    { title: 'Amplitude (how big)', tag: 'technique', vals: ['A = 1 V', '—', '—', '—'],
      body: <><p><strong>Amplitude A</strong> is the maximum height of the wave, its signal strength. Measured in volts or power.</p><p>Bigger amplitude = stronger signal.</p></>, changed: ['A marked on the vertical axis'] },
    { title: 'Frequency & period (how fast)', tag: 'technique', vals: ['1 V', 'f = 2 Hz', 'T = 0.5 s', '—'],
      body: <><p><strong>Frequency f</strong> = number of cycles per second, in hertz. <strong>Period T</strong> = time for one full cycle, in seconds.</p><p>They are inverses: <Hl>f = 1/T</Hl>. If a wave repeats every 0.5 s, it has f = 2 Hz.</p></>, changed: ['One full cycle highlighted'] },
    { title: 'Phase (where it starts)', tag: 'technique', vals: ['1 V', '2 Hz', '0.5 s', 'φ = 90°'],
      body: <><p><strong>Phase φ</strong> is the position of the wave inside its cycle at t = 0, in degrees or radians. It is a <strong>time shift</strong> relative to a reference.</p><p>The orange wave is the blue wave shifted by 90° (π/2 rad).</p></>, changed: ['Orange wave shifted by φ'] },
    { title: 'Analog: voice', tag: 'technique', vals: ['varies', 'varies', '—', '—'],
      body: <><p>A microphone turns sound into a <strong>continuously varying</strong> voltage: an <Hl>analog signal</Hl>. Every instant can take any value in a range.</p></>, changed: ['Smooth, continuous curve'] },
    { title: 'Digital: bits', tag: 'technique', vals: ['2 levels', '—', 'bit time', '—'],
      body: <><p>Digital information is a string of bits, e.g. 1 0 1 1 0 1 0. To send them, the transmitter must <strong>encode or modulate</strong> them onto a physical signal (a carrier).</p></>, changed: ['Two levels: 1 and 0'] },
  ],
  scene: ({ step, t }) => {
    const phase = step === 3 ? Math.PI / 2 : 0
    const cycles = 2.2
    const sp = t * 1.4
    const W = 440
    const A = 1
    const L = -W / 2 + 28
    const fn = (u: number, ph = 0) => A * Math.sin(TAU * cycles * u - sp + ph)
    const bits = [1, 0, 1, 1, 0, 1, 0]
    const analog = (u: number) => 0.6 * Math.sin(TAU * 1.5 * u + 0.5 * Math.sin(TAU * 3.7 * u + sp * 0.3) - sp * 0.4) * (0.7 + 0.3 * Math.sin(TAU * 0.9 * u))
    return (
      <g>
        <Board>
          {step <= 3 && <Waveform x={L} y={0} w={W - 46} h={140} fn={(u) => fn(u)} color="var(--wave-a)" sw={3} />}
          {step === 3 && <Waveform x={L} y={0} w={W - 46} h={140} fn={(u) => fn(u, phase)} color="var(--wave-b)" sw={3} />}
          {step === 4 && <Waveform x={L} y={0} w={W - 46} h={140} fn={analog} color="var(--wave-a)" sw={3} />}
          {step === 5 && (
            <g>
              {bits.map((b, i) => <g key={i}><rect x={L + i * ((W - 46) / 7)} y={b ? -50 : 30} width={(W - 46) / 7} height={20} fill={b ? 'var(--wave-a)' : 'var(--wave-b)'} opacity=".25" /><Txt x={L + i * ((W - 46) / 7) + (W - 46) / 14} y={b ? -56 : 62} size={12} w={800}>{b}</Txt></g>)}
              <path d={bits.map((b, i) => `${i ? 'L' : 'M'}${L + i * ((W - 46) / 7)},${b ? -40 : 40} L${L + (i + 1) * ((W - 46) / 7)},${b ? -40 : 40}`).join(' ')} fill="none" stroke="var(--wave-a)" strokeWidth="3" />
            </g>
          )}
          {step === 1 && (
            <g>
              <Link pts={[[L + 60, 0], [L + 60, -62]]} arrow="both" color="o" />
              <Pill x={L + 60} y={-80} text="A (amplitude)" tone="warn" size={10} />
            </g>
          )}
          {step === 2 && (
            <g>
              <path d={`M${L},62 H${L + (W - 46) / cycles}`} stroke="#d0683a" strokeWidth="2.4" markerEnd="url(#arrow-o)" markerStart="url(#arrow-o)" />
              <Pill x={L + (W - 46) / cycles / 2} y={78} text="one period T = 1/f" tone="warn" size={10} />
            </g>
          )}
          <Txt x={W / 2 - 24} y={-4} size={9.5} anchor="end" op={0.6}>t</Txt>
          <Txt x={L - 4} y={-70} size={9.5} anchor="end" op={0.6}>V</Txt>
        </Board>
        <Pill x={0} y={110} text={['s(t) = A sin(2πft + φ)', 'bigger A = stronger', 'f = 1/T', 'φ shifts the wave in time', 'analog: any value, always changing', 'digital: bits → encode/modulate'][step]} mono tone="violet" />
        <Block x={-230} y={120} a={20} h={10} tone="orange" icon="mic" iconSize={14} opacity={step >= 4 ? 1 : 0.4} />
        <Block x={230} y={120} a={20} h={10} tone="blue" icon="bars" iconSize={14} opacity={step === 5 ? 1 : 0.4} />
      </g>
    )
  },
  Extras: () => {
    const [A, setA] = useState(1)
    const [f, setF] = useState(2)
    const [ph, setPh] = useState(0)
    const W = 600, H = 200
    const pts = Array.from({ length: 241 }, (_, i) => { const t = (i / 240) * 2; return `${i ? 'L' : 'M'}${(t / 2) * W},${H / 2 - (A * Math.sin(TAU * f * t + (ph * Math.PI) / 180)) * 80}` }).join(' ')
    return (
      <>
        <Section kind="play" n="2" title="Play: the three knobs">
          <Play title="s(t) = A·sin(2πft + φ)   (2 seconds shown)">
            <div className="canvas-wrap"><svg className="viz" viewBox={`0 0 ${W} ${H}`}>
              <path d={`M0 ${H / 2} H${W}`} stroke="var(--muted-2)" strokeDasharray="4 4" /><path d={pts} fill="none" stroke="var(--wave-a)" strokeWidth="2.6" />
              {Array.from({ length: Math.floor(2 * f) }).map((_, i) => <path key={i} d={`M${((i + 1) / f / 2) * W} ${H / 2 - 6} v12`} stroke="var(--rust)" strokeWidth="2" />)}
            </svg></div>
            <div className="row" style={{ marginTop: 10 }}>
              <Slider label="Amplitude A (V)" value={A} min={0.2} max={1.2} step={0.1} onChange={setA} show={(v) => v.toFixed(1)} />
              <Slider label="Frequency f (Hz)" value={f} min={1} max={8} step={1} onChange={setF} />
              <Slider label="Phase φ (°)" value={ph} min={0} max={360} step={15} onChange={setPh} />
            </div>
            <Readouts items={[['Period T = 1/f', fmt(1 / f, 3) + ' s'], ['Cycles in 2 s', String(2 * f)], ['Phase', fmt((ph * Math.PI) / 180, 2) + ' rad']]} />
          </Play>
        </Section>
        <Section kind="formula" n="3" title="Units to know">
          <F m="s(t)=A\sin(2\pi f t+\phi)" big />
          <div className="legend"><span><b>A</b>: amplitude (V)</span><span><b>f</b>: frequency (Hz)</span><span><b>φ</b>: phase (rad or °)</span><span><b>T</b>: period (s), T = 1/f</span></div>
          <Table head={['Property', 'Meaning', 'Unit']} rows={[
            ['Amplitude (A)', 'Maximum value/height of the signal; its strength', 'volts or power'],
            ['Frequency (f)', 'Number of cycles per second; f = 1/T', 'hertz (Hz)'],
            ['Phase (φ)', 'Position of the signal within its cycle; a time shift vs a reference', 'degrees (°) or radians'],
            ['Period (T)', 'Time for one complete cycle', 'seconds'],
          ]} />
        </Section>
        <Section kind="worked" n="4" title="Worked examples">
          <Worked title="A signal repeats every 0.5 ms. What is its frequency?" steps={[<>Use <Tex m="f=1/T" />.</>, <><Tex m="f = 1/(0.5\times10^{-3}\,\text{s}) = 2000\,\text{Hz}" /></>]} answer="2 kHz" />
        </Section>
        <Section kind="check" n="5" title="Exercises">
          <Num id="sig-1" q={<>A signal has frequency 50 Hz. What is its period in <strong>milliseconds</strong>?</>} answer={20} unit="ms" hint="T = 1/f, then convert seconds to ms." solution={<><Tex m="T=1/50=0.02\,\text{s}=20\,\text{ms}" /></>} />
          <Num id="sig-2" q={<>A wave has period 0.25 µs. What is its frequency in <strong>MHz</strong>?</>} answer={4} unit="MHz" hint="0.25 µs = 0.25×10⁻⁶ s." solution={<><Tex m="f=1/(0.25\times10^{-6})=4\times10^{6}\,\text{Hz}=4\,\text{MHz}" /></>} />
          <MCQ id="sig-3" q="Which property is a time shift relative to a reference wave?" opts={['Amplitude', 'Frequency', 'Phase', 'Period']} answer={2} why="Phase φ is the position inside the cycle at t = 0, i.e. a time shift." />
          <MCQ id="sig-4" q="A microphone output voltage varies continuously with the sound. It is…" opts={['A digital signal', 'An analog signal', 'A modulated bit stream', 'A baseband binary signal']} answer={1} why="Analog signals take continuously varying values. Digital information is bits that must be encoded or modulated." />
        </Section>
        <Takeaways items={['Signal: time-varying physical quantity that represents information.', 's(t) = A sin(2πft + φ): amplitude (strength), frequency (cycles/s), phase (time shift).', 'f = 1/T and T = 1/f. Frequency in Hz; period in seconds.', 'Analog = continuous (voice). Digital = bits that are encoded/modulated onto a physical signal.']} />
      </>
    )
  },
}

/* =========================================================================
   B2  Guided transmission
   ========================================================================= */
const MEDIA = [
  { n: 'Optical fibre', ic: 'fibre', tone: 'blue' as const, carries: 'Light pulses (optical signals)', band: '1.35 – 1.5 µm (infrared light)', range: 'Long haul / metro: tens to hundreds of km' },
  { n: 'Coaxial cable', ic: 'cable', tone: 'orange' as const, carries: 'Electrical signals (analog or digital)', band: 'Up to 500 MHz', range: 'About 40 m (typical segment length)' },
  { n: 'Twisted pair (plain)', ic: 'cable', tone: 'yellow' as const, carries: 'Uncoded electrical signals', band: 'Up to 100 kHz', range: 'Up to ~2 km (voice, lower data rates)' },
  { n: 'Twisted pair (coded)', ic: 'cable', tone: 'green' as const, carries: 'Coded high-rate electrical signals (e.g. Ethernet)', band: 'Up to 200 MHz (Cat 6/6A)', range: 'About 100 m (typical Ethernet segment)' },
  { n: 'Power line', ic: 'bolt', tone: 'purple' as const, carries: 'Signals on power wires (power-line comms)', band: '10 – 525 kHz', range: 'Long range on existing power plant (up to several km)' },
]
const guided: LessonDef = {
  id: 'guided', module: 'Signals & media', title: 'Guided transmission: cables & fibre', minutes: 8, level: 'Core',
  lede: 'Guided means the signal is steered along a physical path. Five media to know, with their band and reach.',
  chips: [{ label: 'Medium', icon: 'cable' }, { label: 'Bandwidth', icon: 'wave' }, { label: 'Reach', icon: 'pin' }],
  legend: [{ color: '#e8834d', label: 'signal in the medium' }],
  learn: ['List the five guided media', 'Match each to what it carries, its band and its reach', 'State advantages and disadvantages of guided media'],
  terms: [['Guided medium', 'A physical conductor (copper, glass fibre) that directs the signal.'], ['µm', 'Micrometre, 10⁻⁶ m. Fibre light is ~1.4 µm (infrared).'], ['Multiplexing', 'Letting many signals share one cable.']],
  steps: [
    { title: 'Why guided?', tag: 'idea', vals: ['—', '—', '—'], body: <><p>In <strong>guided</strong> transmission, signals travel through a physical medium that directs them: cables or fibre. The path is fixed, which gives lower external interference.</p></>, changed: ['Five media lined up'] },
    ...MEDIA.map((m, i) => ({
      title: m.n, tag: 'technique' as const, vals: [m.n.replace('Twisted pair ', 'TP '), m.band.split(' (')[0], m.range.split(' (')[0].split(':')[0]],
      body: <><p><strong>Carries:</strong> {m.carries}.</p><p><strong>Band:</strong> {m.band}.</p><p><strong>Typical range:</strong> {m.range}.</p></>, changed: [`${m.n}: ${m.band.split(' (')[0]}`],
    })),
    { title: 'Pros and cons', tag: 'solution' as const, vals: ['all', '—', '—'], body: <><p><strong>Advantages:</strong> directed path → less external interference; many sources can share one cable by multiplexing; fixed ends → stable and reliable; widely used for long-distance high-speed links.</p><p><strong>Disadvantages:</strong> no mobility; physical installation and maintenance; limited distance for some media; damage (cuts, ageing); fibre costs more.</p></>, changed: ['Stable, but not mobile'] },
  ],
  scene: ({ step, t }) => {
    const sel = step >= 1 && step <= 5 ? step - 1 : -1
    return (
      <g>
        {MEDIA.map((m, i) => {
          const x = -200 + i * 100
          const y = -10 + (i % 2) * 10
          return (
            <g key={m.n} opacity={sel === -1 || sel === i ? 1 : 0.35}>
              <Block x={x} y={y} a={32} h={30} tone={m.tone} icon={m.ic} pulse={sel === i ? (Math.sin(t * 5) + 1) / 2 : 0} />
              <Txt x={x} y={y + 60} size={9.5} w={800}>{m.n.replace('Twisted pair ', 'TP ')}</Txt>
            </g>
          )
        })}
        {sel >= 0 && (() => {
          const x = -200 + sel * 100
          const pts: Pt[] = [[x - 60, 100], [x + 60, 100]]
          return <g><Link pts={pts} arrow="none" width={5} /><Stream pts={pts} t={t} n={4} speed={0.5} /><Pill x={x} y={128} text={MEDIA[sel].band.split(' (')[0]} tone="warn" size={10} /></g>
        })()}
        {step === 6 && (
          <g className="fade-in">
            <Pill x={-150} y={-100} text="✓ lower interference" tone="good" /><Pill x={-150} y={-70} text="✓ stable, reliable" tone="good" />
            <Pill x={150} y={-100} text="✗ no mobility" tone="bad" /><Pill x={150} y={-70} text="✗ installation / damage" tone="bad" />
          </g>
        )}
      </g>
    )
  },
  Extras: () => (
    <>
      <Section kind="formula" n="2" title="The comparison table (memorise the bands)">
        <Table head={['Medium', 'Carries', 'Band / wavelength', 'Typical range']} rows={MEDIA.map((m) => [m.n, m.carries, m.band, m.range])} />
        <Callout kind="exam">Bands to recall: fibre ≈ 1.35–1.5 µm · coax ≈ 500 MHz · plain twisted pair ≈ 100 kHz · Cat 6/6A ≈ 200 MHz · power line 10–525 kHz.</Callout>
      </Section>
      <Section kind="worked" n="3" title="Advantages and disadvantages">
        <Tiles>
          <Card tone="g" title="Advantages"><ul><li>Directed path → lower external interference</li><li>Many sources can share one cable (multiplexing)</li><li>Both ends fixed → stable and reliable</li><li>Widely used for long-distance, high-speed links</li></ul></Card>
          <Card tone="r" title="Disadvantages"><ul><li>No mobility of the transmission point</li><li>Physical installation and maintenance required</li><li>Distance limited for some media (e.g. copper)</li><li>Affected by physical damage (cuts, ageing)</li><li>Higher initial cost for fibre infrastructure</li></ul></Card>
        </Tiles>
      </Section>
      <Section kind="check" n="4" title="Check yourself">
        <MCQ id="gd-1" q="Which medium carries light pulses at about 1.35–1.5 µm?" opts={['Coaxial cable', 'Optical fibre', 'Coded twisted pair', 'Power line']} answer={1} why="Optical fibre uses infrared light of about 1.35–1.5 µm and reaches tens to hundreds of km." />
        <MCQ id="gd-2" q="Typical Ethernet over Cat 6/6A: bandwidth and segment length?" opts={['100 kHz, 2 km', '200 MHz, 100 m', '500 MHz, 40 m', '525 kHz, several km']} answer={1} why="Coded twisted pair: up to 200 MHz, about 100 m." />
        <MCQ id="gd-3" q="Which is a disadvantage of guided media?" opts={['More interference than radio', 'No mobility of the transmission point', 'Cannot be multiplexed', 'Unstable paths']} answer={1} why="Guided media tie both ends to a fixed physical path." />
      </Section>
      <Takeaways items={['Guided = physical medium: fibre, coax, twisted pair (plain/coded), power line.', 'Fibre: light, ~1.35–1.5 µm, long haul. Coax: up to 500 MHz, ~40 m. Plain TP: 100 kHz, ~2 km. Cat 6/6A: 200 MHz, ~100 m. Power line: 10–525 kHz.', 'Pros: low interference, multiplexing, stable. Cons: no mobility, installation, damage, cost.']} />
    </>
  ),
}

/* =========================================================================
   B3  Unguided & the master formula
   ========================================================================= */
const BANDS = [
  { n: 'VLF–LF', lo: 3e3, hi: 3e5 }, { n: 'MF (AM radio)', lo: 3e5, hi: 3e6 }, { n: 'HF', lo: 3e6, hi: 3e7 }, { n: 'VHF (FM, TV)', lo: 3e7, hi: 3e8 },
  { n: 'UHF (GSM, 3G, DAB)', lo: 3e8, hi: 3e9 }, { n: 'SHF / microwave (Wi-Fi, 5 GHz)', lo: 3e9, hi: 3e10 }, { n: 'EHF / mmWave (5G)', lo: 3e10, hi: 3e11 }, { n: 'Infrared', lo: 3e11, hi: 4e14 },
]
const bandOf = (f: number) => BANDS.find((b) => f >= b.lo && f < b.hi)?.n ?? (f < 3e3 ? 'below VLF' : 'visible light / beyond')
const unguided: LessonDef = {
  id: 'unguided', module: 'Signals & media', title: 'Unguided transmission & the master formula', minutes: 14, level: 'Exam',
  lede: 'Radio waves go through free space. One formula links their frequency to their wavelength, and it appears in almost every wireless calculation: f = 300 / λ.',
  chips: [{ label: 'Frequency f', icon: 'wave' }, { label: 'Wavelength λ', icon: 'scale' }, { label: 'Quarter-wave', icon: 'tower' }],
  legend: [{ color: '#2f86ce', label: 'radio wave' }],
  learn: ['Explain what unguided transmission is', 'Use c = fλ and the shortcut f(MHz) = 300 / λ(m)', 'Convert units without the classic mistakes'],
  formulas: [{ label: 'Master formula', tex: 'f\\,(\\text{MHz})=\\dfrac{300}{\\lambda\\,(\\text{m})}' }, { label: 'Speed of light', tex: 'c=f\\lambda,\\; c=3\\times10^{8}\\,\\text{m/s}' }, { label: 'Wavelength', tex: '\\lambda=\\dfrac{c}{f}=\\dfrac{0.3}{f\\,(\\text{GHz})}\\,\\text{m}' }],
  terms: [['Unguided', 'Signal radiates freely through space; no cable steers it.'], ['Wavelength λ', 'Distance between two successive wave peaks, in metres.'], ['c', 'Speed of light in free space, 3 × 10⁸ m/s.'], ['1 GHz', '10⁹ Hz = 1000 MHz.']],
  steps: [
    { title: 'Wireless = free space', tag: 'idea', vals: ['—', '—', '—'], body: <><p>In <strong>unguided</strong> transmission, electrical signals are converted into <Hl>electromagnetic radiation</Hl> and launched by an <strong>antenna</strong>. Free space (air) is the medium.</p><p>Mobility is easy, but the channel is less predictable: fading, interference, obstacles.</p></>, changed: ['Antenna launches waves'] },
    { title: 'Waves spread, reflect, bend', tag: 'idea', vals: ['—', '—', '—'], body: <><p>Radio waves propagate and can be <strong>reflected</strong>, <strong>diffracted</strong> and <strong>scattered</strong> (refracted too, through layers of air). We study these in the propagation lessons.</p></>, changed: ['Building: reflection, diffraction'] },
    { title: 'Wavelength', tag: 'technique', vals: ['1 GHz', '30 cm', '7.5 cm'], body: <><p><strong>Wavelength λ</strong> is the distance between two successive peaks. Higher frequency → shorter wavelength.</p><p>All radio waves travel at the speed of light in free space: <Hl>c = 3×10⁸ m/s</Hl>.</p></>, changed: ['λ marked on the wave'] },
    { title: 'The master formula', tag: 'formula', vals: ['f(MHz)', 'λ(m)', 'λ/4'], body: <><p>Since c = fλ, put f in MHz and λ in metres: <Hl>f = 300 / λ MHz</Hl>. (3×10⁸ m/s = 300 MHz·m.)</p><p>Or turn it around: λ = 300 / f(MHz) metres, and λ = 0.3 / f(GHz) metres.</p></>, changed: ['f · λ = 300 locked together'] },
    { title: 'Worked: λ = 0.33 m', tag: 'solution', vals: ['909 MHz', '0.33 m', '8.3 cm'], body: <><p>f = 300 / 0.33 = <strong>909 MHz</strong>: the GSM 900 band.</p><p>λ = 12.5 cm = 0.125 m → f = 300/0.125 = <strong>2400 MHz</strong>: Wi-Fi 2.4 GHz.</p></>, changed: ['GSM 900 and Wi-Fi 2.4 GHz'] },
    { title: 'The exam trap', tag: 'exam', vals: ['—', 'convert!', '—'], body: <><p>The formula only works with <strong>λ in metres</strong>. If you are given 12.5 cm, convert to 0.125 m first. Writing 12.5 instead gives 24 MHz, which is wrong.</p></>, changed: ['Always convert cm → m first'] },
  ],
  scene: ({ step, t }) => {
    const ex = step <= 2 ? 0 : 1
    const L = step >= 2 ? (step === 4 ? 0.33 : 0.6) : 1
    const ampl = 24
    const lamPx = step === 4 ? 66 : step === 3 ? 100 : 100
    const wy = 40
    return (
      <g>
        <Tile x={0} y={80} a={180} tone="green" opacity={0.3} />
        <Tower x={-190} y={70} t={t} scale={1.2} />
        <Ico name="phone" x={190} y={70} size={28} />
        {step >= 1 && <Rings x={-190} y={70} t={t} maxR={150} count={3} />}
        <g>
          <Waveform x={-150} y={wy - 50} w={330} h={ampl * 2} fn={(u) => Math.sin((u * 330) / lamPx * TAU - t * 3)} color="var(--wave-a)" sw={3} />
          {step >= 2 && <g>
            <path d={`M${-150 + 55},${wy - 90} h${lamPx}`} stroke="#d0683a" strokeWidth="2.4" markerStart="url(#arrow-o)" markerEnd="url(#arrow-o)" />
            <Pill x={-150 + 55 + lamPx / 2} y={wy - 108} text="λ" tone="warn" />
          </g>}
        </g>
        {step === 1 && (
          <g className="fade-in">
            <Building x={0} y={100} a={26} h={44} tone="slab" />
            <Pill x={0} y={60} text="reflect · diffract · scatter" tone="info" size={9.5} />
          </g>
        )}
        {step >= 3 && <Pill x={0} y={-130} text="f (MHz) = 300 / λ (m)" mono tone="violet" size={13} />}
        {step === 4 && <><Pill x={-120} y={118} text="0.33 m → 909 MHz" mono tone="good" /><Pill x={120} y={118} text="0.125 m → 2400 MHz" mono tone="good" /></>}
        {step === 5 && <><Pill x={-100} y={118} text="12.5 → 24 MHz ✗" mono tone="bad" /><Pill x={110} y={118} text="0.125 → 2400 MHz ✓" mono tone="good" /></>}
        <Txt x={0} y={150} size={0}>{ex}{L}</Txt>
      </g>
    )
  },
  Extras: () => {
    const [lf, setLf] = useState(Math.log10(900))
    const f = Math.pow(10, lf) * 1e6
    const lam = 3e8 / f
    const U = [['MHz', 1e6], ['kHz', 1e3], ['GHz', 1e9]] as const
    void U
    return (
      <>
        <Section kind="play" n="2" title="Play: slide the frequency, watch the wavelength">
          <Play title="Frequency from 1 MHz to 100 GHz (log scale)">
            <Slider label="Frequency" value={lf} min={0} max={5} step={0.01} onChange={setLf} show={() => fmtFreq(f)} />
            <svg className="viz" viewBox="0 0 600 120" style={{ marginTop: 8 }}>
              <path d={Array.from({ length: 301 }, (_, i) => `${i ? 'L' : 'M'}${i * 2},${60 - Math.sin((i * 2) / Math.max(4, Math.min(300, 300 * lam / 3)) * TAU) * 34}`).join(' ')} fill="none" stroke="var(--wave-a)" strokeWidth="2.4" />
              <text x="8" y="14" fontSize="10" className="muted">visual wave width shows how λ compares across the slider (clipped at 1 m)</text>
            </svg>
            <Readouts items={[['Wavelength λ = c/f', fmtLen(lam)], ['λ/2 dipole', fmtLen(lam / 2)], ['λ/4 monopole', fmtLen(lam / 4)], ['f = 300/λ check', fmt(300 / lam) + ' MHz'], ['Band', bandOf(f)]]} />
          </Play>
        </Section>
        <Section kind="formula" n="3" title="Conversions and worked examples">
          <F m="f\,(\text{MHz})=\dfrac{300}{\lambda\,(\text{m})}" big />
          <Table head={['If you are given', 'Convert first', 'Then']} rows={[
            ['λ in cm', '÷ 100 → metres', 'f (MHz) = 300 / λ (m)'], ['λ in m', 'already in metres', 'f (MHz) = 300 / λ (m)'],
            ['f in MHz', 'already in MHz', 'λ (m) = 300 / f (MHz)'], ['f in GHz', '× 1000 → MHz, or use λ = 0.3 / f(GHz)', 'λ (m) = 0.3 / f (GHz)'],
          ]} />
          <Table head={['#', 'Question', 'Working', 'Answer']} rows={[
            ['1', 'λ = 0.33 m. Find f.', 'f = 300 / 0.33', '909 MHz (GSM 900)'], ['2', 'λ = 12.5 cm. Find f.', 'f = 300 / 0.125', '2400 MHz = 2.4 GHz'],
            ['3', 'f = 1800 MHz. Find λ.', 'λ = 300 / 1800', '0.167 m = 16.7 cm'], ['4', 'f = 5 GHz. Find λ.', 'λ = 0.3 / 5', '0.06 m = 6 cm'],
            ['5', 'FM 90 MHz. Find λ.', 'λ = 300 / 90', '3.33 m'], ['6', 'f = 28 GHz (mmWave). Find λ.', 'λ = 0.3 / 28', '0.0107 m = 1.07 cm'],
          ]} />
          <Callout kind="trap">Always convert cm → m <em>before</em> using 300/λ. Writing 12.5 instead of 0.125 gives a wrong answer by a factor of 100. Use consistent units: f in Hz (or MHz/GHz) and λ in metres. Use c = 3×10⁸ m/s (or 0.3 when f is in GHz).</Callout>
        </Section>
        <Section kind="check" n="4" title="Exercises (fresh numbers each time)">
          <Gen id="un-g1" gen={(r) => { const f = [433, 868, 900, 1800, 1900, 2100, 2600][Math.floor(r() * 7)]; return { f } }} render={(g) => (
            <Num id={`un-1-${g.f}`} q={<>A system runs at <strong>{g.f} MHz</strong>. What is its wavelength in <strong>metres</strong>?</>} answer={300 / g.f} unit="m" hint="λ = 300 / f(MHz)." solution={<><Tex m={`\\lambda=300/${g.f}=${(300 / g.f).toFixed(3)}\\,\\text{m}`} /></>} />
          )} />
          <Gen id="un-g2" gen={(r) => { const cm = [6, 8.3, 12.5, 16.7, 25, 33][Math.floor(r() * 6)]; return { cm } }} render={(g) => (
            <Num id={`un-2-${g.cm}`} q={<>A wavelength is <strong>{g.cm} cm</strong>. What is the frequency in <strong>MHz</strong>?</>} answer={300 / (g.cm / 100)} unit="MHz" tol={0.03} hint="Convert cm to m first!" solution={<><Tex m={`\\lambda=${g.cm}\\,\\text{cm}=${g.cm / 100}\\,\\text{m}\\Rightarrow f=300/${g.cm / 100}=${(300 / (g.cm / 100)).toFixed(1)}\\,\\text{MHz}`} /></>} />
          )} />
          <Num id="un-3" q={<>Find the wavelength of a 28 GHz mmWave 5G signal in <strong>centimetres</strong>.</>} answer={1.07} abs={0.03} unit="cm" hint="λ = 0.3 / f(GHz) metres." solution={<><Tex m="\lambda=0.3/28=0.0107\,\text{m}=1.07\,\text{cm}" /></>} />
          <MCQ id="un-4" q="Which statement about unguided transmission is correct?" opts={['Signals follow a cable', 'Electrical signals are converted to electromagnetic radiation launched by an antenna', 'It can only be used for fixed links', 'The medium is predictable and noise-free']} answer={1} why="Unguided = wireless through free space. Mobility is easy, but the channel is less predictable." />
        </Section>
        <Takeaways items={['Unguided = radio waves in free space, launched by an antenna; supports mobility, less predictable.', 'c = 3×10⁸ m/s. f (MHz) = 300 / λ (m). λ (m) = 300 / f (MHz) = 0.3 / f (GHz).', 'Convert cm → m before using the formula. 1 GHz = 1000 MHz.', 'Anchors: 909 MHz ↔ 0.33 m (GSM 900); 2.4 GHz ↔ 12.5 cm (Wi-Fi); 1800 MHz ↔ 16.7 cm.']} />
      </>
    )
  },
}

/* =========================================================================
   B4  Frequency vs bandwidth
   ========================================================================= */
const freqbw: LessonDef = {
  id: 'freq-bandwidth', module: 'Signals & media', title: 'Frequency vs bandwidth', minutes: 8, level: 'Core',
  lede: 'Two words people mix up. Frequency says WHERE on the spectrum a signal sits. Bandwidth says HOW WIDE a slice it occupies.',
  chips: [{ label: 'Centre f', icon: 'pin' }, { label: 'Bandwidth', icon: 'scale' }, { label: 'Edges', icon: 'wave' }],
  legend: [{ color: '#d0683a', label: 'centre frequency' }, { color: '#2f86ce', label: 'occupied band' }],
  learn: ['Say what frequency tells you', 'Say what bandwidth tells you', 'Work the 2.4 GHz Wi-Fi channel example'],
  formulas: [{ label: 'Bandwidth', tex: 'B=f_{\\text{high}}-f_{\\text{low}}' }],
  terms: [['Centre frequency', 'The middle of the band a channel occupies.'], ['Bandwidth', 'Width of the occupied frequency range (Hz).'], ['Channel', 'A slice of spectrum assigned to one signal.']],
  steps: [
    { title: 'Frequency = location', tag: 'idea', vals: ['2.42 GHz', '—', '—'], body: <><p>Frequency identifies <Hl>where a signal is located</Hl> on the spectrum. For a channel, it is the <strong>centre (carrier) frequency</strong>.</p><p>Example: the 2.4 GHz Wi-Fi band, with this channel centred at 2.42 GHz.</p></>, changed: ['Centre marker at 2.42 GHz'] },
    { title: 'Bandwidth = width', tag: 'idea', vals: ['2.42 GHz', '20 MHz', '2.41–2.43'], body: <><p>Bandwidth is the <Hl>width</Hl> of the occupied frequency range, in Hz (kHz, MHz, GHz).</p><p>A 20 MHz Wi-Fi channel occupies 2.41 GHz to 2.43 GHz.</p></>, changed: ['Band edges drawn'] },
    { title: 'Same centre, wider band', tag: 'technique', vals: ['2.42 GHz', '40 MHz', '2.40–2.44'], body: <><p>Widen the band and keep the centre. More bandwidth can support <strong>higher data rates</strong>, but bandwidth is not the same as capacity: modulation, MIMO and coding matter too.</p></>, changed: ['40 MHz channel: more room'] },
    { title: 'Same width, different place', tag: 'technique', vals: ['2.44 GHz', '20 MHz', '2.43–2.45'], body: <><p>Slide the channel along the axis. Frequency changed, bandwidth did not. Different services (Bluetooth, Wi-Fi, cellular) sit at different frequencies.</p></>, changed: ['Moved right, same width'] },
  ],
  scene: ({ step, t }) => {
    const centre = step === 3 ? 2.44 : 2.42
    const bw = step === 2 ? 0.04 : 0.02
    const X = (f: number) => (f - 2.4) * 8000 - 160 + 300 * 0 // 0.1 GHz = 800px? compress
    const sx = (f: number) => -250 + ((f - 2.38) / 0.1) * 500
    void X
    const lo = centre - bw / 2, hi = centre + bw / 2
    return (
      <g>
        <path d="M-260,60 H260" stroke="#211e1b" strokeWidth="2" markerEnd="url(#arrow)" />
        {[2.38, 2.4, 2.42, 2.44, 2.46].map((f) => <g key={f}><path d={`M${sx(f)},56 v8`} stroke="#211e1b" strokeWidth="1.6" /><Txt x={sx(f)} y={80} size={9.5}>{f.toFixed(2)}</Txt></g>)}
        <Txt x={250} y={96} size={9.5} anchor="end">GHz</Txt>
        <path d={`M${sx(lo)},60 C${sx(lo)},0 ${sx(lo) + (sx(hi) - sx(lo)) * 0.25},-40 ${sx(centre)},-40 S${sx(hi)},0 ${sx(hi)},60 Z`} fill="var(--blue-soft)" stroke="#2f86ce" strokeWidth="2.4" opacity=".95" />
        <path d={`M${sx(centre)},-50 V60`} stroke="#d0683a" strokeWidth="2.4" strokeDasharray="5 4" />
        {step === 0 && <Pill x={sx(centre)} y={-70} text="centre f = 2.42 GHz" tone="warn" />}
        {step >= 1 && <><path d={`M${sx(lo)},30 H${sx(hi)}`} stroke="#211e1b" strokeWidth="2" markerStart="url(#arrow)" markerEnd="url(#arrow)" /><Pill x={sx(centre)} y={12} text={`B = ${Math.round(bw * 1000)} MHz`} mono tone="info" /></>}
        {step >= 1 && <><Txt x={sx(lo)} y={110} size={9.5} w={800}>{lo.toFixed(2)}</Txt><Txt x={sx(hi)} y={110} size={9.5} w={800}>{hi.toFixed(2)}</Txt></>}
        <Rings x={sx(centre)} y={-100 + 0 * t} t={t} count={2} maxR={26} />
        <Ico name="wifi" x={sx(centre)} y={-100} size={26} />
      </g>
    )
  },
  Extras: () => {
    const [c, setC] = useState(2.42)
    const [w, setW] = useState(20)
    return (
      <>
        <Section kind="play" n="2" title="Play: move and widen the channel">
          <Play>
            <div className="row"><Slider label="Centre frequency (GHz)" value={c} min={2.4} max={2.48} step={0.005} onChange={setC} show={(v) => v.toFixed(3) + ' GHz'} /><Slider label="Bandwidth (MHz)" value={w} min={1} max={40} step={1} onChange={setW} /></div>
            <Readouts items={[['Lower edge', ((c * 1000 - w / 2) / 1000).toFixed(3) + ' GHz'], ['Upper edge', ((c * 1000 + w / 2) / 1000).toFixed(3) + ' GHz'], ['B = f_high − f_low', w + ' MHz'], ['Centre (location)', c.toFixed(3) + ' GHz']]} />
          </Play>
        </Section>
        <Section kind="formula" n="3" title="Side-by-side">
          <Table head={['Aspect', 'Frequency', 'Bandwidth']} rows={[['Meaning', 'Location in the spectrum', 'Width of the frequency range'], ['Unit', 'Hz, kHz, MHz, GHz', 'Hz, kHz, MHz, GHz'], ['Tells you', 'Where the signal is', 'How much spectrum is used'], ['Example', '2.4 GHz (centre)', '20 MHz (width)'], ['Relationship', 'Single value (centre)', 'Range around the centre']]} />
          <Worked title="The 2.4 GHz Wi-Fi channel (IEEE 802.11)" given="Centre 2.42 GHz, lower edge 2.41 GHz, upper edge 2.43 GHz." steps={[<>Bandwidth = upper − lower.</>, <><Tex m="B=2.43-2.41=0.02\,\text{GHz}=20\,\text{MHz}" /></>, 'A 20 MHz channel supports higher rates than a 5 MHz one, under similar conditions.']} answer="Centre 2.42 GHz, bandwidth 20 MHz" />
          <Callout kind="note">More bandwidth can support higher data rates, but bandwidth alone is not capacity. Capacity also depends on modulation, MIMO and coding.</Callout>
        </Section>
        <Section kind="check" n="4" title="Exercises">
          <Num id="fb-1" q="A channel runs from 902 MHz to 928 MHz. What is its bandwidth in MHz?" answer={26} unit="MHz" solution={<><Tex m="B=928-902=26\,\text{MHz}" /></>} />
          <Num id="fb-2" q="A channel has centre 100 MHz and bandwidth 0.2 MHz. What is its lower edge in MHz?" answer={99.9} abs={0.01} unit="MHz" hint="Lower = centre − B/2." solution={<><Tex m="f_{low}=100-0.2/2=99.9\,\text{MHz}" /></>} />
          <MCQ id="fb-3" q="‘2.4 GHz’ describes a Wi-Fi channel’s ______ , ‘20 MHz’ describes its ______ .” " opts={['bandwidth; frequency', 'centre frequency; bandwidth', 'period; amplitude', 'wavelength; phase']} answer={1} why="Frequency = location (centre). Bandwidth = width." />
        </Section>
        <Takeaways items={['Frequency = location in the spectrum (centre/carrier).', 'Bandwidth = width of the occupied range = f_high − f_low.', '20 MHz Wi-Fi channel at 2.42 GHz spans 2.41–2.43 GHz.', 'More bandwidth allows more data, but is not the same as capacity.']} />
      </>
    )
  },
}

/* =========================================================================
   B5  Spectrum & bands
   ========================================================================= */
const SPECTRUM = [
  { id: 'LF', lo: 30e3, hi: 300e3, c: '#d9577a', note: 'Long-range, ground wave. AM longwave.' },
  { id: 'MF', lo: 300e3, hi: 3e6, c: '#e8834d', note: 'AM broadcast radio (530–1700 kHz).' },
  { id: 'HF', lo: 3e6, hi: 30e6, c: '#e3ae3c', note: 'Shortwave; bounces off the ionosphere.' },
  { id: 'VHF', lo: 30e6, hi: 300e6, c: '#8c9a3c', note: 'FM radio (88–108 MHz), TV (54–698 MHz band includes UHF TV).' },
  { id: 'UHF', lo: 300e6, hi: 3e9, c: '#2f8a43', note: 'Cellular 700 MHz–2.6 GHz (GSM 900/1800, 3G), DECT, DAB, Wi-Fi 2.4 GHz at the top edge.' },
  { id: 'SHF', lo: 3e9, hi: 30e9, c: '#2a9d8f', note: 'Wi-Fi 5 and 6 GHz, microwave links, satellite (L/S/Ku/Ka).' },
  { id: 'EHF', lo: 30e9, hi: 300e9, c: '#2f86ce', note: '5G millimetre wave (24–100 GHz): huge bandwidth, short range, easily blocked.' },
]
const spectrum: LessonDef = {
  id: 'spectrum', module: 'Signals & media', title: 'The electromagnetic spectrum & frequency bands', minutes: 11, level: 'Core',
  lede: 'Radio spectrum is a shared, limited, regulated resource. Each service gets its own slice. Learn the map and the trade-off: low frequency goes far, high frequency carries more.',
  chips: [{ label: 'Band', icon: 'radio' }, { label: 'Frequency', icon: 'wave' }, { label: 'Wavelength', icon: 'scale' }],
  legend: [{ color: '#2f8a43', label: 'cellular' }, { color: '#2f86ce', label: '5G mmWave' }, { color: '#d9577a', label: 'broadcast' }],
  learn: ['Name the bands from LF to EHF and infrared', 'Place AM, FM/TV, cellular, Wi-Fi, 5G, satellite on the map', 'Explain why spectrum is regulated and finite'],
  terms: [['Spectrum', 'The range of electromagnetic frequencies used for wireless communication.'], ['Band', 'A named range of frequencies (e.g. UHF).'], ['mmWave', 'Millimetre-wave: roughly 24–100 GHz for 5G.'], ['ITU', 'International Telecommunication Union: coordinates spectrum globally.']],
  steps: [
    { title: 'What is the spectrum?', tag: 'idea', vals: ['—', '—', '—'], body: <><p>The <strong>radio spectrum</strong> is the range of electromagnetic frequencies used for wireless transmission. It is divided into <Hl>bands</Hl>: LF, MF, HF, VHF, UHF, SHF, EHF.</p><p>It is <strong>shared and limited</strong>, regulated by national and international bodies (ITU).</p></>, changed: ['A full axis from 10 kHz to 1 THz'] },
    { title: 'Broadcast radio & TV', tag: 'technique', vals: ['MF / VHF / UHF', '530 kHz–698 MHz', '566 m – 0.43 m'], body: <><p><strong>AM</strong> radio: 530–1700 kHz (MF). <strong>FM</strong> radio: 88–108 MHz (VHF). <strong>TV</strong>: 54–698 MHz (VHF/UHF).</p><p>Low frequencies: long range, better building penetration, lower data rates.</p></>, changed: ['AM, FM and TV highlighted'] },
    { title: 'Cellular', tag: 'technique', vals: ['UHF/SHF', '700 MHz–2.6 GHz', '43 cm – 11.5 cm'], body: <><p>2G/3G/4G/5G cellular uses roughly <strong>700 MHz to 2.6 GHz</strong>: GSM 900 (890–960 MHz), GSM 1800, 3G ~2.1 GHz. The UHF "sweet spot" balances range and capacity.</p></>, changed: ['Cellular block lights up'] },
    { title: 'Wi-Fi & Bluetooth', tag: 'technique', vals: ['UHF/SHF', '2.4 / 5 / 6 GHz', '12.5 / 6 / 5 cm'], body: <><p>Wi-Fi: <strong>2.4, 5 and 6 GHz</strong>. Bluetooth: <strong>2.4 GHz</strong>. Short local coverage: homes, offices, hotspots (10–100 m).</p></>, changed: ['2.4 GHz and 5 GHz marked'] },
    { title: '5G millimetre wave', tag: 'technique', vals: ['EHF', '24–100 GHz', '1.25 cm – 3 mm'], body: <><p>5G mmWave sits at <strong>24–100 GHz</strong>. Huge bandwidth means very high data rates, but short range and signals are easily blocked.</p></>, changed: ['mmWave on the far right'] },
    { title: 'Satellite & infrared', tag: 'technique', vals: ['SHF/EHF · IR', 'L/S/Ku/Ka · 300 GHz–400 THz', 'cm to µm'], body: <><p><strong>Satellite</strong>: L/S/Ku/Ka bands (1–40 GHz), global coverage. <strong>Infrared</strong>: 300 GHz–400 THz, short-range line-of-sight links like remote controls and IrDA.</p></>, changed: ['Satellite and infrared at the ends'] },
    { title: 'The trade-off', tag: 'solution', vals: ['—', '—', '—'], body: <><p><Hl>Low frequency</Hl> → long wavelength, long range, penetrates buildings, lower data rates. <Hl>High frequency</Hl> → short range, more bandwidth, higher data rates, easily blocked.</p><p>Each wireless technology gets its own allocated band to avoid harmful interference.</p></>, changed: ['Range ↔ capacity trade-off arrow'] },
  ],
  scene: ({ step, t }) => {
    const lx = (f: number) => -270 + ((Math.log10(f) - 4) / 8) * 540 // 10 kHz .. 1 THz
    const hi: [number, number][] = [[0, 0], [5.3e5, 7e8], [7e8, 2.6e9], [2.4e9, 6e9], [2.4e10, 1e11], [1e9, 4e14], [0, 0]]
    const h = hi[step]
    const items: [string, number, number, string, number][] = [
      ['AM', 5.3e5, 1.7e6, '#d9577a', 0], ['FM · TV', 5.4e7, 6.98e8, '#8c9a3c', 1], ['Cellular', 7e8, 2.6e9, '#2f8a43', 0], ['Wi-Fi / BT', 2.4e9, 6e9, '#2a9d8f', 2], ['5G mmWave', 2.4e10, 1e11, '#2f86ce', 0], ['Satellite', 1e9, 4e10, '#7c63d0', 3], ['Infrared →', 3e11, 1e12, '#c0392b', 1],
    ]
    return (
      <g transform="translate(0 28)">
        <g>
          {SPECTRUM.map((b) => <g key={b.id}><rect x={lx(b.lo)} y={20} width={lx(b.hi) - lx(b.lo)} height={36} fill={b.c} opacity=".78" stroke="#211e1b" strokeWidth="1.6" /><Txt x={(lx(b.lo) + lx(b.hi)) / 2} y={43} size={11} w={800} fill="#fff">{b.id}</Txt></g>)}
          {[1e4, 1e5, 1e6, 1e7, 1e8, 1e9, 1e10, 1e11, 1e12].map((f) => <g key={f}><path d={`M${lx(f)},56 v8`} stroke="#211e1b" strokeWidth="1.5" /><Txt x={lx(f)} y={78} size={9.5}>{fmtFreq(f).replace(' ', '')}</Txt></g>)}
        </g>
        {items.map(([n, lo, hi2, c, row], i) => {
          const y = 2 - row * 30
          const active = step === 0 || step === 6 || (h && h[0] !== 0 && lo < h[1] && hi2 > h[0] * 0.9)
          return (
            <g key={n} opacity={active ? 1 : 0.18}>
              <path d={`M${lx(lo)},${y} H${lx(hi2)}`} stroke={c} strokeWidth="7" strokeLinecap="round" />
              <path d={`M${lx(lo)},${y} V${20}M${lx(hi2)},${y} V${20}`} stroke={c} strokeWidth="1.2" strokeDasharray="3 3" opacity=".6" />
              <Txt x={(lx(lo) + lx(hi2)) / 2} y={y - 9} size={10} w={800}>{n}</Txt>
              {i === step - 1 && <Rings x={(lx(lo) + lx(hi2)) / 2} y={y} t={t} maxR={28} count={2} color={c} />}
            </g>
          )
        })}
        {step === 6 && <><Link pts={[[-240, 110], [240, 110]]} arrow="both" /><Pill x={-150} y={132} text="long range · slow" tone="good" /><Pill x={150} y={132} text="short range · fast" tone="warn" /></>}
      </g>
    )
  },
  Extras: () => {
    const [sel, setSel] = useState(4)
    const b = SPECTRUM[sel]
    return (
      <>
        <Section kind="play" n="2" title="Play: tap a band">
          <Play>
            <div className="seg">{SPECTRUM.map((s, i) => <button key={s.id} className={i === sel ? 'on' : ''} onClick={() => setSel(i)}>{s.id}</button>)}</div>
            <Readouts items={[['Range', fmtFreq(b.lo) + ' – ' + fmtFreq(b.hi)], ['Wavelength', fmtLen(3e8 / b.lo) + ' – ' + fmtLen(3e8 / b.hi)]]} />
            <div className="fb" style={{ marginTop: 8 }}>{b.note}</div>
          </Play>
        </Section>
        <Section kind="formula" n="3" title="Frequency bands used (the lecture's table)">
          <Table head={['Band / service', 'Frequency range', 'Wavelength (approx.)', 'Typical uses']} rows={[
            ['VHF / TV-VHF', '30–300 MHz', '10 m – 1 m', 'Broadcast and land-mobile; long wavelength, large antennas, good ground-wave penetration'],
            ['UHF (GSM · DECT · 3G · DAB)', '300 MHz–3 GHz', '1 m – 0.1 m', 'Cellular “sweet spot”; GSM 900/1800/1900, DECT, 3G, DAB live here'],
            ['Microwaves', '2–40 GHz', '15 cm – 0.75 cm', 'Terrestrial point-to-point links and satellite; high-capacity links (e.g. microwave backhaul)'],
            ['EHF (mmWave)', '> 40 GHz (e.g. 24–86 GHz for 5G)', '≈ 7.5 mm and shorter', 'Millimetre-wave band: 5G with high data rates; short range, easily blocked'],
            ['Infrared (IR)', '~300 GHz – 400 THz', 'mm to < 1 µm', 'Optical wireless (IrDA, IR remotes), short-range line of sight'],
          ]} />
          <Callout kind="note">The slide lists the EHF wavelength range as “0.75 cm – 3 µm”, which runs into infrared. Compute it yourself: λ = 0.3 / f(GHz). At 40 GHz, λ = 7.5 mm; at 300 GHz, λ = 1 mm.</Callout>
          <Table head={['Service', 'Typical frequency']} rows={[['AM radio', '530–1700 kHz (LF/MF)'], ['FM radio', '88–108 MHz (VHF)'], ['Television', '54–698 MHz (VHF/UHF)'], ['Cellular (2G/3G/4G)', '700 MHz–2.6 GHz'], ['Wi-Fi', '2.4, 5, 6 GHz'], ['Bluetooth', '2.4 GHz'], ['5G mmWave', '24–100 GHz'], ['Satellite', 'L / S / Ku / Ka bands (1–40 GHz)']]} />
        </Section>
        <Section kind="worked" n="4" title="Why spectrum matters">
          <Tiles>
            <Card tone="b" title="Finite & shared"><p>Spectrum is limited; each service uses allocated bands to avoid harmful interference. Regulated nationally and internationally (ITU, national regulators).</p></Card>
            <Card tone="g" title="Low frequencies"><p>KHz–MHz: long range, better building penetration, lower data rates.</p></Card>
            <Card tone="o" title="High frequencies"><p>GHz–THz: short range, higher data rates, easily blocked.</p></Card>
          </Tiles>
        </Section>
        <Section kind="check" n="5" title="Check yourself">
          <MCQ id="sp-1" q="Which band is the cellular ‘sweet spot’ (GSM, 3G, DECT, DAB)?" opts={['VHF', 'UHF', 'EHF', 'Infrared']} answer={1} why="UHF, 300 MHz to 3 GHz, wavelengths 1 m to 0.1 m." />
          <MCQ id="sp-2" q="5G mmWave bands have…" opts={['Long range, low rate', 'Huge bandwidth, short range, easily blocked', 'No use outdoors', 'The same range as AM radio']} answer={1} why="High frequency → lots of bandwidth but short range and easy blockage." />
          <MCQ id="sp-3" q="FM radio frequency band is about…" opts={['530–1700 kHz', '88–108 MHz', '2.4 GHz', '24–100 GHz']} answer={1} why="FM: 88–108 MHz (VHF). AM is 530–1700 kHz." />
          <MCQ id="sp-4" q="Why is spectrum regulated?" opts={['It is infinite so it needs no control', 'It is finite and shared; each service gets a band to avoid harmful interference', 'Only to raise taxes', 'Because infrared is dangerous']} answer={1} why="Spectrum is limited and shared, so regulators allocate bands." />
        </Section>
        <Takeaways items={['Bands: LF 30–300 kHz, MF 0.3–3 MHz, HF 3–30 MHz, VHF 30–300 MHz, UHF 0.3–3 GHz, SHF 3–30 GHz, EHF 30–300 GHz, then infrared.', 'AM 530–1700 kHz · FM 88–108 MHz · TV 54–698 MHz · cellular 700 MHz–2.6 GHz · Wi-Fi 2.4/5/6 GHz · Bluetooth 2.4 GHz · 5G mmWave 24–100 GHz.', 'Low f: far, penetrates, slow. High f: short, fast, blocked. Spectrum is finite, shared and regulated.']} />
      </>
    )
  },
}

export const B: LessonDef[] = [signal, guided, unguided, freqbw, spectrum]
void clamp; void Packet; void Rings; void Tile; void Tower
