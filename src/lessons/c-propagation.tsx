import { useState } from 'react'
import { Block, Building, Ico, Link, Packet, Phone, Pill, Rings, Stream, Tile, Tower, Txt, Waveform, along, type LessonDef, type Pt } from '../ui/stage'
import { Callout, Gen, Hl, MCQ, Num, Play, Readouts, Section, Seg, Slider, Table, Takeaways, Tile as Card, Tiles, Worked } from '../ui/kit'
import { F, Tex } from '../ui/Tex'
import { dB10, dB20, fmt, fmtLen, fromDB10, clamp } from '../lib/math'

const TAU = Math.PI * 2
const polar = (cx: number, cy: number, R: number, r: (th: number) => number, n = 180) =>
  Array.from({ length: n + 1 }, (_, i) => { const th = (i / n) * TAU; const rr = clamp(r(th), 0, 1) * R; return `${i ? 'L' : 'M'}${(cx + rr * Math.cos(th)).toFixed(1)},${(cy - rr * Math.sin(th)).toFixed(1)}` }).join(' ') + 'Z'

/* =========================================================================
   C1  Antennas & radiation patterns
   ========================================================================= */
const ANT = [
  { id: 'omni', n: 'Dipole (λ/2)', desc: 'Omnidirectional in the horizontal plane', r: (th: number) => Math.abs(Math.sin(th)) },
  { id: 'mono', n: 'Monopole (λ/4)', desc: 'Quarter-wave over a ground plane; vehicles and handsets', r: (th: number) => Math.abs(Math.sin(th)) * (Math.sin(th) > 0 ? 1 : 0) },
  { id: 'patch', n: 'Patch', desc: 'Wide beam; Wi-Fi and mobile devices', r: (th: number) => Math.pow(Math.max(0, Math.sin(th)), 1.4) },
  { id: 'dish', n: 'Parabolic dish', desc: 'Highly directional; microwave and satellite links', r: (th: number) => Math.pow(Math.max(0, Math.cos(th - Math.PI / 2)), 24) + 0.04 * Math.abs(Math.cos(th * 5)) },
]
const antenna: LessonDef = {
  id: 'antenna', module: 'Antennas & propagation', title: 'Antennas & radiation patterns', minutes: 11, level: 'Core',
  lede: 'An antenna is the translator between wires and waves. Its shape decides WHERE the energy goes. Learn the four common types and what their radiation pattern means.',
  chips: [{ label: 'Antenna', icon: 'tower' }, { label: 'Pattern', icon: 'wave' }, { label: 'Used for', icon: 'pin' }],
  legend: [{ color: '#2f86ce', label: 'radiation pattern' }, { color: '#d0683a', label: 'antenna' }],
  learn: ['Say what an antenna does', 'Name four antenna types and their patterns', 'Link directionality to gain and range'],
  formulas: [{ label: 'Half-wave dipole', tex: 'L_{1/2}=\\dfrac{\\lambda}{2}=\\dfrac{c}{2f}' }, { label: 'Quarter-wave monopole', tex: 'L_{1/4}=\\dfrac{\\lambda}{4}=\\dfrac{c}{4f}' }],
  terms: [['Radiation pattern', 'How strongly an antenna radiates (or receives) in each direction.'], ['Omnidirectional', 'Equal in all horizontal directions (360° coverage).'], ['Directional', 'Concentrates energy in one direction: higher gain, longer range.'], ['Gain', 'How much stronger the signal is in the favoured direction than a reference.']],
  steps: [
    { title: 'What an antenna does', tag: 'idea', vals: ['any', '—', 'TX and RX'], body: <><p>An antenna <Hl>converts electrical signals into electromagnetic waves</Hl> (transmit) and waves back into electrical signals (receive).</p><p>It is characterised by its <strong>radiation pattern</strong>, directivity and gain, and it works efficiently only in a relatively narrow frequency range (it is “tuned”).</p></>, changed: ['Wires ↔ waves'] },
    { title: 'Half-wave dipole (λ/2)', tag: 'technique', vals: ['Dipole λ/2', 'Omni (horizontal)', 'Base stations, wide area'], body: <><p>Two rods each λ/4 long, so λ/2 in total. In the <strong>horizontal plane</strong> it radiates equally in all directions (omnidirectional); in the vertical plane the pattern is a “doughnut” (a figure-8 in side view). No energy goes straight along the rod.</p></>, changed: ['Figure-8 side view, circle top view'] },
    { title: 'Quarter-wave monopole (λ/4)', tag: 'technique', vals: ['Monopole λ/4', 'Half doughnut', 'Cars, handsets'], body: <><p>A single rod of λ/4 above a <strong>ground plane</strong> (the car roof, the phone body). The ground plane acts as a mirror, so it behaves like a dipole above the ground. Common on vehicles and handsets.</p></>, changed: ['Half the pattern: above ground'] },
    { title: 'Patch antenna', tag: 'technique', vals: ['Patch', 'Wide beam', 'Wi-Fi, phones'], body: <><p>A flat metal patch of about λ/2 size. It radiates a <strong>wide beam</strong> in front of the plate, is thin and cheap, and is built into Wi-Fi access points and mobile devices.</p></>, changed: ['Broad forward lobe'] },
    { title: 'Parabolic dish', tag: 'technique', vals: ['Dish', 'Narrow beam', 'Microwave, satellite'], body: <><p>A reflector focuses energy into a <strong>narrow, high-gain beam</strong>. Great for point-to-point microwave links and satellite dishes, useless for covering a crowd.</p><p>A <Hl>directional antenna</Hl> puts more energy into one region, giving higher gain and longer range there.</p></>, changed: ['Pencil-thin beam'] },
    { title: 'Size follows wavelength', tag: 'formula', vals: ['L = λ/2 or λ/4', 'λ = c/f', 'Higher f → smaller'], body: <><p>Efficient antenna length is of the order of λ/2 or λ/4: L½ = c / 2f and L¼ = c / 4f. Higher frequency means a shorter wavelength, so a smaller antenna. We exploit this in the next lesson.</p></>, changed: ['Length formulas'] },
  ],
  scene: ({ step, t }) => {
    const a = step >= 1 && step <= 4 ? ANT[step - 1] : null
    const beam = (Math.sin(t * 0.7) * 0.2)
    return (
      <g>
        <Tile x={0} y={110} a={150} tone="green" opacity={0.28} />
        {step === 0 && (
          <g>
            <Tower x={-130} y={90} t={t} scale={1.2} /><Phone x={140} y={90} glow />
            <Link pts={[[-100, 60], [120, 60]]} kind="flow" arrow="both" color="o" /><Pill x={-130} y={-60} text="electrical → radio wave" tone="info" /><Pill x={140} y={-30} text="radio wave → electrical" tone="good" />
          </g>
        )}
        {a && (
          <g>
            <circle cx="0" cy="-20" r="2" fill="none" />
            {/* polar plot panel */}
            <g transform="translate(120 -10)">
              <ellipse cx="0" cy="0" rx="120" ry="110" fill="var(--pill-bg)" stroke="#211e1b" strokeWidth="1.8" opacity=".97" />
              {[0.33, 0.66, 1].map((k) => <circle key={k} cx="0" cy="0" r={k * 92} fill="none" stroke="#8b847a" strokeDasharray="3 4" />)}
              <path d="M-100,0 H100 M0,-100 V100" stroke="#8b847a" />
              <path d={polar(0, 0, 92, (th) => a.r(th + (step === 4 ? beam : 0)))} fill="var(--blue-soft)" stroke="#2f86ce" strokeWidth="2.6" opacity=".95" />
              <Txt x={0} y={118} size={9.5}>polar plot (side view)</Txt>
            </g>
            <g transform="translate(-130 0)">
              {step === 1 && <g><path d="M0,-70 V-6 M0,6 V70" stroke="#211e1b" strokeWidth="6" strokeLinecap="round" /><path d="M0,-70 V-6 M0,6 V70" stroke="#e8834d" strokeWidth="3" strokeLinecap="round" /><Txt x={22} y={-35} size={10}>λ/4</Txt><Txt x={22} y={42} size={10}>λ/4</Txt><Rings x={0} y={0} t={t} maxR={80} /></g>}
              {step === 2 && <g><path d="M-60,70 H60" stroke="#211e1b" strokeWidth="5" /><path d="M0,70 V-20" stroke="#e8834d" strokeWidth="4" strokeLinecap="round" /><Txt x={22} y={25} size={10}>λ/4</Txt><Txt x={0} y={90} size={9.5}>ground plane</Txt></g>}
              {step === 3 && <g><rect x="-34" y="-34" width="68" height="68" rx="3" fill="#cfe3b2" stroke="#211e1b" strokeWidth="2" /><rect x="-22" y="-22" width="44" height="44" fill="#e8efd9" stroke="#211e1b" /><Txt x={0} y={58} size={10}>≈ λ/2 patch</Txt></g>}
              {step === 4 && <g><path d="M-18,-48 Q22,0 -18,48" fill="none" stroke="#211e1b" strokeWidth="5" strokeLinecap="round" /><path d="M-18,-48 Q22,0 -18,48" fill="none" stroke="#e8834d" strokeWidth="2.6" /><path d="M-4,0 H24" stroke="#211e1b" strokeWidth="2.4" /><circle cx="-4" cy="0" r="4" fill="#e8834d" stroke="#211e1b" /><Rings x={40} y={0} t={t} maxR={50} count={2} /></g>}
            </g>
            <Pill x={-130} y={-100} text={a.n} tone="warn" />
            <Pill x={0} y={135} text={a.desc} tone="info" size={10} />
          </g>
        )}
        {step === 5 && (
          <g>
            <Block x={-150} y={40} a={26} h={10} tone="orange" /><Pill x={-150} y={-20} text="2.4 GHz: λ/4 = 3.1 cm" mono size={10} tone="good" />
            <Block x={150} y={40} a={52} h={10} tone="blue" /><Pill x={150} y={-20} text="900 MHz: λ/4 = 8.3 cm" mono size={10} tone="warn" />
            <Pill x={0} y={110} text="higher f → shorter λ → smaller antenna" tone="violet" />
          </g>
        )}
      </g>
    )
  },
  Extras: () => {
    const [i, setI] = useState(0)
    const [f, setF] = useState(900)
    const lam = 300 / f
    return (
      <>
        <Section kind="play" n="2" title="Play: patterns and sizes">
          <Play title="Radiation pattern explorer">
            <div className="seg">{ANT.map((a, k) => <button key={a.id} className={k === i ? 'on' : ''} onClick={() => setI(k)}>{a.n}</button>)}</div>
            <svg className="viz" viewBox="-130 -110 260 220" style={{ maxHeight: 260, marginTop: 10 }}>
              {[0.33, 0.66, 1].map((k) => <circle key={k} r={k * 96} fill="none" stroke="var(--muted-2)" strokeDasharray="3 4" />)}
              <path d="M-105 0H105M0 -105V105" stroke="var(--muted-2)" />
              <path d={polar(0, 0, 96, ANT[i].r)} fill="var(--blue-soft)" stroke="var(--blue)" strokeWidth="2.6" />
            </svg>
            <div className="fb">{ANT[i].desc}</div>
          </Play>
          <Play title="How big must the antenna be?">
            <Slider label="Frequency (MHz)" value={f} min={30} max={6000} step={10} onChange={setF} show={(v) => v + ' MHz'} />
            <Readouts items={[['Wavelength λ', fmtLen(lam)], ['Half-wave dipole λ/2', fmtLen(lam / 2)], ['Quarter-wave λ/4', fmtLen(lam / 4)]]} />
          </Play>
        </Section>
        <Section kind="formula" n="3" title="Types at a glance">
          <Table head={['Antenna', 'Pattern', 'Typical use']} rows={[
            ['λ/2 dipole', 'Omnidirectional in horizontal plane', 'Base stations (wide coverage)'], ['λ/4 monopole', 'Omnidirectional over ground plane', 'Vehicles, handsets'],
            ['Patch', 'Wide beam', 'Wi-Fi, cellular, mobile devices'], ['Yagi array', 'Directional', 'TV, long links'],
            ['Parabolic dish', 'Highly directional', 'Microwave links, satellite'],
          ]} />
          <Callout kind="note">Most antennas are efficient only in a relatively narrow frequency range. A mismatched antenna reflects power back, wasting it.</Callout>
        </Section>
        <Section kind="check" n="4" title="Check yourself">
          <MCQ id="an-1" q="Which antenna would you use for a long point-to-point microwave link between two towers?" opts={['λ/2 dipole', 'Parabolic dish', 'Omnidirectional monopole', 'None; wires only']} answer={1} why="A parabolic dish is highly directional: narrow beam, high gain, long range." />
          <MCQ id="an-2" q="A dipole of total length λ/2 is made of two rods each of length…" opts={['λ', 'λ/2', 'λ/4', 'λ/8']} answer={2} why="Two λ/4 rods give λ/2 in total." />
          <MCQ id="an-3" q="A directional antenna, compared with an omnidirectional one at the same power, gives…" opts={['Less range', 'Higher gain in its favoured direction', 'Coverage on all sides', 'No effect']} answer={1} why="It focuses energy into one region: higher gain and longer range that way." />
        </Section>
        <Takeaways items={['Antenna: electrical ↔ electromagnetic. Efficient mainly over a narrow band.', 'λ/2 dipole & λ/4 monopole: omnidirectional (horizontal). Patch: wide beam. Dish: highly directional.', 'Directional → higher gain, longer range, narrow coverage.', 'Antenna length is about λ/2 or λ/4 → higher frequency means smaller antenna.']} />
      </>
    )
  },
}

/* =========================================================================
   C2  Antenna length & why baseband can't go on the air
   ========================================================================= */
const lenRows = [
  ['GSM 900', 900, '0.333 m (33.3 cm)', '16.7 cm', '8.3 cm', 'Cellular (GSM 900)'],
  ['GSM 1800', 1800, '0.167 m (16.7 cm)', '8.3 cm', '4.2 cm', 'Cellular (GSM 1800)'],
  ['Wi-Fi / BT 2.4 GHz', 2400, '0.125 m (12.5 cm)', '6.3 cm', '3.1 cm', 'Wi-Fi, Bluetooth'],
  ['Wi-Fi 5 GHz', 5000, '0.060 m (6.0 cm)', '3.0 cm', '1.5 cm', 'Wi-Fi 5 GHz'],
  ['5G mmWave 28 GHz', 28000, '0.0107 m (1.07 cm)', '5.4 mm', '2.7 mm', '5G mmWave'],
  ['Baseband 1 kHz (no carrier)', 0.001, '300 km', '150 km', '75 km', 'Not radiated'],
]
const antlen: LessonDef = {
  id: 'antenna-length', module: 'Antennas & propagation', title: 'Antenna length & why baseband voice cannot go on the air', minutes: 11, level: 'Exam',
  lede: 'Why do phones need a high-frequency carrier at all? Because an antenna for a 1 kHz voice signal would be 75 km tall. Work it out and you will never forget why modulation exists.',
  chips: [{ label: 'Signal', icon: 'mic' }, { label: 'λ', icon: 'scale' }, { label: 'λ/4 antenna', icon: 'tower' }],
  legend: [{ color: '#c0392b', label: 'impractical' }, { color: '#2f8a43', label: 'practical' }],
  learn: ['Compute λ, λ/2 and λ/4 for any frequency', 'Explain why a 1 kHz signal needs a 75 km antenna', 'Explain how modulation fixes the problem'],
  formulas: [{ label: 'Wavelength', tex: '\\lambda=\\dfrac{c}{f}' }, { label: 'Quarter-wave', tex: 'L=\\dfrac{\\lambda}{4}=\\dfrac{c}{4f}' }],
  terms: [['Baseband', 'The original low-frequency information signal (e.g. voice 0.1–8 kHz).'], ['Carrier', 'High-frequency wave that carries the information.'], ['Quarter-wave', 'An antenna of length λ/4.']],
  steps: [
    { title: 'Voice is low frequency', tag: 'problem', vals: ['Voice 0.1–8 kHz', '≈ 300 km @1 kHz', '—'], body: <><p>Human speech occupies about <strong>0.1 to 8 kHz</strong> (music up to ~16 kHz). That is the <strong>baseband</strong> signal.</p><p>Suppose we try to radiate it directly.</p></>, changed: ['Voice band 0.1–8 kHz'] },
    { title: 'Wavelength at 1 kHz', tag: 'technique', vals: ['1 kHz', 'λ = 300 km', '—'], body: <><p>λ = c / f = 3×10⁸ / 1×10³ = <Hl>300 000 m = 300 km</Hl>. A wave 300 km long!</p></>, changed: ['λ = 300 km'] },
    { title: 'The antenna', tag: 'technique', vals: ['1 kHz', '300 km', 'λ/4 = 75 km'], body: <><p>A quarter-wave antenna is λ/4 = 300/4 = <strong>75 km</strong>. Impractical for a handheld device. And even if you built it, tiny antennas are very inefficient at low frequencies, so a physically small antenna would radiate almost nothing.</p></>, changed: ['75 km antenna ✗'] },
    { title: 'Raise the frequency', tag: 'technique', vals: ['900 MHz', '0.33 m', 'λ/4 = 8.3 cm'], body: <><p>At GSM 900 (900 MHz) λ = 0.333 m and a quarter-wave antenna is only <strong>8.3 cm</strong>: fits in a phone. At 2.4 GHz it is 3.1 cm.</p></>, changed: ['8.3 cm antenna ✓'] },
    { title: 'Modulation: the remedy', tag: 'solution', vals: ['voice + carrier', '—', 'AM / FM / PM'], body: <><p>Move the baseband message onto a high-frequency <strong>carrier</strong>: <Hl>modulation</Hl>. The antenna then radiates efficiently, the signal fits an allocated spectrum band, and many users can share the air.</p><blockquote style={{ margin: '8px 0 0' }}>Analogy: the message is a letter; the carrier is the coloured envelope the postal system knows how to carry.</blockquote></>, changed: ['Voice + carrier → modulated signal'] },
  ],
  scene: ({ step, t }) => {
    const big = step >= 1 && step <= 2
    return (
      <g>
        <Tile x={0} y={90} a={200} tone="green" opacity={0.25} />
        {step <= 2 && <g>
          <Block x={-210} y={90} a={22} h={10} tone="orange" icon="mic" iconSize={14} />
          <Waveform x={-180} y={70} w={150} h={34} fn={(u) => Math.sin(u * TAU * 1.2 - t * 2)} color="var(--wave-b)" sw={3} />
          <Txt x={-105} y={30} size={10} w={800}>voice ~ 1 kHz</Txt>
        </g>}
        {big && (
          <g>
            <path d={`M30,90 V${step === 1 ? 90 : -130}`} stroke="#c0392b" strokeWidth="6" strokeLinecap="round" />
            <path d="M30,90 V-130" stroke="#c0392b" strokeWidth="1.6" strokeDasharray="4 4" />
            <Pill x={110} y={-60} text={step === 1 ? 'λ = 300 km' : 'λ/4 = 75 km'} mono tone="bad" size={13} />
            <Ico name="phone" x={-30} y={70} size={22} />
            <Pill x={-30} y={30} text="phone: 15 cm" size={9.5} />
            {step === 2 && <Ico name="x" x={30} y={-150} size={30} stroke="#c0392b" sw={3} />}
          </g>
        )}
        {step >= 3 && (
          <g>
            <Phone x={-120} y={90} glow />
            <path d="M-120,56 V36" stroke="#2f8a43" strokeWidth="4" strokeLinecap="round" />
            <Rings x={-120} y={36} t={t} maxR={90} />
            <Waveform x={-80} y={-20} w={240} h={40} fn={(u) => Math.sin(u * TAU * 12 - t * 6)} color="var(--wave-a)" sw={2} />
            <Pill x={40} y={-60} text="carrier 900 MHz · λ/4 = 8.3 cm" mono tone="good" size={10.5} />
          </g>
        )}
        {step === 4 && (
          <g>
            <Waveform x={-210} y={-100} w={110} h={30} fn={(u) => Math.sin(u * TAU * 1.2 - t * 2)} color="var(--wave-b)" sw={3} />
            <Txt x={-155} y={-132} size={10} w={800}>baseband</Txt>
            <Txt x={-85} y={-98} size={18} w={800}>+</Txt>
            <Waveform x={-70} y={-100} w={110} h={30} fn={(u) => Math.sin(u * TAU * 12 - t * 6)} color="var(--wave-a)" sw={1.6} />
            <Txt x={-15} y={-132} size={10} w={800}>carrier</Txt>
            <Txt x={52} y={-98} size={18} w={800}>=</Txt>
            <Waveform x={70} y={-100} w={140} h={36} fn={(u) => (0.6 + 0.4 * Math.sin(u * TAU * 1.2 - t * 2)) * Math.sin(u * TAU * 14 - t * 6)} color="var(--wave-c)" sw={1.8} />
            <Txt x={140} y={-132} size={10} w={800}>modulated</Txt>
          </g>
        )}
      </g>
    )
  },
  Extras: () => {
    const [f, setF] = useState(Math.log10(1000))
    const hz = Math.pow(10, f)
    const lam = 3e8 / hz
    const L = lam / 4
    const verdict = L > 100 ? 'Impractical' : L > 1 ? 'Large (mast)' : 'Practical for a handheld'
    return (
      <>
        <Section kind="play" n="2" title="Play: how long is the antenna?">
          <Play>
            <Slider label="Signal frequency (log, 100 Hz → 30 GHz)" value={f} min={2} max={10.5} step={0.02} onChange={setF} show={() => (hz >= 1e9 ? fmt(hz / 1e9) + ' GHz' : hz >= 1e6 ? fmt(hz / 1e6) + ' MHz' : hz >= 1e3 ? fmt(hz / 1e3) + ' kHz' : fmt(hz) + ' Hz')} />
            <Readouts items={[['λ = c/f', fmtLen(lam)], ['λ/2', fmtLen(lam / 2)], ['λ/4', fmtLen(L)], ['Verdict', verdict]]} />
          </Play>
        </Section>
        <Section kind="formula" n="3" title="Antenna length at common frequencies">
          <Table head={['Service', 'Frequency', 'Wavelength λ', 'λ/2 dipole', 'λ/4 monopole']} rows={lenRows.map((r) => [r[0], typeof r[1] === 'number' && r[1] < 1 ? '1 kHz' : String(r[1]) + ' MHz', r[2], r[3], r[4]])} />
          <Worked title="Method for GSM 1800" given="Find λ, λ/2 and λ/4 at 1800 MHz." steps={[<><Tex m="\lambda=3\times10^{8}/1.8\times10^{9}=0.167\,\text{m}" /></>, <><Tex m="\lambda/2=0.0833\,\text{m}=8.3\,\text{cm}" /></>, <><Tex m="\lambda/4=0.0417\,\text{m}=4.2\,\text{cm}" /></>]} answer="λ = 16.7 cm; λ/2 = 8.3 cm; λ/4 = 4.2 cm" />
          <Callout kind="exam">“Explain why baseband voice cannot be sent directly over the air.” → Voice ≈ 1 kHz → λ = 300 km → λ/4 antenna = 75 km: impractical for a handset. Remedy: modulate onto a high-frequency carrier (e.g. 900 MHz, λ/4 ≈ 8.3 cm).</Callout>
        </Section>
        <Section kind="check" n="4" title="Exercises">
          <Num id="al-1" q={<>Find the quarter-wave antenna length for <strong>1800 MHz</strong> in cm.</>} answer={4.17} abs={0.1} unit="cm" hint="λ = 300/1800 m, then divide by 4." solution={<><Tex m="\lambda=300/1800=0.1667\,\text{m},\;\lambda/4=4.17\,\text{cm}" /></>} />
          <Num id="al-2" q={<>A baseband signal of 10 kHz: what is a quarter-wave antenna length in km?</>} answer={7.5} abs={0.1} unit="km" solution={<><Tex m="\lambda=3\times10^{8}/10^{4}=30\,\text{km};\;\lambda/4=7.5\,\text{km}" /></>} />
          <Num id="al-3" q={<>Half-wave dipole for 3.5 GHz fixed wireless: length in cm?</>} answer={4.29} abs={0.05} unit="cm" solution={<><Tex m="\lambda=0.3/3.5=0.0857\,\text{m};\;\lambda/2=4.29\,\text{cm}" /></>} />
          <MCQ id="al-4" q="Why do mobile phones modulate speech onto a high-frequency carrier?" opts={['To make speech louder', 'Because low-frequency radiation needs impractically large antennas and cannot share spectrum', 'Because the carrier carries more bits per volt', 'Because the air only carries digital signals']} answer={1} why="Efficient radiation needs antennas of order λ/4. For 1 kHz that is 75 km, so we shift the information up to a high frequency." />
        </Section>
        <Takeaways items={['Voice ≈ 0.1–8 kHz (music to 16 kHz): baseband.', '1 kHz → λ = 300 km → λ/4 = 75 km: impractical.', '900 MHz → λ ≈ 0.33 m → λ/4 ≈ 8.3 cm. 2.4 GHz → 3.1 cm. 28 GHz → 2.7 mm.', 'Modulation shifts the message to a carrier: small antennas, assigned bands, many users.']} />
      </>
    )
  },
}

/* =========================================================================
   C3  Propagation mechanisms
   ========================================================================= */
type Mech = 'attenuation' | 'scattering' | 'diffraction' | 'reflection'
const mechOf = (obstacle: number, lambda: number): Mech => {
  const r = obstacle / lambda
  if (r >= 100) return 'reflection'
  if (r >= 3) return 'attenuation'
  if (r >= 0.7) return 'diffraction'
  return 'scattering'
}
const propagation: LessonDef = {
  id: 'propagation', module: 'Antennas & propagation', title: 'Propagation: what the environment does to radio waves', minutes: 14, level: 'Exam',
  lede: 'Between the antennas, waves meet buildings, trees, walls and the ground. Five behaviours to know, and one rule that predicts which one happens: compare the obstacle’s size with the wavelength.',
  chips: [{ label: 'Path', icon: 'wave' }, { label: 'Obstacle vs λ', icon: 'scale' }, { label: 'Effect', icon: 'eye' }],
  legend: [{ color: '#2f86ce', label: 'line of sight' }, { color: '#d0683a', label: 'reflected / bent / scattered' }],
  learn: ['Describe LOS, attenuation, reflection, diffraction, scattering', 'Use obstacle size vs wavelength to pick the mechanism', 'Apply it to GSM 900 (λ ≈ 33 cm)'],
  terms: [['Line of sight (LOS)', 'A direct unobstructed path between transmitter and receiver.'], ['Multipath', 'Several copies of the signal arriving by different paths with different delays.'], ['Shadowing', 'Signal weakened because an obstacle blocks the direct path.'], ['Fading', 'Rapid fluctuation of signal strength.']],
  steps: [
    { title: 'Line of sight', tag: 'technique', vals: ['LOS', 'direct', 'strongest'], body: <><p><strong>Line-of-sight (LOS)</strong> is the direct path from transmitter to receiver. It is usually the <Hl>strongest signal</Hl> and needs clear space between them (common for microwave links, satellite and some Wi-Fi).</p></>, changed: ['Direct ray'] },
    { title: 'Attenuation', tag: 'technique', vals: ['attenuation', 'obstacle ≫ λ', 'weaker'], body: <><p>Signal power falls with distance and when passing through a medium. <strong>Concrete walls, hills, large buildings</strong> (obstacle much larger than λ) absorb energy. Higher frequencies attenuate more. Trees and rain also reduce signal strength.</p></>, changed: ['Signal through a wall: weaker'] },
    { title: 'Reflection', tag: 'technique', vals: ['reflection', 'surface ≫ λ', 'multipath'], body: <><p>Waves <strong>bounce</strong> off large surfaces (buildings, the ground, water, metal) whose size is much bigger than λ. Reflections create <em>multiple paths</em> arriving at different times and may help reach non-LOS places or cause interference.</p></>, changed: ['Bounce off the building'] },
    { title: 'Diffraction', tag: 'technique', vals: ['diffraction', 'edge ≈ λ', 'bends around'], body: <><p>Waves <strong>bend around edges</strong> and corners of obstacles when the edge size is comparable to or smaller than λ. This lets the signal reach the <em>shadow region</em>, areas behind obstacles. Longer wavelengths (lower frequencies) diffract more.</p></>, changed: ['Bending around the roof edge'] },
    { title: 'Scattering', tag: 'technique', vals: ['scattering', 'object ≤ λ', 'many weak copies'], body: <><p>When the object is <strong>small</strong> (about λ or smaller) or rough, energy is redirected in many directions. Street signs, trees, people and rough surfaces scatter the signal, causing many small weak copies, fading and interference.</p></>, changed: ['Energy sprayed in all directions'] },
    { title: 'Compare size with λ', tag: 'formula', vals: ['4 mechanisms', 'size ÷ λ', 'GSM 900: λ = 33 cm'], body: <><p>Rule: <Hl>compare obstacle (or surface) size with λ</Hl>. At GSM 900, λ ≈ 33 cm:</p><ul><li>Attenuation: objects ≥ ~1 m, walls</li><li>Scattering: objects ≤ ~30 cm</li><li>Diffraction: edges ≈ 33 cm or less</li><li>Reflection: surfaces ≥ ~10 m</li></ul></>, changed: ['Size ÷ λ decides the mechanism'] },
  ],
  scene: ({ step, t }) => {
    const TX: Pt = [-230, 40], RX: Pt = [210, 40]
    const bx = 0
    const showAll = step === 6
    const refl: Pt[] = [[TX[0] + 20, TX[1] - 20], [bx - 30, -20], [RX[0] - 10, RX[1] - 20]]
    const dif: Pt[] = [[TX[0] + 20, TX[1] - 20], [bx, -88], [RX[0] - 10, RX[1] - 20]]
    return (
      <g>
        <Tile x={0} y={80} a={290} tone="green" opacity={0.22} />
        <Tower x={TX[0]} y={TX[1] + 40} t={t} scale={0.9} label="TX" />
        <Phone x={RX[0]} y={RX[1] + 40} glow label="RX" />
        <Building x={bx} y={-20} a={34} h={92} tone="slab" />
        <Pill x={bx} y={-110} text="building" size={9.5} />
        <g transform="translate(-130 40)"><Ico name="tree" x={0} y={30} size={30} /></g>
        {(step === 0 || showAll) && <g><Link pts={[[TX[0] + 20, TX[1] - 20], [RX[0] - 10, RX[1] - 20]]} kind="flow" arrow="none" /></g>}
        {step === 0 && <Pill x={0} y={110} text="direct path: strongest" tone="good" />}
        {step === 1 && <><Link pts={[[TX[0] + 20, TX[1] - 20], [bx - 30, 10]]} kind="flow" arrow="end" color="o" /><Link pts={[[bx + 30, 22], [RX[0] - 10, RX[1] - 20]]} kind="dash" arrow="end" color="o" opacity={0.5} /><Pill x={bx} y={110} text="through the wall: weaker" tone="warn" /></>}
        {(step === 2 || showAll) && <g><Link pts={refl} kind="flow" arrow="end" color="o" /><Pill x={bx - 30} y={showAll ? 130 : 110} text="reflection" tone="warn" /></g>}
        {(step === 3 || showAll) && <g><Link pts={dif} kind="flow" arrow="end" color="o" /><Pill x={bx + 20} y={showAll ? -134 : -134} text="diffraction" tone="info" /></g>}
        {(step === 4 || showAll) && (
          <g>
            {[-40, -15, 10, 35].map((dy, i) => <Link key={i} pts={[[-130, 70], [-70 + i * 6, 40 + dy]]} kind="flow" arrow="end" color="o" opacity={0.7} />)}
            <Pill x={-130} y={showAll ? 130 : 110} text="scattering" tone="violet" />
          </g>
        )}
        {step === 5 && <><Pill x={-150} y={-100} text="obstacle ≫ λ → attenuation" size={9.5} tone="warn" /><Pill x={150} y={-100} text="surface ≫ λ → reflection" size={9.5} tone="warn" /><Pill x={-150} y={118} text="object ≲ λ → scattering" size={9.5} tone="violet" /><Pill x={150} y={118} text="edge ≈ λ → diffraction" size={9.5} tone="info" /></>}
        {step >= 1 && !showAll && <Stream pts={[[TX[0] + 20, TX[1] - 20], [RX[0] - 10, RX[1] - 20]]} t={t} n={0} />}
      </g>
    )
  },
  Extras: () => {
    const [size, setSize] = useState(Math.log10(0.2))
    const [f, setF] = useState(900)
    const sz = Math.pow(10, size)
    const lam = 300 / f
    const m = mechOf(sz, lam)
    const txt: Record<Mech, string> = { attenuation: 'Attenuation: obstacle much larger than λ → absorbed / blocked (walls, hills).', scattering: 'Scattering: object comparable to or smaller than λ → energy sprayed in all directions.', diffraction: 'Diffraction: edge comparable to λ → bends into the shadow region.', reflection: 'Reflection: surface much larger than λ → bounces (multipath).' }
    return (
      <>
        <Section kind="play" n="2" title="Play: which mechanism happens?">
          <Play title="Pick a frequency and an object size">
            <div className="row"><Slider label="Frequency (MHz)" value={f} min={30} max={6000} step={10} onChange={setF} show={(v) => v + ' MHz'} /><Slider label="Object size (log)" value={size} min={-2} max={2} step={0.02} onChange={setSize} show={() => fmtLen(sz)} /></div>
            <Readouts items={[['λ', fmtLen(lam)], ['size ÷ λ', fmt(sz / lam, 2)], ['Likely mechanism', m.toUpperCase()]]} />
            <div className="fb ok">{txt[m]}</div>
          </Play>
        </Section>
        <Section kind="formula" n="3" title="The four mechanisms: compare size to λ">
          <Table head={['Mechanism', 'When (obstacle vs λ)', 'GSM 900 example (λ ≈ 33 cm)', 'Typical examples']} rows={[
            ['Attenuation', 'Obstacle ≫ λ', 'Objects ≥ ~1 m (FM 90 MHz: ≥ 10 m)', 'Concrete walls, large buildings, hills'],
            ['Scattering', 'Object ≲ λ', 'Objects ≤ ~30 cm', 'Sign, person, tree, street furniture'],
            ['Diffraction', 'Edge size ≈ λ or less', 'Edges ≈ 33 cm or smaller', 'Building edges, corners, rooftops'],
            ['Reflection', 'Surface ≫ λ', 'Objects ≥ 10 m, earth, water', 'Large buildings, water, ground, metal surfaces'],
          ]} />
          <Worked title="A 20 cm metal sign on a GSM 900 path: which mechanism?" given="GSM 900 → λ = 0.33 m." steps={['Compare size with wavelength: 20 cm ≤ 33 cm.', 'Object is no larger than λ → it scatters the signal, and some diffraction around it.']} answer="Scattering (with some diffraction)" />
          <Callout kind="note">At 2.4 GHz (λ = 12.5 cm) the same 20 cm sign is now larger than λ, so reflection and attenuation become the likely behaviour. The same object, a different mechanism.</Callout>
        </Section>
        <Section kind="check" n="4" title="Check yourself">
          <MCQ id="pr-1" q="A 20 cm metal sign sits on a GSM 900 path (λ = 33 cm). Which mechanism dominates?" opts={['Reflection', 'Scattering (+ some diffraction)', 'Line of sight', 'Attenuation by a wall']} answer={1} why="Object size ≤ λ → scattering and some diffraction. Reflection needs a surface much larger than λ." />
          <MCQ id="pr-2" q="Which lets a signal reach the area behind a building corner?" opts={['Diffraction', 'Attenuation', 'Line of sight', 'Absorption']} answer={0} why="Diffraction bends waves around edges into the shadow region. Longer λ diffracts more." />
          <MCQ id="pr-3" q="Many weak copies and fading caused by trees, signs and rough surfaces come from…" opts={['Reflection', 'Scattering', 'LOS', 'Modulation']} answer={1} why="Small or rough objects scatter energy in many directions." />
          <MCQ id="pr-4" q="Large buildings, earth and water mostly…" opts={['Scatter', 'Reflect', 'Amplify', 'Diffract only']} answer={1} why="Surfaces much larger than λ reflect radio waves, creating multipath." />
        </Section>
        <Takeaways items={['LOS: direct, strongest. Attenuation: obstacle ≫ λ. Reflection: surface ≫ λ. Diffraction: edge ≈ λ. Scattering: small/rough, ≲ λ.', 'Compare object size with λ to choose the mechanism.', 'GSM 900: λ ≈ 33 cm → objects ≥ 10 m reflect; ≥ 1 m attenuate; ≤ 30 cm scatter.', 'Propagation decides whether the receiver gets a strong, weak, delayed, distorted or interfering signal.']} />
      </>
    )
  },
}

/* =========================================================================
   C4  Why wireless propagation is hard
   ========================================================================= */
const hard: LessonDef = {
  id: 'propagation-hard', module: 'Antennas & propagation', title: 'Why wireless propagation is hard', minutes: 10, level: 'Core',
  lede: 'A cable is a calm, fixed pipe. The radio channel is a moving crowd. Four things make it hard, and multipath fading is the one that surprises everybody.',
  chips: [{ label: 'Paths', icon: 'wave' }, { label: 'Channel', icon: 'bolt' }, { label: 'Signal', icon: 'bars' }],
  legend: [{ color: '#2f86ce', label: 'direct path' }, { color: '#d0683a', label: 'reflected paths' }],
  learn: ['List the four reasons the channel is difficult', 'Explain multipath and fading', 'Say why mobility makes the channel time-varying'],
  terms: [['Multipath', 'The signal reaches the receiver along several paths with different delays.'], ['Fading', 'Rapid variation of signal strength caused by paths adding up and cancelling.'], ['Doppler shift', 'Frequency change caused by motion relative to the transmitter.'], ['Path loss', 'Reduction in power with distance.']],
  steps: [
    { title: 'A time-varying channel', tag: 'problem', vals: ['1 path', 'steady', 'strong'], body: <><p>The user moves, obstacles move, the orientation of the terminal changes. Even when the user stands still, a passing bus changes the channel. <Hl>Mobility turns the radio channel into a time-varying system.</Hl></p></>, changed: ['The user starts moving'] },
    { title: 'Small antennas', tag: 'problem', vals: ['1 path', 'weak antenna', 'weaker'], body: <><p>A handset is small and held in odd positions (hand, head). Its antenna has low gain and is easily affected by nearby objects. Small antennas have lower gain and are more affected by nearby objects.</p></>, changed: ['Hand blocks the antenna'] },
    { title: 'An obstacle-rich city', tag: 'problem', vals: ['4 paths', 'multipath', 'varying'], body: <><p>Buildings, cars, trees and people give <strong>multiple copies</strong> of the signal with different delays and phases: line-of-sight, reflection, diffraction and scattering all at once.</p></>, changed: ['Four paths to the phone'] },
    { title: 'Attenuation with distance', tag: 'technique', vals: ['4 paths', 'path loss', 'weaker'], body: <><p>Signal power falls with distance and through buildings and walls (shadowing). Higher frequencies are attenuated more. We quantify the distance part next (inverse-square law).</p></>, changed: ['Power decays with distance'] },
    { title: 'Interference and fading', tag: 'technique', vals: ['4 paths', 'add or cancel', 'fade'], body: <><p>The copies add. If they arrive in step they <strong>reinforce</strong>; if out of step (half a wavelength apart) they <strong>cancel</strong>. The result can be a strong or a very weak signal, distorted or delayed.</p><p>Moving just a few centimetres changes the path difference, so the strength changes quickly: <Hl>fast fading</Hl>.</p></>, changed: ['Constructive vs destructive'] },
  ],
  scene: ({ step, t }) => {
    const move = step >= 0 ? (Math.sin(t * 0.7) + 1) / 2 : 0
    const px = step === 0 || step >= 1 ? 120 + move * 60 : 150
    const TXp: Pt = [-200, -10]
    const rx: Pt = [px, 70]
    const paths: Pt[][] = [
      [TXp, [rx[0], rx[1] - 32]],
      [TXp, [-50, -92], [rx[0], rx[1] - 32]],
      [TXp, [10, -4], [rx[0], rx[1] - 32]],
      [TXp, [0, 46], [rx[0], rx[1] - 32]],
    ]
    const count = step === 0 || step === 1 ? 1 : 4
    const strength = step <= 1 ? 1 : 0.5 + 0.5 * Math.sin(t * 3 + move * 7)
    return (
      <g>
        <Tile x={0} y={100} a={280} tone="green" opacity={0.22} />
        <Building x={-60} y={-20} a={30} h={70} tone="slab" />
        <Building x={20} y={10} a={26} h={44} tone="purple" />
        <Tower x={-200} y={40} t={t} scale={0.9} />
        <Phone x={px} y={110} glow />
        {step === 1 && <g><Ico name="eye" x={px + 40} y={70} size={0} /><Pill x={px} y={36} text="hand blocks antenna" tone="bad" size={9.5} /></g>}
        {paths.slice(0, count).map((p, i) => <Link key={i} pts={p} kind="flow" arrow="end" color={i === 0 ? 'ink' : 'o'} opacity={0.9} />)}
        {step >= 2 && <Pill x={-60} y={-110} text={`${count} paths`} tone="info" />}
        {step === 3 && <Stream pts={paths[0]} t={t} n={4} speed={0.3} />}
        {step === 4 && <g>
          <rect x={150} y={-134} width={120} height={14} rx="7" fill="var(--paper-2)" stroke="#211e1b" strokeWidth="1.6" />
          <rect x={152} y={-132} width={Math.max(3, 116 * strength)} height={10} rx="5" fill={strength > 0.45 ? '#7fc278' : '#d9577a'} />
          <Txt x={210} y={-142} size={9.5} w={800}>signal strength</Txt>
        </g>}
      </g>
    )
  },
  Extras: () => {
    const [dx, setDx] = useState(0)
    const W = 600, H = 150
    const total = (d: number) => { const a = Math.cos(TAU * 0), b = Math.cos(TAU * d); return Math.hypot(a + 0.8 * Math.cos(TAU * d), 0.8 * Math.sin(TAU * d)) + b * 0 }
    const amp = total(dx)
    return (
      <>
        <Section kind="play" n="2" title="Play: two paths, one receiver">
          <Play title="Direct path + one reflection (80 % as strong)">
            <Slider label="Extra path length of the reflection (in wavelengths)" value={dx} min={0} max={2} step={0.01} onChange={setDx} show={(v) => v.toFixed(2) + ' λ'} />
            <svg className="viz" viewBox={`0 0 ${W} ${H}`} style={{ marginTop: 8 }}>
              <path d={`M0 ${H / 2}H${W}`} stroke="var(--muted-2)" strokeDasharray="4 4" />
              <path d={Array.from({ length: 241 }, (_, i) => `${i ? 'L' : 'M'}${(i / 240) * W},${H / 2 - Math.sin((i / 240) * TAU * 3) * 50}`).join(' ')} fill="none" stroke="var(--wave-a)" strokeWidth="2" opacity=".7" />
              <path d={Array.from({ length: 241 }, (_, i) => `${i ? 'L' : 'M'}${(i / 240) * W},${H / 2 - 0.8 * Math.sin((i / 240) * TAU * 3 - dx * TAU) * 50}`).join(' ')} fill="none" stroke="var(--wave-b)" strokeWidth="2" opacity=".7" />
              <path d={Array.from({ length: 241 }, (_, i) => `${i ? 'L' : 'M'}${(i / 240) * W},${H / 2 - (Math.sin((i / 240) * TAU * 3) + 0.8 * Math.sin((i / 240) * TAU * 3 - dx * TAU)) * 50 / 1.8 * 1}`).join(' ')} fill="none" stroke="var(--wave-c)" strokeWidth="3.4" />
            </svg>
            <Readouts items={[['Combined amplitude', fmt(amp, 2) + ' (1.8 = best, 0.2 = worst)'], ['Result', amp > 1.5 ? 'Constructive: strong' : amp < 0.6 ? 'Destructive: deep fade' : 'In between']]} />
            <p style={{ fontSize: 12, color: 'var(--muted)', marginTop: 6 }}>Blue = direct, orange = reflected, green = what the receiver actually sees. At 0.5 λ extra path they nearly cancel.</p>
          </Play>
        </Section>
        <Section kind="formula" n="3" title="The four difficulties">
          <Tiles>
            <Card tone="b" title="Mobility"><p>The user moves; obstacles and terminal orientation change with place and time. The channel varies quickly (Doppler shift, changing paths).</p></Card>
            <Card tone="o" title="Small antennas"><p>A handset is low, small and often blocked by the hand or head. Small antennas have lower gain and are more affected by nearby objects.</p></Card>
            <Card tone="r" title="Obstacle-rich cities"><p>Buildings, cars, trees and people → multiple copies with different delays and phases → interference and fading.</p></Card>
            <Card tone="v" title="Attenuation & fading"><p>Power falls with distance, buildings and walls (shadowing). Copies add constructively or destructively, so the signal can be weak, delayed, distorted.</p></Card>
          </Tiles>
        </Section>
        <Section kind="check" n="4" title="Check yourself">
          <MCQ id="ph-1" q="Fast fading mainly comes from…" opts={['Multiple paths adding constructively and destructively', 'The carrier being too strong', 'Cables overheating', 'Using digital modulation']} answer={0} why="Copies with different delays add or cancel; moving a little changes the path difference." />
          <MCQ id="ph-2" q="Why is the channel time-varying?" opts={['Because frequency is fixed', 'Because users, obstacles and orientation change with place and time', 'Because λ is constant', 'Because antennas are directional']} answer={1} why="Mobility makes the radio channel change continuously." />
        </Section>
        <Takeaways items={['Radio channel is hard: mobility, small antennas, obstacle-rich cities, attenuation + interference/fading.', 'Multipath: several copies; constructive or destructive → fading.', 'Mobility turns the radio channel into a time-varying system.']} />
      </>
    )
  },
}

/* =========================================================================
   C5  Inverse-square law
   ========================================================================= */
const isl: LessonDef = {
  id: 'inverse-square', module: 'Antennas & propagation', title: 'Power density falls as 1/d²', minutes: 11, level: 'Exam',
  lede: 'Why does a signal get weaker with distance, and by exactly how much? Because the same power is spread over a sphere that grows with the square of the distance.',
  chips: [{ label: 'Distance', icon: 'pin' }, { label: 'Sphere area', icon: 'globe' }, { label: 'Power density', icon: 'bolt' }],
  legend: [{ color: '#2f86ce', label: 'wavefront at distance d' }],
  learn: ['Derive S = Pt / 4πd²', 'See why doubling distance gives 1/4 power', 'Predict power at 2d, 3d, d/2'],
  formulas: [{ label: 'Sphere area', tex: 'A=4\\pi d^{2}' }, { label: 'Power density', tex: 'S=\\dfrac{P_t}{4\\pi d^{2}}\\propto\\dfrac{1}{d^{2}}' }],
  terms: [['Power density S', 'Power per unit area (W/m²) at distance d.'], ['Isotropic', 'Radiating equally in all directions.'], ['Inverse-square', 'Falls as 1 over distance squared.']],
  steps: [
    { title: 'Power spreads out', tag: 'idea', vals: ['d', '4πd²', 'Pt / 4πd²'], body: <><p>Imagine a transmitter radiating power <strong>Pt</strong> equally in all directions. At distance d the wave has spread over the surface of a sphere of radius d.</p><p>Surface area of a sphere: <Hl>A = 4πd²</Hl>.</p></>, changed: ['A sphere around the tower'] },
    { title: 'Power density', tag: 'formula', vals: ['d', '4πd²', 'S = Pt / 4πd²'], body: <><p>Power per unit area (power density):</p><p style={{ textAlign: 'center' }}><Tex m="S=\dfrac{P_t}{4\pi d^{2}}" /></p><p>So S ∝ 1/d². The receiver only catches the small patch of this sphere that its antenna covers.</p></>, changed: ['S depends on 1/d²'] },
    { title: 'Double the distance', tag: 'technique', vals: ['2d', '4 × 4πd²', 'S / 4'], body: <><p>At 2d the sphere’s area is 4π(2d)² = <strong>4 × larger</strong>. The same power is spread over 4× the area, so each square metre gets <Hl>¼</Hl>.</p></>, changed: ['Area 4×, density ¼'] },
    { title: 'Triple the distance', tag: 'technique', vals: ['3d', '9 × 4πd²', 'S / 9'], body: <><p>At 3d the area is <strong>9×</strong> larger, so power density is <Hl>1/9</Hl>.</p></>, changed: ['Area 9×, density 1/9'] },
    { title: 'The rule', tag: 'solution', vals: ['n·d', 'n² × area', 'S / n²'], body: <><p>Distance doubles ⇒ sphere area becomes 4× ⇒ power density becomes ¼. In general, multiply the distance by n and divide the power by n².</p><p>(This assumes ideal free-space conditions: real environments lose even more.)</p></>, changed: ['General rule: 1/n²'] },
  ],
  scene: ({ step, t }) => {
    const ds = [55, 110, 165]
    const hi = step <= 1 ? [0] : step === 2 ? [0, 1] : step === 3 ? [0, 2] : [0, 1, 2]
    return (
      <g>
        <Tile x={0} y={80} a={270} tone="green" opacity={0.2} />
        <Tower x={-215} y={85} t={t} />
        {ds.map((d, i) => {
          const cx = -215, cy = 75
          const rx = d * 1.5, ry = d * 0.9
          const on = hi.includes(i)
          const area = [1, 4, 9][i]
          return (
            <g key={d} opacity={on ? 1 : 0.15}>
              <path d={`M${cx},${cy - ry} A${rx},${ry} 0 0 1 ${cx},${cy + ry}`} fill="#2f86ce" fillOpacity="0.06" stroke="#2f86ce" strokeWidth="2.4" strokeDasharray={i ? '6 5' : undefined} />
              <circle cx={cx + rx} cy={cy} r="4.5" fill="#d0683a" stroke="#211e1b" />
              <Pill x={cx + rx} y={cy + 24 + i * 2} text={`${['d', '2d', '3d'][i]} · area ${area}×`} size={9.5} tone={i === 0 ? 'good' : i === 1 ? 'warn' : 'bad'} />
            </g>
          )
        })}
        {step >= 1 && <Pill x={0} y={-130} text={step >= 2 ? `S = Pt / (4π · d²)  → ${step === 2 ? '1/4' : step === 3 ? '1/9' : '1/n²'}` : 'S = Pt / (4π d²)'} mono tone="violet" size={12} />}
      </g>
    )
  },
  Extras: () => {
    const [d, setD] = useState(100)
    const [pt, setPt] = useState(10)
    const S = pt / (4 * Math.PI * d * d)
    const rel = (100 * 100) / (d * d)
    return (
      <>
        <Section kind="play" n="2" title="Play: move the receiver">
          <Play title="Isotropic transmitter, ideal free space">
            <div className="row"><Slider label="Transmit power Pt (W)" value={pt} min={1} max={100} step={1} onChange={setPt} /><Slider label="Distance d (m)" value={d} min={10} max={1000} step={10} onChange={setD} /></div>
            <svg className="viz" viewBox="0 0 600 70" style={{ marginTop: 8 }}>
              <rect x="0" y="35" width="600" height="2" fill="var(--muted-2)" />
              <circle cx={30} cy={36} r="9" fill="var(--rust)" stroke="var(--ink)" strokeWidth="2" /><Txt x={30} y={62} size={10}>TX</Txt>
              <circle cx={30 + (d / 1000) * 540} cy={36} r="9" fill="var(--green-2)" stroke="var(--ink)" strokeWidth="2" /><Txt x={30 + (d / 1000) * 540} y={62} size={10}>RX</Txt>
            </svg>
            <Readouts items={[['Area 4πd²', fmt(4 * Math.PI * d * d, 0) + ' m²'], ['Power density S', S.toExponential(2) + ' W/m²'], ['vs distance 100 m', fmt(rel, 2) + '× the power density'], ['In dB vs 100 m', fmt(dB10(rel), 1) + ' dB']]} />
          </Play>
        </Section>
        <Section kind="worked" n="3" title="Worked: how power density decays">
          <Table head={['Distance', 'Sphere area', 'Power density']} rows={[['d', '4πd²', 'S = Pt/4πd²'], ['2d', '4π(2d)² = 4 × 4πd²', 'S/4'], ['3d', '4π(3d)² = 9 × 4πd²', 'S/9']]} />
          <Callout kind="exam">Distance doubles ⇒ sphere area becomes 4× ⇒ power density becomes ¼. Write this in one line and you earn the mark.</Callout>
        </Section>
        <Section kind="check" n="4" title="Exercises">
          <Gen id="isl-g" gen={(r) => { const k = [2, 3, 4, 5, 10][Math.floor(r() * 5)]; return { k } }} render={(g) => (
            <Num id={`isl-1-${g.k}`} q={<>Distance is multiplied by <strong>{g.k}</strong>. By what factor does power density change? (answer as a decimal, e.g. 0.25)</>} answer={1 / (g.k * g.k)} abs={0.002} hint="Divide by n²." solution={<><Tex m={`1/${g.k}^2=${(1 / (g.k * g.k)).toFixed(4)}`} /></>} />
          )} />
          <MCQ id="isl-2" q="The sphere area at distance 3d compared with d is…" opts={['3×', '6×', '9×', '27×']} answer={2} why="A = 4πd² ⇒ (3d)² = 9d²." />
          <MCQ id="isl-3" q="Halving the distance makes received power…" opts={['Half', '2×', '4×', '8×']} answer={2} why="Distance ×½ ⇒ power × (1/(½))² = 4×." />
        </Section>
        <Takeaways items={['Sphere area A = 4πd². Power density S = Pt / 4πd² ∝ 1/d².', 'Distance × n ⇒ power ÷ n². Doubling ⇒ ¼; tripling ⇒ 1/9; halving ⇒ 4×.', 'Valid for ideal free space; real environments are worse.']} />
      </>
    )
  },
}

/* =========================================================================
   C6  Relative power formula and problems
   ========================================================================= */
const relp: LessonDef = {
  id: 'relative-power', module: 'Antennas & propagation', title: 'Relative power: P₂ = P₁ (d₁/d₂)²', minutes: 14, level: 'Exam',
  lede: 'The one formula that answers most “received power at a new distance” exam questions. Learn the 3-step method and drill it until it is automatic.',
  chips: [{ label: 'd₁ → d₂', icon: 'pin' }, { label: 'ratio (d₁/d₂)²', icon: 'scale' }, { label: 'P₂', icon: 'bolt' }],
  legend: [{ color: '#2f86ce', label: 'receiver' }],
  learn: ['Write P₂ = P₁ (d₁/d₂)² from memory', 'Apply the 3-step method to any distance change', 'Solve the lecture’s practice problems'],
  formulas: [{ label: 'Relative power', tex: 'P_2=P_1\\left(\\dfrac{d_1}{d_2}\\right)^{2}' }],
  terms: [['P₁, d₁', 'Known power and the distance it was measured at.'], ['P₂, d₂', 'Power we want, at the new distance.'], ['µW', 'Microwatt, 10⁻⁶ W.']],
  steps: [
    { title: 'The formula', tag: 'formula', vals: ['P₁ at d₁', 'ratio', 'P₂'], body: <><p>In free space, received power is proportional to 1/d². So the ratio of two powers is the inverse square of the ratio of distances:</p><p style={{ textAlign: 'center' }}><Tex m="P_2=P_1\left(\dfrac{d_1}{d_2}\right)^{2}" /></p><p>P₁ is the known power at d₁; P₂ is the power at d₂. Assume everything else (transmit power, antennas, frequency) is constant.</p></>, changed: ['d₁ over d₂, squared'] },
    { title: 'Double the distance', tag: 'technique', vals: ['d → 2d', '(1/2)² = ¼', 'P₁ / 4'], body: <><ol><li>Start: P₂ = P₁ (d₁/d₂)²</li><li>Set d₂ = 2d₁ → P₂ = P₁ (1/2)²</li><li>Simplify: P₂ = P₁ / 4</li></ol><p><Hl>Rule: doubling distance gives one quarter of the received power.</Hl></p></>, changed: ['One quarter'] },
    { title: 'Triple the distance', tag: 'technique', vals: ['d → 3d', '(1/3)² = 1/9', 'P₁ / 9'], body: <><p>d₂ = 3d₁ ⇒ P₂ = P₁ (1/3)² = <strong>P₁/9</strong>.</p></>, changed: ['One ninth'] },
    { title: 'Halve the distance', tag: 'technique', vals: ['d → d/2', '(2)² = 4', '4 × P₁'], body: <><p>d₂ = 0.5 d₁ ⇒ P₂ = P₁ (1/0.5)² = <strong>4P₁</strong>. Coming closer helps a lot.</p></>, changed: ['Four times'] },
    { title: 'Example: 50 µW at 300 m', tag: 'solution', vals: ['300 → 100 m', '(3)² = 9', '450 µW'], body: <><p>P₁ = 50 µW at d₁ = 300 m. Find P₂ at d₂ = 100 m.</p><p>P₂ = 50 × (300/100)² = 50 × 9 = <strong>450 µW</strong>. Reducing distance by a factor of 3 increases power 3² = 9 times.</p></>, changed: ['450 µW at 100 m'] },
  ],
  scene: ({ step, t }) => {
    const cfg = [[100, 100], [100, 200], [100, 300], [100, 50], [300, 100]][step]
    const [d1, d2] = cfg
    const x = (d: number) => -190 + (d / 300) * 360
    const P1 = step === 4 ? 50 : 100
    const P2 = P1 * (d1 / d2) ** 2
    const bar = (v: number, max: number) => Math.min(120, (v / max) * 120)
    return (
      <g>
        <Tile x={0} y={90} a={280} tone="green" opacity={0.2} />
        <Tower x={-215} y={80} t={t} scale={0.9} />
        <path d={`M${-190},60 H${x(Math.max(d1, d2)) + 20}`} stroke="#8b847a" strokeDasharray="4 4" />
        {[[d1, 'P₁', '#7fc278'], [d2, 'P₂', '#d9577a']].map(([d, n, c], i) => (
          <g key={n as string}>
            <Phone x={x(d as number)} y={90 + (i ? 22 : -4)} glow={i === 0} scale={0.9} />
            <Pill x={x(d as number)} y={34 + (i ? 70 : 0)} text={`${n} @ ${d} m`} size={10} tone={i === 0 ? 'good' : 'bad'} />
          </g>
        ))}
        <g transform="translate(150 -110)">
          <rect x="-90" y="0" width="190" height="64" rx="10" fill="var(--pill-bg)" stroke="#211e1b" strokeWidth="1.8" />
          <rect x="-82" y="10" width={bar(P1, 450)} height="12" rx="4" fill="#7fc278" stroke="#211e1b" />
          <rect x="-82" y="34" width={Math.max(3, bar(P2, 450))} height="12" rx="4" fill="#d9577a" stroke="#211e1b" />
          <Txt x={-82} y={7} size={0}>.</Txt>
          <Txt x={-84 + bar(P1, 450) + 6} y={20} size={9.5} anchor="start" w={800}>{`P₁ = ${fmt(P1, 1)}`}</Txt>
          <Txt x={-84 + Math.max(3, bar(P2, 450)) + 6} y={44} size={9.5} anchor="start" w={800}>{`P₂ = ${fmt(P2, 2)}`}</Txt>
          <Txt x={5} y={59} size={9} op={0.65}>µW (bar chart)</Txt>
        </g>
        <Pill x={0} y={-130} text={`P₂ = P₁ × (${d1}/${d2})² = P₁ × ${fmt((d1 / d2) ** 2, 3)}`} mono tone="violet" size={11} />
      </g>
    )
  },
  Extras: () => (
    <>
      <Section kind="formula" n="2" title="The three-step method">
        <F m="P_2=P_1\left(\dfrac{d_1}{d_2}\right)^{2}" big />
        <ol className="steps">
          <li>Write down P₁, d₁ (the known pair) and d₂ (the new distance).</li>
          <li>Substitute into P₂ = P₁ (d₁/d₂)². Put the <strong>old</strong> distance on top.</li>
          <li>Simplify the ratio, square it, multiply by P₁. Keep the units of P₁.</li>
        </ol>
        <Table head={['Change in distance', 'P₂ / P₁', 'Result']} rows={[['×2', '(1/2)² = 1/4', 'one quarter'], ['×3', '(1/3)² = 1/9', 'one ninth'], ['×4', '(1/4)² = 1/16', 'one sixteenth'], ['×½', '(2)² = 4', 'four times'], ['×⅓', '(3)² = 9', 'nine times']]} />
      </Section>
      <Section kind="worked" n="3" title="Worked examples from the lecture">
        <Worked title="80 µW at 100 m. Power at 200 m?" steps={[<>d₂ = 2d₁, so P₂ = 80 (100/200)²</>, <><Tex m="=80\times\tfrac14=20\,\mu W" /></>]} answer="20 µW" />
        <Worked title="10 µW at 50 m. Power at 150 m?" steps={[<>P₂ = 10 (50/150)²</>, <><Tex m="=10\times\tfrac19=1.11\,\mu W" /></>]} answer="1.11 µW" />
        <Worked title="2 µW at 120 m. Power at 480 m?" steps={[<>P₂ = 2 (120/480)² = 2 (1/4)²</>, <><Tex m="=2/16=0.125\,\mu W" /></>]} answer="0.125 µW (the distance grew 4×, so power fell 16×)" />
        <Worked title="A receiver gets 50 µW at 300 m. What power at 100 m?" steps={[<>P₂ = 50 (300/100)² = 50 × 9</>, 'Closer by a factor of 3 → 3² = 9 times more power']} answer="450 µW" />
      </Section>
      <Section kind="check" n="4" title="Drill: fresh numbers every time">
        <Gen id="rp-g" gen={(r) => { const d1 = [50, 100, 120, 200, 300][Math.floor(r() * 5)]; const k = [0.5, 2, 3, 4][Math.floor(r() * 4)]; const P = [10, 20, 40, 50, 80][Math.floor(r() * 5)]; return { d1, d2: d1 * k, P } }} render={(g) => (
          <Num id={`rp-1-${g.d1}-${g.d2}-${g.P}`} q={<>A receiver gets <strong>{g.P} µW</strong> at <strong>{g.d1} m</strong>. What power (µW) does it get at <strong>{g.d2} m</strong>?</>} answer={g.P * (g.d1 / g.d2) ** 2} unit="µW" tol={0.03} hint="P₂ = P₁ (d₁/d₂)²." solution={<><Tex m={`P_2=${g.P}\\left(\\tfrac{${g.d1}}{${g.d2}}\\right)^{2}=${fmt(g.P * (g.d1 / g.d2) ** 2, 3)}\\,\\mu W`} /></>} />
        )} />
        <Num id="rp-2" q="A receiver gets 20 µW at 50 m. What is the power at 150 m, in µW?" answer={2.222} tol={0.02} unit="µW" solution={<><Tex m="20\times(1/3)^2=2.222\,\mu W" /></>} />
        <Num id="rp-3" q="Power at 400 m is 12 mW. What is it at 100 m, in mW?" answer={192} tol={0.02} unit="mW" hint="400 → 100 m is ×¼ the distance: power ×16." solution={<><Tex m="12\times(400/100)^2=192\,\text{mW}" /></>} />
        <MCQ id="rp-4" q="The received power at 300 m is 1/9 of the power at 100 m. This agrees with…" opts={['P ∝ d', 'P ∝ 1/d', 'P ∝ 1/d²', 'P ∝ d²']} answer={2} why="d tripled ⇒ power ÷ 9 = 1/3²." />
      </Section>
      <Takeaways items={['P₂ = P₁ (d₁/d₂)². Old distance on top, new distance on the bottom.', 'Double distance ⇒ P/4. Triple ⇒ P/9. Half ⇒ 4P. Third ⇒ 9P.', 'Keep the unit of P₁ (µW stays µW).']} />
    </>
  ),
}

/* =========================================================================
   C7  Decibels
   ========================================================================= */
const decibel: LessonDef = {
  id: 'decibels', module: 'Antennas & propagation', title: 'Decibels & dBm', minutes: 16, level: 'Exam',
  lede: 'Powers in wireless span trillions to one. Decibels squash that range into small, add-able numbers. Learn the three formulas and four rule-of-thumb values and most dB questions become mental maths.',
  chips: [{ label: 'Ratio', icon: 'scale' }, { label: 'dB', icon: 'bars' }, { label: 'Rule', icon: 'bolt' }],
  legend: [{ color: '#7fc278', label: 'gain (+dB)' }, { color: '#d9577a', label: 'loss (−dB)' }],
  learn: ['Convert a power ratio to dB and back', 'Use ΔP = 20 log₁₀(d₁/d₂) for distance changes', 'Convert between mW, µW and dBm', 'Recall the ±3 dB and ±6 dB rules'],
  formulas: [{ label: 'Power ratio → dB', tex: '\\Delta P=10\\log_{10}\\!\\left(\\dfrac{P_2}{P_1}\\right)' }, { label: 'dB → power ratio', tex: '\\dfrac{P_2}{P_1}=10^{\\Delta P/10}' }, { label: 'Distance change (free space)', tex: '\\Delta P=20\\log_{10}\\!\\left(\\dfrac{d_1}{d_2}\\right)' }, { label: 'dBm', tex: 'P(\\text{dBm})=10\\log_{10}P(\\text{mW})' }, { label: 'Path loss in dBm', tex: 'P_2=P_1-20\\log_{10}\\!\\left(\\dfrac{d_2}{d_1}\\right)' }],
  terms: [['dB', 'Decibel: 10 log₁₀ of a POWER ratio. A relative unit.'], ['dBm', 'Decibels relative to 1 mW. An absolute power level.'], ['log₁₀', 'Base-10 logarithm: log₁₀(100) = 2.'], ['mW / µW', '10⁻³ W and 10⁻⁶ W. 1 mW = 1000 µW.']],
  steps: [
    { title: 'Why decibels?', tag: 'idea', vals: ['—', '—', '—'], body: <><p>A signal can drop from watts at the transmitter to nanowatts at the receiver. Multiplying such ratios is awkward. <Hl>A logarithm turns multiplication into addition</Hl>: two stages with +3 dB each give +6 dB.</p></>, changed: ['A very wide power range'] },
    { title: 'Power ratio in dB', tag: 'formula', vals: ['2×', '+3.01 dB', '10 log(2)'], body: <><p>ΔP = 10 log₁₀(P₂ / P₁). Double the power → 10 log 2 = <strong>+3.01 dB</strong>. Halve → <strong>−3.01 dB</strong>. ×10 → +10 dB. ÷10 → −10 dB.</p></>, changed: ['×2 is +3 dB'] },
    { title: 'Distance in dB', tag: 'formula', vals: ['d × 2', '−6.02 dB', '20 log(½)'], body: <><p>Since power ∝ 1/d², ΔP = 10 log (d₁/d₂)² = <Hl>20 log₁₀(d₁/d₂)</Hl>. The 20 appears <em>after substituting the squared law</em>.</p><p>Double the distance → ΔP = 20 log(1/2) = <strong>−6.02 dB</strong>.</p></>, changed: ['×2 distance = −6 dB'] },
    { title: 'The −6 dB rule', tag: 'technique', vals: ['d × 2 → ¼', '−6.02 dB', '10 log ¼'], body: <><p>Derivation: d₂ = 2d₁ ⇒ P₂/P₁ = ¼ ⇒ ΔP = 10 log₁₀(0.25) = −6.02 dB. <Hl>Class memory rule: 2× distance ⇒ ¼ power ⇒ −6 dB.</Hl></p><p>Triple: −9.54 dB. Quadruple: −12.04 dB. Halve: +6.02 dB.</p></>, changed: ['−6.02 dB derived'] },
    { title: 'dBm: an absolute level', tag: 'technique', vals: ['1 mW', '0 dBm', '10 log P(mW)'], body: <><p>dB is relative. <strong>dBm</strong> is relative to 1 mW: P(dBm) = 10 log₁₀ P(mW). So 1 mW = 0 dBm; 10 mW = 10 dBm; 100 mW = 20 dBm; 1 µW = −30 dBm.</p><p>Units: 1 mW = 1000 µW, 1 µW = 10⁻³ mW.</p></>, changed: ['0 dBm = 1 mW'] },
    { title: 'Path loss in dBm', tag: 'solution', vals: ['−70 dBm @100 m', '−83.98 dBm @500 m', '−13.98 dB'], body: <><p>P₂(dBm) = P₁(dBm) − 20 log₁₀(d₂/d₁). Example: −70 dBm at 100 m, move to 500 m: 20 log 5 = 13.98 ⇒ P₂ = <strong>−83.98 dBm</strong>.</p></>, changed: ['Subtract the dB loss'] },
  ],
  scene: ({ step, t }) => {
    const ladder: [string, number][] = [['×10', 10], ['×2', 3.01], ['×1', 0], ['×½', -3.01], ['÷4', -6.02], ['÷10', -10]]
    return (
      <g>
        <path d="M0,-120 V120" stroke="#211e1b" strokeWidth="2" />
        {ladder.map(([lab, db], i) => {
          const y = -90 + i * 36
          const on = step === 0 || (step === 1 && i < 4) || (step === 3 && i === 4) || (step === 2 && i === 4)
          return (
            <g key={lab} opacity={step >= 4 ? 0.3 : on ? 1 : 0.35}>
              <rect x={0} y={y - 11} width={Math.abs(db) * 7} height={22} rx="5" transform={db < 0 ? `translate(${db * 7} 0)` : ''} fill={db >= 0 ? '#b2d491' : '#f6cfc7'} stroke="#211e1b" strokeWidth="1.6" />
              <Txt x={-215} y={y + 4} size={12} w={800} anchor="start">{lab}</Txt>
              <Txt x={db >= 0 ? db * 7 + 8 : db * 7 - 8} y={y + 4} size={11} w={800} anchor={db >= 0 ? 'start' : 'end'}>{(db > 0 ? '+' : '') + db.toFixed(2)} dB</Txt>
            </g>
          )
        })}
        {step >= 2 && step <= 3 && (
          <g className="fade-in">
            <Tower x={110} y={-60} t={t} scale={0.7} />
            <Phone x={180} y={-40} glow scale={0.8} /><Phone x={240} y={30} scale={0.8} />
            <Pill x={180} y={-80} text="d" size={9.5} /><Pill x={225} y={-8} text="2d → −6 dB" size={9.5} tone="bad" />
          </g>
        )}
        {step >= 4 && (
          <g className="fade-in">
            <Block x={200} y={-40} a={30} h={14} tone="orange" label="1 mW" sub="0 dBm" />
            <Block x={200} y={50} a={30} h={14} tone="blue" label="1 µW" sub="−30 dBm" />
            <Link pts={[[200, -5], [200, 30]]} color="o" />
          </g>
        )}
        {step === 5 && <><Pill x={-20} y={118} text="−70 dBm  −13.98 dB  =  −83.98 dBm" mono tone="violet" size={11} /></>}
      </g>
    )
  },
  Extras: () => {
    const [ratio, setRatio] = useState(Math.log10(2))
    const [dr, setDr] = useState(2)
    const [dbm, setDbm] = useState(-70)
    const R = Math.pow(10, ratio)
    return (
      <>
        <Section kind="play" n="2" title="Play: calculators that show the working">
          <Play title="Power ratio ↔ dB">
            <Slider label="Power ratio P₂/P₁ (log slider 0.01× to 100×)" value={ratio} min={-2} max={2} step={0.005} onChange={setRatio} show={() => fmt(R, 3) + '×'} />
            <Readouts items={[['ΔP = 10 log₁₀(ratio)', fmt(dB10(R), 2) + ' dB'], ['Meaning', R > 1 ? 'gain (signal stronger)' : R < 1 ? 'loss (signal weaker)' : 'no change']]} />
          </Play>
          <Play title="Distance change → dB (free space)">
            <Slider label="Distance multiplier d₂/d₁" value={dr} min={0.25} max={10} step={0.05} onChange={setDr} show={(v) => v.toFixed(2) + '×'} />
            <Readouts items={[['Power change P₂/P₁ = (d₁/d₂)²', fmt(1 / (dr * dr), 4)], ['ΔP = 20 log₁₀(d₁/d₂)', fmt(dB20(1 / dr), 2) + ' dB']]} />
          </Play>
          <Play title="dBm ↔ mW ↔ µW">
            <Slider label="Level in dBm" value={dbm} min={-110} max={40} step={1} onChange={setDbm} show={(v) => v + ' dBm'} />
            <Readouts items={[['mW = 10^(dBm/10)', fromDB10(dbm).toExponential(3) + ' mW'], ['µW', (fromDB10(dbm) * 1000).toExponential(3) + ' µW'], ['W', (fromDB10(dbm) / 1000).toExponential(3) + ' W']]} />
          </Play>
        </Section>
        <Section kind="formula" n="3" title="Decibel formulas and the memory table">
          <Tiles>
            <Card tone="b" title="Power ratio"><p><Tex m="\Delta P=10\log_{10}(P_2/P_1)" /></p></Card>
            <Card tone="v" title="Distance (squared law)"><p><Tex m="\Delta P=20\log_{10}(d_1/d_2)" /></p></Card>
            <Card tone="o" title="dBm"><p><Tex m="P(\text{dBm})=10\log_{10}P(\text{mW})" /></p></Card>
          </Tiles>
          <Table head={['Power change', 'P₂/P₁', 'ΔP (dB)']} rows={[['Same', '1', '0 dB'], ['Doubles', '2', '+3.01 dB'], ['One quarter', '0.25', '−6.02 dB'], ['Tenfold', '10', '+10 dB'], ['Halves', '0.5', '−3.01 dB'], ['One tenth', '0.1', '−10 dB']]} />
          <Table head={['Distance change', 'P₂/P₁', 'ΔP (dB)']} rows={[['×2', '1/4', '−6.02 dB'], ['×3', '1/9', '−9.54 dB'], ['×4', '1/16', '−12.04 dB'], ['×½', '4', '+6.02 dB'], ['×⅓', '9', '+9.54 dB']]} />
          <Callout kind="trap">Use <strong>10 log</strong> for <em>power ratios</em>. The <strong>20 log</strong> appears only after you substitute the squared distance law. Do not use 20 log on a power ratio. Also: dBm is absolute (relative to 1 mW); dB is a ratio. Convert µW → mW first (÷1000) before taking 10 log.</Callout>
        </Section>
        <Section kind="worked" n="4" title="Derivation: the −6 dB rule">
          <Worked title="Show that doubling the distance costs 6 dB" steps={[<>Double distance: d₂ = 2d₁.</>, <>Inverse-square law: P₂/P₁ = (d₁/d₂)² = (1/2)² = 1/4.</>, <><Tex m="\Delta P=10\log_{10}(1/4)=10\log_{10}(0.25)=-6.02\,\text{dB}" /></>]} answer="Class memory rule: 2× distance ⇒ ¼ power ⇒ −6 dB" />
          <Worked title="−70 dBm at 100 m. Level at 500 m in dBm and µW?" steps={[<><Tex m="P_2=-70-20\log_{10}(500/100)=-70-20(0.69897)" /></>, <><Tex m="=-83.98\,\text{dBm}" /></>, <>mW: 10^(−8.398) = 3.99×10⁻⁹ mW</>, <>µW: ×1000 → 3.99×10⁻⁶ µW</>]} answer="−83.98 dBm ≈ 3.99×10⁻⁶ µW" />
        </Section>
        <Section kind="check" n="5" title="Exercises">
          <Num id="db-1" q="A signal is stronger by 12 dB. What is the power ratio P₁/P₂ ?" answer={15.85} tol={0.01} hint="10^(12/10)" solution={<><Tex m="10^{12/10}=10^{1.2}=15.85" /></>} />
          <Num id="db-2" q="Distance reduced from 400 m to 100 m. Change in received power in dB?" answer={12.04} abs={0.05} unit="dB" hint="ΔP = 20 log(d₁/d₂) = 20 log 4." solution={<><Tex m="20\log_{10}(400/100)=20(0.60206)=12.04\,\text{dB}" /></>} />
          <Num id="db-3" q="Convert 2.222 µW to dBm." answer={-26.53} abs={0.05} unit="dBm" hint="Convert to mW first: 2.222 µW = 2.222×10⁻³ mW." solution={<><Tex m="10\log_{10}(2.222\times10^{-3})=10(-2.653)=-26.53\,\text{dBm}" /></>} />
          <Num id="db-4" q="A signal is 3 dB stronger at A than at B. Power ratio P_A/P_B ≈ ?" answer={2} abs={0.02} solution={<><Tex m="10^{3/10}=10^{0.3}=1.995\approx2" /></>} />
          <MCQ id="db-5" q="A signal decreases by 12 dB. The power ratio P₂/P₁ is about…" opts={['15.85', '0.0631', '0.25', '1/12']} answer={1} why="10^(−12/10) = 10^(−1.2) = 0.0631, about 1:15.85." />
        </Section>
        <Takeaways items={['ΔP = 10 log₁₀(P₂/P₁). Power ×2 = +3.01 dB; ×¼ = −6.02 dB; ×10 = +10 dB.', 'Distance: ΔP = 20 log₁₀(d₁/d₂). ×2 = −6.02 dB; ×3 = −9.54 dB; ×4 = −12.04 dB; ×½ = +6.02 dB.', 'dBm = 10 log₁₀ P(mW). Convert µW → mW (÷1000) first. 0 dBm = 1 mW.', 'Path loss: P₂(dBm) = P₁(dBm) − 20 log₁₀(d₂/d₁).', 'Class rule: double the distance ⇒ ¼ the power ⇒ −6 dB.']} />
      </>
    )
  },
}

/* =========================================================================
   C8  Path-loss workshop (all of the lecture's problems)
   ========================================================================= */
const workshop: LessonDef = {
  id: 'pathloss-workshop', module: 'Antennas & propagation', title: 'Path-loss workshop: every lecture problem', minutes: 25, level: 'Exam',
  lede: 'A guided workout built from the lecture’s own worked problems, then fresh-number versions. Do them in order: units, distance ratio, formula, answer.',
  chips: [{ label: 'Given', icon: 'book' }, { label: 'Formula', icon: 'scale' }, { label: 'Answer', icon: 'check' }],
  legend: [{ color: '#7fc278', label: 'received power' }],
  learn: ['Solve P₂ and dBm problems end to end', 'Convert µW ↔ mW ↔ dBm correctly', 'Recognise which formula a question wants'],
  terms: [['Free-space path loss', 'Power loss with distance when nothing else blocks the signal.'], ['Rearrange', 'Solve a formula for a different unknown (e.g. find d₂).']],
  steps: [
    { title: 'Choose the formula', tag: 'technique', vals: ['read', 'pick', '—'], body: <><p>Read the question and decide: is the answer a <strong>power</strong> in µW/mW (use P₂ = P₁(d₁/d₂)²), a <strong>dB change</strong> (use 20 log), or a <strong>level in dBm</strong> (use P₂ = P₁ − 20 log(d₂/d₁))?</p></>, changed: ['Three problem types'] },
    { title: 'Units first', tag: 'technique', vals: ['µW → mW', '÷ 1000', 'then 10 log'], body: <><p>Convert before you take logs: 1 mW = 1000 µW. 2.222 µW = 2.222×10⁻³ mW. dBm = 10 log₁₀(P in mW).</p></>, changed: ['µW to mW'] },
    { title: 'Write and substitute', tag: 'technique', vals: ['Given', 'Formula', 'Substitute'], body: <><p>Always lay out: <strong>Given → Formula → Substitute → Simplify → Final answer</strong>. Examiners award marks for each line.</p></>, changed: ['Five-line layout'] },
    { title: 'Sanity check', tag: 'solution', vals: ['closer → more', 'farther → less', 'ok?'], body: <><p>Closer ⇒ power must <em>rise</em> (positive dB change). Farther ⇒ it must <em>fall</em>. If your answer disagrees, you inverted a ratio.</p></>, changed: ['Direction check'] },
  ],
  scene: ({ step, t }) => (
    <g>
      <Tile x={0} y={85} a={240} tone="green" opacity={0.2} />
      <Tower x={-190} y={80} t={t} />
      {[0, 1, 2].map((i) => <Phone key={i} x={-60 + i * 110} y={85} scale={0.85} glow={i === 0} />)}
      <Pill x={0} y={-125} text={['pick the right formula', 'µW → mW before log', 'Given → Formula → Substitute', 'closer = more power'][step]} mono tone="violet" size={12} />
      {step === 0 && <>{[['P₂ = P₁(d₁/d₂)²', -110], ['ΔP = 20 log(d₁/d₂)', 0], ['P₂ = P₁ − 20 log(d₂/d₁)', 120]].map(([s, x], i) => <Pill key={i} x={x as number} y={-60} text={s as string} mono size={9.5} tone={(['good', 'warn', 'info'] as const)[i]} />)}</>}
      {step === 1 && <><Pill x={-100} y={-60} text="2.222 µW" mono /><Link pts={[[-50, -60], [10, -60]]} /><Pill x={110} y={-60} text="0.002222 mW" mono tone="good" /></>}
      {step === 3 && <><Link pts={[[-60, 50], [160, 50]]} arrow="end" /><Pill x={50} y={22} text="farther → less" tone="bad" size={10} /></>}
    </g>
  ),
  Extras: () => (
    <>
      <Section kind="worked" n="2" title="The lecture’s problems, solved">
        <Worked title="Problem 1: 50 µW at 300 m. Power at 100 m?" given="P₁ = 50 µW, d₁ = 300 m, d₂ = 100 m." steps={[<><Tex m="P_2=P_1(d_1/d_2)^2" /></>, <><Tex m="=50\,(300/100)^2=50\times9" /></>]} answer="P₂ = 450 µW" />
        <Worked title="Problem 2: 10 µW at 50 m. Power at 150 m?" steps={[<><Tex m="P_2=10\,(50/150)^2=10\times\tfrac19" /></>]} answer="1.11 µW" />
        <Worked title="Problem 3: 20 µW at 50 m. Received power at 150 m in dBm?" steps={[<><Tex m="P_2=20(1/3)^2=2.222\,\mu W" /></>, <>Convert: 2.222 µW = 2.222×10⁻³ mW</>, <><Tex m="P(\text{dBm})=10\log_{10}(2.222\times10^{-3})=10(-2.653)" /></>]} answer="−26.53 dBm" />
        <Worked title="Problem 4: distance reduced from 400 m to 100 m. Change in dB?" steps={[<><Tex m="\Delta P=20\log_{10}(400/100)=20\log_{10}4" /></>, <>log₁₀4 = 0.60206 → 20 × 0.60206</>]} answer="12.04 dB (power increases)" />
        <Worked title="Problem 5: stronger by 12 dB. Power ratio?" steps={[<><Tex m="P_1/P_2=10^{12/10}=10^{1.2}" /></>]} answer="≈ 15.85 (about 15.8 : 1)" />
        <Worked title="Problem 6: weaker by 12 dB. Power ratio P₂/P₁?" steps={[<><Tex m="P_2/P_1=10^{-12/10}=10^{-1.2}" /></>]} answer="≈ 0.0631 (about 1 : 15.85)" />
        <Worked title="Problem 7: −70 dBm at 100 m. Power in dBm at 500 m?" steps={[<><Tex m="P_2=-70-20\log_{10}(500/100)" /></>, <>20 log 5 = 20 × 0.69897 = 13.98</>]} answer="−83.98 dBm" />
        <Worked title="Problem 8: same as 7, answer in µW?" steps={[<>−83.98 dBm → 10^(−8.398) = 3.99×10⁻⁹ mW</>, <>× 1000 → µW</>]} answer="≈ 3.99×10⁻⁶ µW (= 0.00000399 µW)" />
        <Worked title="Problem 9: 80 µW at 100 m. Power at 200 m?" steps={[<>d doubles ⇒ P/4</>]} answer="20 µW" />
        <Worked title="Problem 10: −80 dBm at 200 m. Level at 50 m?" steps={[<><Tex m="P_2=-80-20\log_{10}(50/200)=-80+12.04" /></>]} answer="−67.96 dBm" />
        <Worked title="Problem 11: 2 µW at 120 m. Power at 480 m?" steps={[<><Tex m="2\,(120/480)^2=2/16" /></>]} answer="0.125 µW" />
        <Worked title="Problem 12: −60 dBm at 100 m. Level at 200 m?" steps={[<>Double distance: −6.02 dB</>]} answer="−66.02 dBm" />
        <Worked title="Problem 13: A signal is 3 dB stronger at A than B. Ratio P_A/P_B?" steps={[<><Tex m="10^{3/10}=10^{0.3}=1.995" /></>]} answer="≈ 2 : 1" />
      </Section>
      <Section kind="check" n="3" title="Now do them yourself (numbers re-roll)">
        <Gen id="pw-1" gen={(r) => { const P = [20, 40, 50, 80][Math.floor(r() * 4)]; const d1 = [50, 100, 200][Math.floor(r() * 3)]; const d2 = d1 * [2, 3, 4][Math.floor(r() * 3)]; return { P, d1, d2 } }} render={(g) => {
          const p2 = g.P * (g.d1 / g.d2) ** 2
          return <Num id={`pw1-${g.P}-${g.d1}-${g.d2}`} tag="Type A: power" q={<>{g.P} µW at {g.d1} m. What power (µW) at {g.d2} m?</>} answer={p2} tol={0.03} unit="µW" solution={<><Tex m={`${g.P}(${g.d1}/${g.d2})^2=${fmt(p2, 3)}\\,\\mu W`} /></>} />
        }} />
        <Gen id="pw-2" gen={(r) => { const d1 = [100, 200, 400][Math.floor(r() * 3)]; const k = [2, 3, 4, 5, 10][Math.floor(r() * 5)]; return { d1, d2: d1 * k } }} render={(g) => (
          <Num id={`pw2-${g.d1}-${g.d2}`} tag="Type B: dB change" q={<>Distance grows from {g.d1} m to {g.d2} m. By how many dB does the received power change? (negative for a loss)</>} answer={-dB20(g.d2 / g.d1)} abs={0.05} unit="dB" solution={<><Tex m={`20\\log_{10}(${g.d1}/${g.d2})=${fmt(-dB20(g.d2 / g.d1), 2)}\\,\\text{dB}`} /></>} />
        )} />
        <Gen id="pw-3" gen={(r) => { const p1 = -[50, 60, 70, 80][Math.floor(r() * 4)]; const d1 = [50, 100, 200][Math.floor(r() * 3)]; const d2 = d1 * [2, 3, 5, 10][Math.floor(r() * 4)]; return { p1, d1, d2 } }} render={(g) => {
          const p2 = g.p1 - dB20(g.d2 / g.d1)
          return <Num id={`pw3-${g.p1}-${g.d1}-${g.d2}`} tag="Type C: dBm level" q={<>{g.p1} dBm at {g.d1} m. What level (dBm) at {g.d2} m?</>} answer={p2} abs={0.06} unit="dBm" solution={<><Tex m={`${g.p1}-20\\log_{10}(${g.d2}/${g.d1})=${fmt(p2, 2)}\\,\\text{dBm}`} /></>} />
        }} />
        <Gen id="pw-4" gen={(r) => ({ uw: [0.5, 2, 5, 20, 50][Math.floor(r() * 5)] })} render={(g) => (
          <Num id={`pw4-${g.uw}`} tag="Type D: unit conversion" q={<>Convert {g.uw} µW to dBm.</>} answer={10 * Math.log10(g.uw / 1000)} abs={0.06} unit="dBm" hint="µW → mW: divide by 1000, then 10 log." solution={<><Tex m={`10\\log_{10}(${g.uw}/1000)=${fmt(10 * Math.log10(g.uw / 1000), 2)}\\,\\text{dBm}`} /></>} />
        )} />
        <Num id="pw-5" tag="Challenge" q="A mobile needs at least 10 mW. At 200 m it gets 90 mW. At what maximum distance (m) does it still get 10 mW?" answer={600} tol={0.02} unit="m" hint="P₂/P₁ = (d₁/d₂)² → d₂ = d₁ √(P₁/P₂)." solution={<><Tex m="d_2=200\sqrt{90/10}=200\times3=600\,\text{m}" /></>} />
      </Section>
      <Takeaways items={['Pick the formula by the unit of the answer: µW → ratio-squared; dB change → 20 log of distance ratio; dBm level → subtract 20 log(d₂/d₁).', 'µW ÷ 1000 → mW before any 10 log.', 'Closer = positive dB change; farther = negative.', 'Layout: Given → Formula → Substitute → Simplify → Final answer.']} />
    </>
  ),
}

export const C: LessonDef[] = [antenna, antlen, propagation, hard, isl, relp, decibel, workshop]
void Hl; void Seg; void Packet; void Rings; void along; void Waveform; void F
