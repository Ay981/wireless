import { useState } from 'react'
import { Block, Ico, Link, Phone, Pill, Rings, Tile, Tower, Txt, Waveform, Building, type LessonDef, type Tone } from '../ui/stage'
import { Callout, Hl, MCQ, Num, Play, Readouts, Section, Seg, Slider, Table, Takeaways, Tile as Card, Tiles, T } from '../ui/kit'
import { Fields, Node, Range, Lanes, pulse, appear } from '../ui/scenes'
import { fmt } from '../lib/math'
import * as N from '../notes/ch3x'

/* =========================================================================
   3.2 Frequency allocation & regulation
   ========================================================================= */
const regulation: LessonDef = {
  id: 'regulation', module: 'Signals, media & spectrum', title: 'Frequency allocation & regulation', minutes: 12, level: 'Core',
  lede: 'Radio spectrum is a scarce, shared resource, so it is planned worldwide by the ITU, nationally by regulators, and split into licensed and licence-free bands.',
  chips: [{ label: 'Body', icon: 'globe' }, { label: 'Scope', icon: 'pin' }, { label: 'Band', icon: 'radio' }],
  legend: [{ color: '#e8834d', label: 'licensed' }, { color: '#2f8a43', label: 'licence-free (ISM)' }],
  learn: ['Explain why frequencies must be regulated', 'Name the ITU-R, its three regions and the WRC', 'Name national and regional regulators (FCC, CEPT/ETSI, ECA)', 'Contrast licensed and licence-free (ISM) spectrum'],
  terms: [['ITU-R', 'Radiocommunication sector of the International Telecommunication Union (UN agency, Geneva).'], ['WRC', 'World Radiocommunication Conference: revises the international Radio Regulations every 3–4 years.'], ['ISM band', 'Industrial, scientific and medical bands, usable without a licence under power limits (e.g. 2.400–2.4835 GHz).'], ['EIRP', 'Equivalent isotropically radiated power: the regulated transmit power including antenna gain.']],
  steps: [
    { title: 'Why regulate?', tag: 'problem', vals: ['—', 'world', '—'],
      body: <><p>Spectrum is <strong>finite</strong>. Two transmitters on the same frequency in the same place <strong>interfere</strong>. Radio waves cross borders, and every country has its own interests and installed systems.</p><p>So frequencies are <Hl>allocated</Hl> to services and <Hl>assigned</Hl> to operators by agreed rules.</p></>, changed: ['Interference needs rules'] },
    { title: 'ITU-R and three regions', tag: 'technique', vals: ['ITU-R', 'world', 'Radio Regulations'],
      body: <><p>The <strong>International Telecommunication Union</strong> (a UN agency in Geneva) coordinates telecommunications worldwide. Its <strong>radiocommunication sector, ITU-R</strong> (formerly CCIR), plans frequencies.</p><p>It splits the world into <strong>three regions</strong>: Region 1 Europe, Africa, Middle East, former USSR; Region 2 the Americas and Greenland; Region 3 Asia-Pacific, Australia, New Zealand. Ethiopia is in Region 1.</p></>, changed: ['Three ITU regions'] },
    { title: 'World Radiocommunication Conference', tag: 'technique', vals: ['WRC', 'world', 'allocations'],
      body: <><p>The ITU-R holds the <strong>World Radio(communication) Conference</strong> every few years to decide allocations for all three regions. Harmonisation is hard because countries have installed bases, but essential for <strong>satellites</strong>, which ignore borders, and for roaming phones.</p></>, changed: ['Global agreements'] },
    { title: 'Regional and national regulators', tag: 'technique', vals: ['FCC, CEPT, ECA', 'country', 'licences'],
      body: <><p>Within the regions, national agencies apply the rules: <strong>FCC</strong> in the US; <strong>CEPT</strong> plans for Europe while <strong>ETSI</strong> writes European standards; <strong>Ethiopian Communications Authority (ECA)</strong> in Ethiopia.</p><p>They issue licences, set power limits and enforce them.</p></>, changed: ['Rules applied per country'] },
    { title: 'Licensed spectrum', tag: 'technique', vals: ['regulator', 'operator', 'GSM, LTE, 5G'],
      body: <><p>An operator gets <strong>exclusive</strong> use of a band in an area, usually for a fee: cellular (GSM 900/1800, UMTS, LTE, 5G), broadcasting, fixed links.</p><p>Protected from interference, so quality can be planned. Assigned by <strong>beauty contest</strong> (comparing applicants), <strong>auction</strong> (highest bidder) or first come, first served.</p></>, changed: ['Exclusive, paid, protected'] },
    { title: 'Licence-free (ISM) spectrum', tag: 'solution', vals: ['regulator', 'anyone', 'Wi-Fi, Bluetooth, ZigBee'],
      body: <><p>Anyone may transmit if they respect <strong>power limits</strong> and etiquette. <strong>ISM bands</strong>: 902–928 MHz (Region 2), <Hl>2.400–2.4835 GHz worldwide</Hl>, 5.725–5.875 GHz; plus the 5 GHz U-NII and 6 GHz Wi-Fi bands.</p><p>Free and fast to deploy, but <strong>shared</strong> with microwave ovens and every neighbour’s Wi-Fi, so no quality guarantee.</p></>, changed: ['Free but crowded'] },
  ],
  scene: ({ step, t, st }) => {
    if (step <= 2) {
      const regs: [string, string, number, number, Tone][] = [['Region 2', 'Americas, Greenland', -190, 20, 'blue'], ['Region 1', 'Europe, Africa, Middle East', 0, 50, 'green'], ['Region 3', 'Asia-Pacific, Australia', 190, 20, 'purple']]
      return (
        <g>
          {step === 0 ? (
            <g>
              <Tower x={-90} y={60} t={t} /><Tower x={90} y={60} t={t + 0.3} />
              <Rings x={-90} y={60} t={t} maxR={130} /><Rings x={90} y={60} t={t + 0.3} maxR={130} color="#d9577a" />
              <Ico name="bolt" x={0} y={10} size={36} stroke="#c0392b" />
              <Pill x={0} y={-50} text="same frequency + same place = interference" size={10.5} tone="bad" />
            </g>
          ) : (
            <g>
              {regs.map(([n, d, x, y, tone]) => (
                <g key={n} opacity={appear(step, 1, st) || 1}>
                  <Tile x={x} y={y} a={78} tone={tone} opacity={0.6} />
                  <Txt x={x} y={y + 4} size={12} w={800}>{n}</Txt>
                  <Txt x={x} y={y + 58} size={9.5} w={700}>{d}</Txt>
                </g>
              ))}
              <Block x={0} y={-90} a={34} h={18} tone="yellow" icon="globe" pulse={pulse(t)} />
              <Pill x={0} y={-130} text={step === 1 ? 'ITU-R · Geneva' : 'World Radiocommunication Conference'} size={10.5} tone="warn" />
              {step === 1 && <Pill x={0} y={135} text="Ethiopia → Region 1" size={10} tone="good" />}
            </g>
          )}
        </g>
      )
    }
    if (step === 3) return (
      <g>
        <Block x={0} y={-90} a={30} h={16} tone="yellow" icon="globe" />
        <Txt x={0} y={-48} size={10} w={800}>ITU-R</Txt>
        {[['FCC', 'USA', -200], ['CEPT / ETSI', 'Europe', -70], ['ECA', 'Ethiopia', 70], ['Ofcom', 'UK', 200]].map(([n, c, x]) => (
          <g key={n as string}><Link pts={[[0, -60], [x as number, 20]]} arrow="end" /><Node x={x as number} y={40} icon="scale" tone={n === 'ECA' ? 'green' : 'slab'} label={n as string} sub={c as string} a={26} h={14} on={n === 'ECA'} t={t} /></g>
        ))}
      </g>
    )
    const bands = [
      { label: 'GSM 900', w: 70, color: '#f9c697', sub: 'licensed' }, { label: 'ISM 902–928', w: 60, color: '#c3e1b2', sub: 'R2' }, { label: 'GSM 1800', w: 70, color: '#f9c697' }, { label: 'UMTS 2.1G', w: 70, color: '#f9c697' },
      { label: 'ISM 2.4G', w: 70, color: '#c3e1b2', sub: 'Wi-Fi, BT' }, { label: 'LTE / 5G', w: 70, color: '#f9c697' }, { label: '5 GHz U-NII', w: 80, color: '#c3e1b2', sub: 'Wi-Fi' },
    ]
    const act = step === 4 ? [0, 2, 3, 5] : [1, 4, 6]
    return (
      <g>
        <Fields x={-255} y={-10} fields={bands} active={act} t={t} title="frequency →" />
        {step === 4 && <><Pill x={-120} y={-70} text="exclusive · paid · protected" size={10.5} tone="warn" /><Pill x={110} y={90} text="beauty contest · auction · first-come" size={10} tone="info" /></>}
        {step === 5 && <><Pill x={60} y={-70} text="free · power limits · shared" size={10.5} tone="good" /><Ico name="wifi" x={-60} y={100} size={28} /><Ico name="headset" x={0} y={100} size={28} /><Ico name="bolt" x={60} y={100} size={28} /><Txt x={0} y={135} size={9.5} w={700}>Wi-Fi · Bluetooth · microwave oven</Txt></>}
      </g>
    )
  },
  Notes: N.regulationNotes,
  Extras: () => {
    const items: [string, boolean][] = [['A GSM operator’s 900 MHz carriers', true], ['Your home Wi-Fi router at 2.4 GHz', false], ['A Bluetooth headset', false], ['An FM broadcast station', true], ['A ZigBee smart-meter network at 2.4 GHz', false], ['A 5G operator at 3.5 GHz', true], ['A microwave oven', false], ['A licensed point-to-point microwave link', true]]
    const [i, setI] = useState(0)
    const [pick, setPick] = useState<boolean | null>(null)
    const it = items[i % items.length]
    return (
      <>
        <Section kind="worked" n="2" title="Examples of allocations (Schiller, Table 2.1, simplified)">
          <Table head={['System', 'Europe (Region 1)', 'Licence?']} rows={[
            ['GSM 900', '890–915 MHz up, 935–960 MHz down', 'Licensed'],
            ['GSM 1800 (DCS 1800)', '1710–1785 MHz up, 1805–1880 MHz down', 'Licensed'],
            ['UMTS (FDD)', '1920–1980 MHz up, 2110–2170 MHz down', 'Licensed'],
            ['DECT cordless phones', '1880–1900 MHz', 'Licence-exempt (dedicated band)'],
            ['IEEE 802.11b/g/n, Bluetooth, ZigBee', '2400–2483.5 MHz (ISM)', 'Licence-free'],
            ['HiperLAN2, IEEE 802.11a', '5150–5350 MHz and 5470–5725 MHz', 'Licence-free'],
            ['RF control, short-range devices', '27, 128, 418, 433, 868 MHz', 'Licence-free'],
          ]} />
          <Tiles>
            <Card tone="o" title="Licensed"><ul><li>Exclusive use in an area</li><li>Paid; assigned by auction or beauty contest</li><li>Protected, plannable quality</li><li>Cellular, broadcast, fixed links</li></ul></Card>
            <Card tone="g" title="Licence-free"><ul><li>Anyone, within power limits (e.g. 100 mW EIRP at 2.4 GHz in Europe)</li><li>Free and fast to deploy</li><li>Shared: no protection from interference</li><li>Wi-Fi, Bluetooth, ZigBee, cordless gadgets</li></ul></Card>
          </Tiles>
          <Callout kind="trap">ITU <em>regions</em> are not continents exactly. Africa and Europe share Region 1; the Americas are Region 2; Asia-Pacific is Region 3.</Callout>
        </Section>
        <Section kind="play" n="3" title="Licensed or licence-free?">
          <Play title={`System ${(i % items.length) + 1} of ${items.length}`}>
            <p><strong>{it[0]}</strong></p>
            <div className="row" style={{ marginTop: 8 }}>{[true, false].map((v) => <button key={String(v)} className={'btn-pop' + (pick === v ? '' : ' btn-pop--alt')} disabled={pick !== null} onClick={() => setPick(v)}>{v ? 'Licensed' : 'Licence-free'}</button>)}</div>
            {pick !== null && <div className={'fb ' + (pick === it[1] ? 'ok' : 'no')}><strong>{pick === it[1] ? 'Correct.' : 'Not quite.'}</strong> {it[1] ? 'An operator holds exclusive rights to this band.' : 'It uses a licence-free band (ISM) within power limits.'}</div>}
            {pick !== null && <button className="btn-pop" style={{ marginTop: 8 }} onClick={() => { setPick(null); setI((x) => x + 1) }}>Next →</button>}
          </Play>
        </Section>
        <Section kind="check" n="4" title="Check yourself">
          <MCQ id="reg-1" q="Which body coordinates frequency planning worldwide?" opts={['IEEE', 'ITU-R', 'ETSI', 'Bluetooth SIG']} answer={1} why="The ITU-R (radiocommunication sector of the ITU) handles worldwide frequency planning. IEEE and ETSI write technical standards." />
          <MCQ id="reg-2" q="Which ITU region contains Ethiopia?" opts={['Region 1', 'Region 2', 'Region 3', 'It is unregulated']} answer={0} why="Region 1: Europe, Africa, the Middle East and the former Soviet Union." />
          <MCQ id="reg-3" q="Why do WLANs use the 2.4 GHz ISM band?" opts={['It has the longest range', 'It is licence-free and available worldwide', 'It has no interference', 'Only it supports OFDM']} answer={1} why="WLAN design goals include licence-free, global operation. The price: the band is shared with Bluetooth, ZigBee and microwave ovens." />
        </Section>
        <Takeaways items={['Spectrum is scarce and shared, so it is regulated to avoid interference.', 'ITU-R plans worldwide; three regions (Region 1 = Europe, Africa, Middle East); the WRC revises allocations.', 'National/regional regulators: FCC (US), CEPT/ETSI (Europe), ECA (Ethiopia).', 'Licensed = exclusive, paid, protected (cellular). Licence-free ISM = shared within power limits (Wi-Fi, Bluetooth, ZigBee at 2.4 GHz).']} />
      </>
    )
  },
}

/* =========================================================================
   3.4 Ranges, multipath, delay spread, fading
   ========================================================================= */
const rangesFading: LessonDef = {
  id: 'ranges-fading', module: 'Antennas & propagation', title: 'Ranges, delay spread, fading and Doppler', minutes: 15, level: 'Exam',
  lede: 'A transmitter has three ranges, not one. Multipath smears every symbol in time and makes the signal fade. Here are the numbers that tell you when this breaks a link.',
  chips: [{ label: 'Effect', icon: 'wave' }, { label: 'Number', icon: 'bars' }, { label: 'Countermeasure', icon: 'check' }],
  legend: [{ color: '#2f8a43', label: 'transmission' }, { color: '#e3ae3c', label: 'detection' }, { color: '#d9577a', label: 'interference' }],
  learn: ['Distinguish transmission, detection and interference range', 'Use the path-loss exponent n (P ∝ 1/dⁿ)', 'Explain delay spread and ISI, and when an equaliser is needed', 'Tell short-term from long-term fading; compute a Doppler shift'],
  formulas: [{ label: 'Path loss with exponent n', tex: 'P_r \\propto \\frac{1}{d^{\\,n}},\\quad \\Delta P = 10\\,n\\log_{10}\\frac{d_1}{d_2}\\ \\text{dB}' }, { label: 'Doppler shift', tex: 'f_D = \\frac{v}{\\lambda}\\cos\\theta' }, { label: 'ISI check', tex: '\\tau_{\\text{spread}} \\ll T_s \\Rightarrow \\text{little ISI}' }],
  terms: [['Delay spread', 'Difference in arrival time between the first and last significant multipath copy.'], ['ISI', 'Inter-symbol interference: a delayed copy of one symbol overlaps the next.'], ['Equaliser', 'Receiver filter that undoes the channel’s smearing, trained with known bits.'], ['Diversity', 'Using two or more independent copies (antennas, frequencies, times) so one is likely strong.']],
  steps: [
    { title: 'Three ranges', tag: 'idea', vals: ['Ranges', 'T < D < I', '—'],
      body: <><p><strong>Transmission range</strong>: error rate low enough to communicate. <strong>Detection range</strong>: the signal is distinguishable from noise but too error-prone to communicate. <strong>Interference range</strong>: the signal cannot be detected but still adds to the noise and disturbs others.</p><p>In reality these are odd-shaped and change with time and frequency.</p></>, changed: ['Three circles'] },
    { title: 'Real path loss: n > 2', tag: 'formula', vals: ['Path loss', 'P ∝ 1/dⁿ', 'n = 2 free space, 3–5 city'],
      body: <><p>Free space gives P ∝ 1/d² (n = 2). With the ground, buildings and absorption, power falls faster: <strong>n ≈ 3–5</strong> in cities and indoors.</p><p>Doubling the distance costs <Hl>3n dB</Hl>: 6 dB in free space, 12 dB with n = 4.</p></>, changed: ['Faster decay than 1/d²'] },
    { title: 'Multipath and delay spread', tag: 'problem', vals: ['Multipath', '3 µs city, up to 12 µs', '—'],
      body: <><p>Copies of one pulse arrive by different paths at different times. The spread between first and last is the <strong>delay spread</strong>: about <strong>3 µs in cities</strong>, up to 12 µs observed. GSM tolerates up to 16 µs (almost 5 km of path difference).</p></>, changed: ['One pulse → several weaker pulses'] },
    { title: 'Inter-symbol interference', tag: 'problem', vals: ['ISI', 'τ vs T_s', 'equaliser, OFDM'],
      body: <><p>If the delay spread is a noticeable fraction of the symbol time, a late copy of symbol <em>k</em> lands on symbol <em>k+1</em>: <strong>ISI</strong>. Higher rates mean shorter symbols, so ISI gets worse as speed rises.</p><p>Fixes: an <strong>equaliser</strong> trained with known bits, <strong>guard times</strong>, or <strong>OFDM</strong> (many slow carriers).</p></>, changed: ['Symbols smear together'] },
    { title: 'Short-term vs long-term fading', tag: 'technique', vals: ['Fading', 'fast vs slow', 'diversity vs power control'],
      body: <><p><strong>Short-term (fast) fading</strong>: multipath copies add in and out of phase as you move a fraction of a wavelength, giving deep dips. <strong>Long-term (slow) fading</strong>: the average power changes with distance and large obstacles (shadowing).</p><p>Senders compensate long-term fading by <strong>power control</strong>; short-term fading needs diversity, interleaving and FEC.</p></>, changed: ['Two time scales'] },
    { title: 'Doppler shift', tag: 'formula', vals: ['Doppler', 'f_D = v/λ', '100 Hz at 120 km/h, 900 MHz'],
      body: <><p>A moving sender or receiver shifts the frequency by <strong>f<sub>D</sub> = (v/λ) cos θ</strong>. At 120 km/h (33.3 m/s) and 900 MHz (λ = 0.333 m): f<sub>D</sub> = 100 Hz. Fast movement also makes the fading change faster than the equaliser can follow.</p></>, changed: ['Moving changes the frequency'] },
  ],
  scene: ({ step, t }) => {
    if (step === 0) return (
      <g>
        <Range x={0} y={40} r={250} color="#d9577a" fill={0.04} />
        <Range x={0} y={40} r={170} color="#e3ae3c" fill={0.05} />
        <Range x={0} y={40} r={95} color="#2f8a43" fill={0.07} />
        <Tower x={0} y={40} t={t} scale={0.9} />
        <Phone x={70} y={60} glow scale={0.8} /><Pill x={70} y={92} text="communicate" size={9} tone="good" />
        <Phone x={-140} y={60} scale={0.8} /><Pill x={-140} y={92} text="detect only" size={9} tone="warn" />
        <Phone x={205} y={30} scale={0.8} tone="#f2b8c5" /><Pill x={205} y={62} text="interference" size={9} tone="bad" />
      </g>
    )
    if (step === 1) {
      const pts = (n: number) => (u: number) => 1.8 / Math.pow(1 + u * 9, n / 2) - 0.9
      return (
        <g>
          <path d="M-240,110 L250,110 M-240,110 L-240,-120" stroke="#211e1b" strokeWidth="1.6" />
          <Waveform x={-240} y={10} w={480} h={200} fn={pts(2)} color="#2f86ce" sw={2.6} />
          <Waveform x={-240} y={10} w={480} h={200} fn={pts(4)} color="#d0683a" sw={2.6} />
          <Pill x={90} y={20} text="n = 2 (free space)" size={10} tone="info" />
          <Pill x={-40} y={80} text="n = 4 (city)" size={10} tone="warn" />
          <Txt x={250} y={128} size={10} w={800} anchor="end">distance →</Txt>
          <Txt x={-232} y={-128} size={10} w={800} anchor="start">received power</Txt>
        </g>
      )
    }
    if (step === 2 || step === 3) {
      const cyc = (t * 0.6) % 1
      return (
        <g>
          <Tower x={-220} y={20} t={t} scale={0.7} />
          <Building x={-30} y={-110} a={30} h={40} />
          <Ico name="tree" x={-40} y={52} size={26} />
          <Phone x={200} y={30} scale={0.9} glow />
          <Link pts={[[-205, -20], [185, -10]]} kind="flow" arrow="end" color="o" />
          <Link pts={[[-205, -20], [-30, -80], [185, -10]]} kind="flow" arrow="end" />
          <Link pts={[[-205, -20], [-40, 66], [185, -10]]} kind="flow" arrow="end" />
          <g transform="translate(0 130)">
            <path d="M-150,0 L170,0" stroke="#211e1b" strokeWidth="1.4" />
            {[[0, 1, '#d0683a'], [0.35, 0.6, '#2f86ce'], [0.62, 0.4, '#2f86ce']].map(([dt, a, c], i) => {
              const x = -120 + (dt as number) * 150 + (step === 3 ? 0 : 0)
              const on = cyc > (dt as number) * 0.6
              return on ? <rect key={i} x={x} y={-(a as number) * 30} width={10} height={(a as number) * 30} fill={c as string} stroke="#211e1b" strokeWidth="1" /> : null
            })}
            {step === 3 && <g><rect x={-120} y={-34} width={110} height={34} fill="none" stroke="#2f8a43" strokeWidth="1.6" strokeDasharray="4 3" /><rect x={-10} y={-34} width={110} height={34} fill="#d9577a" fillOpacity=".12" stroke="#d9577a" strokeWidth="1.6" strokeDasharray="4 3" /><Txt x={-65} y={-40} size={9} w={800}>symbol k</Txt><Txt x={45} y={-40} size={9} w={800}>symbol k+1 (hit by echo)</Txt></g>}
            <Txt x={180} y={4} size={9.5} w={800} anchor="start">t</Txt>
            {step === 2 && <Pill x={190} y={-40} text="delay spread ≈ 3 µs (city)" size={10} tone="warn" />}
          </g>
        </g>
      )
    }
    if (step === 4) {
      const slow = (u: number) => 0.45 * Math.sin(u * 3.1 + t * 0.2) - 0.1
      const fast = (u: number) => slow(u) + 0.38 * Math.sin(u * 47 + t * 3) * Math.sin(u * 13 + 1.3)
      return (
        <g>
          <path d="M-240,120 L250,120 M-240,120 L-240,-120" stroke="#211e1b" strokeWidth="1.6" />
          <Waveform x={-240} y={0} w={480} h={200} fn={fast} color="#2f86ce" sw={1.6} samples={400} />
          <Waveform x={-240} y={0} w={480} h={200} fn={slow} color="#d0683a" sw={3} />
          <Pill x={150} y={-110} text="long-term (slow): power control" size={10} tone="warn" />
          <Pill x={-100} y={-110} text="short-term (fast): diversity, FEC" size={10} tone="info" />
          <Txt x={250} y={138} size={10} w={800} anchor="end">time / position →</Txt>
        </g>
      )
    }
    const x = -200 + ((t * 60) % 400)
    return (
      <g>
        <Tower x={0} y={20} t={t} scale={0.9} />
        <g transform={`translate(${x} 80)`}><Ico name="car" x={0} y={0} size={34} /></g>
        <Pill x={x} y={120} text={x < 0 ? 'approaching: f + f_D' : 'leaving: f − f_D'} size={10} tone={x < 0 ? 'good' : 'bad'} />
        <Pill x={0} y={-110} text="f_D = v/λ · cos θ  →  33.3 / 0.333 = 100 Hz" size={10.5} tone="warn" />
      </g>
    )
  },
  Notes: N.rangesNotes,
  Extras: () => {
    const [n, setN] = useState(4)
    const [ratio, setRatio] = useState(2)
    const loss = 10 * n * Math.log10(ratio)
    return (
      <>
        <Section kind="play" n="2" title="Path-loss exponent explorer">
          <Play title="How much weaker when the distance grows?">
            <div className="row">
              <Slider label="Exponent n" value={n} min={2} max={5} step={0.5} onChange={setN} show={(v) => v.toFixed(1)} />
              <Slider label="Distance ratio d₂ / d₁" value={ratio} min={1} max={10} step={0.5} onChange={setRatio} show={(v) => v + '×'} />
            </div>
            <Readouts items={[['Power ratio P₂/P₁', <>1 / {fmt(Math.pow(ratio, n), 1)}</>], ['Loss', <>{fmt(loss, 1)} dB</>], ['Free-space (n = 2) loss', <>{fmt(20 * Math.log10(ratio), 1)} dB</>]]} />
          </Play>
          <Callout kind="idea">Doubling the distance costs 3n dB: 6 dB when n = 2, 12 dB when n = 4. That is why the same transmitter covers far less in a city than over open land.</Callout>
        </Section>
        <Section kind="check" n="3" title="Exercises">
          <Num id="rf-1" q="A car drives at 72 km/h towards a 1.8 GHz base station (θ = 0). What is the Doppler shift in Hz?" answer={120} abs={1} unit="Hz" hint="v = 72/3.6 = 20 m/s; λ = 300/1800 m." solution={<><T m="\lambda = 0.1667\,\text{m};\ f_D = v/\lambda = 20/0.1667 = 120\,\text{Hz}" /></>} />
          <Num id="rf-2" q="With path-loss exponent n = 3, by how many dB does the received power drop when the distance is multiplied by 10?" answer={30} abs={0.1} unit="dB" solution={<><T m="10\,n\log_{10}10 = 10\times3\times1 = 30\,\text{dB}" /></>} />
          <Num id="rf-3" q="Delay spread is 3 µs. To keep ISI small we want the symbol time at least 10 times the delay spread. What is the maximum symbol rate in ksym/s?" answer={33.3} abs={0.5} unit="ksym/s" hint="T_s ≥ 30 µs." solution={<><T m="T_s \ge 10\times3\,\mu s = 30\,\mu s \Rightarrow R_s \le 1/30\,\mu s \approx 33.3\,\text{ksym/s}" /> GSM runs at 270.8 ksym/s (3.69 µs symbols), so it must use an equaliser.</>} />
          <MCQ id="rf-4" q="A receiver can tell a signal is present but cannot decode it reliably. It is inside the sender’s…" opts={['Transmission range', 'Detection range (but outside transmission range)', 'Interference range only', 'Shadow']} answer={1} why="Detection: distinguishable from noise but too many errors to communicate." />
          <MCQ id="rf-5" q="Which countermeasure is typical for long-term (slow) fading?" opts={['Equaliser', 'Transmit power control', 'Interleaving', 'Shorter symbols']} answer={1} why="Long-term fading changes the average level; senders raise or lower power to keep the received signal in range." />
        </Section>
        <Section kind="formula" n="4" title="Effects and countermeasures">
          <Table head={['Effect', 'Cause', 'Countermeasure']} rows={[
            ['Path loss (n = 2…5)', 'Distance, absorption, ground', 'Higher power, antenna gain, smaller cells'],
            ['Shadowing / long-term fading', 'Large obstacles, changing distance', 'Power control, handover'],
            ['Short-term fading', 'Multipath phases adding and cancelling', 'Diversity, FEC, interleaving, spread spectrum'],
            ['Delay spread → ISI', 'Paths of different lengths', 'Equaliser, guard times, OFDM, RAKE receiver'],
            ['Doppler shift', 'Relative motion', 'Frequency tracking, robust modulation'],
          ]} />
        </Section>
        <Takeaways items={['Transmission range < detection range < interference range.', 'Real path loss P ∝ 1/dⁿ with n ≈ 2 (free space) to 5; doubling distance costs 3n dB.', 'Delay spread ≈ 3 µs in cities (up to 12 µs); ISI when it is comparable to the symbol time → equaliser/OFDM.', 'Short-term fading (multipath) vs long-term fading (distance, shadowing → power control). Doppler f_D = v/λ cos θ.']} />
      </>
    )
  },
}

/* =========================================================================
   3.5 Multiplexing
   ========================================================================= */
const muxCols = ['#e8834d', '#2f86ce', '#4fae5a', '#e3ae3c', '#7c63d0', '#d9577a']
function MuxGrid({ mode }: { mode: 'fdm' | 'tdm' | 'both' | 'cdm' }) {
  const R = 6, Cc = 8, w = 52, h = 30
  return (
    <svg viewBox={`-60 -20 ${Cc * w + 80} ${R * h + 50}`} style={{ width: '100%', maxWidth: 520 }} role="img" aria-label={`${mode} channel allocation grid`}>
      {Array.from({ length: R }).map((_, r) => Array.from({ length: Cc }).map((__, c) => {
        const ch = mode === 'fdm' ? r : mode === 'tdm' ? c % R : (r + 2 * c) % R
        return (
          <g key={r + '-' + c}>
            {mode === 'cdm'
              ? muxCols.map((col, k) => <rect key={k} x={c * w + 2} y={r * h + 2 + (k * (h - 4)) / 6} width={w - 4} height={(h - 4) / 6} fill={col} opacity=".85" />)
              : <rect x={c * w + 2} y={r * h + 2} width={w - 4} height={h - 4} rx={4} fill={muxCols[ch]} stroke="#211e1b" strokeWidth="1.2" />}
            {mode !== 'cdm' && <text x={c * w + w / 2} y={r * h + h / 2 + 4} textAnchor="middle" fontSize="10" fontWeight={800}>k{ch + 1}</text>}
          </g>
        )
      }))}
      <text x={-8} y={R * h / 2} textAnchor="end" fontSize="11" fontWeight={800}>f</text>
      <text x={Cc * w / 2} y={R * h + 22} textAnchor="middle" fontSize="11" fontWeight={800}>t →</text>
    </svg>
  )
}
const multiplexing: LessonDef = {
  id: 'multiplexing', module: 'Multiplexing & spread spectrum', title: 'Multiplexing in space, frequency, time and code', minutes: 14, level: 'Exam',
  lede: 'Many channels must share one medium without disturbing each other. You can separate them in four dimensions: space, frequency, time and code, always with a guard space between them.',
  chips: [{ label: 'Dimension', icon: 'grid' }, { label: 'Guard space', icon: 'scale' }, { label: 'Example', icon: 'radio' }],
  legend: [{ color: '#e8834d', label: 'channel k1' }, { color: '#2f86ce', label: 'channel k2' }, { color: '#4fae5a', label: 'channel k3' }],
  learn: ['Define multiplexing and guard spaces', 'Explain SDM, FDM, TDM, combined FDM/TDM and CDM', 'List the pros and cons of each', 'Tell multiplexing from multiple access'],
  terms: [['Guard space', 'Separation between channels to prevent interference: distance (SDM), guard band (FDM), guard time (TDM), code orthogonality (CDM).'], ['Channel', 'One communication flow, numbered k₁, k₂, … in Schiller’s figures.'], ['Orthogonal codes', 'Codes whose inner product is zero, so one user’s signal looks like nothing to another’s receiver.']],
  steps: [
    { title: 'Four dimensions', tag: 'idea', vals: ['s, f, t, c', '—', '—'],
      body: <><p><strong>Multiplexing</strong> lets several channels share one medium with minimum interference. Schiller’s four dimensions: <Hl>space (s), time (t), frequency (f), code (c)</Hl>.</p><p>Between channels there is always a <strong>guard space</strong>.</p></>, changed: ['Four ways to separate'] },
    { title: 'Space division (SDM)', tag: 'technique', vals: ['Space', 'distance', 'FM radio in different cities'],
      body: <><p>Each channel uses its own <strong>space</strong>. Two FM stations on the same frequency are fine if they are far apart; cellular networks reuse frequencies in distant cells.</p><p>Guard space = <strong>distance</strong>. Fails if two senders share the same space.</p></>, changed: ['Separate places'] },
    { title: 'Frequency division (FDM)', tag: 'technique', vals: ['Frequency', 'guard bands', 'radio, TV, GSM carriers'],
      body: <><p>Each channel gets its own <strong>frequency band</strong> all the time. <strong>+</strong> no dynamic coordination, works for analog. <strong>−</strong> wastes bandwidth if traffic is uneven, inflexible, needs guard bands.</p></>, changed: ['Rows of the grid'] },
    { title: 'Time division (TDM)', tag: 'technique', vals: ['Time', 'guard times', 'GSM slots'],
      body: <><p>Each channel gets the <strong>whole bandwidth for a time slot</strong>. <strong>+</strong> one carrier at a time, throughput can vary per user. <strong>−</strong> needs <strong>precise synchronisation</strong> and guard times.</p></>, changed: ['Columns of the grid'] },
    { title: 'FDM and TDM combined', tag: 'technique', vals: ['f + t', 'both', 'GSM with hopping'],
      body: <><p>A channel uses a certain frequency for a certain time, then moves (as in GSM with frequency hopping). <strong>+</strong> protection against tapping and frequency-selective interference, higher data rates than CDM at the time. <strong>−</strong> precise coordination needed.</p></>, changed: ['Channels hop around the grid'] },
    { title: 'Code division (CDM)', tag: 'technique', vals: ['Code', 'orthogonality', 'UMTS, IS-95'],
      body: <><p>All channels use the <strong>same frequency at the same time</strong>, each with its own <strong>code</strong>. <strong>+</strong> bandwidth efficient, no time coordination, good protection against interference and tapping. <strong>−</strong> complex receivers, precise <strong>power control</strong>.</p></>, changed: ['Everyone everywhere, separated by code'] },
    { title: 'Multiplexing vs multiple access', tag: 'solution', vals: ['all', '—', '—'],
      body: <><p><strong>Multiplexing</strong>: one entity (a transmitter, a base station) combines several channels on one medium. <strong>Multiple access</strong> (SDMA, FDMA, TDMA, CDMA): many <em>independent</em> users share it, which needs a MAC protocol (section 3.7).</p></>, changed: ['Same dimensions, different owner'] },
  ],
  scene: ({ step, t }) => {
    if (step === 1) return (
      <g>
        {[[-170, -20, 0], [0, 50, 1], [170, -20, 2]].map(([x, y, k]) => (
          <g key={k}><Range x={x} y={y + 30} r={110} color={muxCols[k]} fill={0.12} /><Tower x={x} y={y + 30} t={t + k} scale={0.7} /><Pill x={x} y={y - 60} text={`k${k + 1}`} size={11} /></g>
        ))}
        <Pill x={0} y={-130} text="guard space = distance" size={11} tone="warn" />
      </g>
    )
    const mode = step === 2 ? 'fdm' : step === 3 ? 'tdm' : step === 4 ? 'both' : step === 5 ? 'cdm' : null
    const R = 6, Cc = 8, w = 52, h = 34
    return (
      <g>
        <g transform="translate(-208 -110)">
          {Array.from({ length: R }).map((_, r) => Array.from({ length: Cc }).map((__, c) => {
            const ch = mode === 'fdm' ? r : mode === 'tdm' ? c % R : mode === 'both' ? (r + 2 * c) % R : -1
            const shown = mode === null ? (r + c) % 3 === 0 : true
            return (
              <g key={r + '-' + c}>
                {mode === 'cdm'
                  ? muxCols.map((col, k) => <rect key={k} x={c * w + 2} y={r * h + 2 + (k * (h - 4)) / 6} width={w - 4} height={(h - 4) / 6} fill={col} opacity={0.5 + 0.4 * Math.sin(t * 2 + k + c)} />)
                  : <rect x={c * w + 2} y={r * h + 2} width={w - 4} height={h - 4} rx={4} fill={ch >= 0 ? muxCols[ch] : shown ? '#ece2d5' : '#f7f0e7'} stroke="#211e1b" strokeWidth="1.2" opacity={ch >= 0 ? 0.92 : 1} />}
                {ch >= 0 && <text x={c * w + w / 2} y={r * h + h / 2 + 4} textAnchor="middle" fontSize="10" fontWeight={800}>k{ch + 1}</text>}
              </g>
            )
          }))}
          <text x={-12} y={R * h / 2} textAnchor="end" fontSize="12" fontWeight={800}>f</text>
          <text x={Cc * w / 2} y={R * h + 20} textAnchor="middle" fontSize="12" fontWeight={800}>t →</text>
        </g>
        <Pill x={0} y={-140} text={step === 0 ? 'channels share space · frequency · time · code' : step === 2 ? 'guard band between rows' : step === 3 ? 'guard time between columns · sync!' : step === 4 ? 'hop: frequency AND time' : step === 5 ? 'all codes in every cell · guard = orthogonality' : 'multiplexing (one owner) vs multiple access (many users)'} size={10.5} tone="warn" />
        {step === 6 && <><Node x={-240} y={120} icon="tower" tone="blue" label="one owner" a={18} /><Node x={240} y={120} icon="user" tone="green" label="many users" a={18} /></>}
      </g>
    )
  },
  Notes: N.multiplexingNotes,
  Extras: () => {
    const [mode, setMode] = useState<'fdm' | 'tdm' | 'both' | 'cdm'>('fdm')
    return (
      <>
        <Section kind="play" n="2" title="See the allocation">
          <Play title="Pick a scheme: each colour is one channel">
            <Seg value={mode} onChange={setMode} options={[{ v: 'fdm', label: 'FDM' }, { v: 'tdm', label: 'TDM' }, { v: 'both', label: 'FDM + TDM' }, { v: 'cdm', label: 'CDM' }]} />
            <div style={{ marginTop: 10 }}><MuxGrid mode={mode} /></div>
            <div className="fb">{{ fdm: 'Each channel owns a frequency row for all time. Empty rows are wasted when a user is idle.', tdm: 'Each channel owns the whole band for one column (slot). Everyone must share a clock.', both: 'Each channel hops to a new frequency every slot, as in GSM with frequency hopping.', cdm: 'Every channel is present in every cell; receivers separate them by code.' }[mode]}</div>
          </Play>
        </Section>
        <Section kind="formula" n="3" title="Pros and cons">
          <Table head={['Scheme', 'Guard space', 'Advantages', 'Disadvantages']} rows={[
            ['SDM', 'Distance', 'Simple; frequency reuse', 'Fails if senders share the space'],
            ['FDM', 'Guard bands', 'No dynamic coordination; works for analog', 'Wastes bandwidth with uneven traffic; inflexible'],
            ['TDM', 'Guard times', 'One carrier at a time; flexible per-user throughput', 'Needs precise synchronisation'],
            ['FDM + TDM', 'Both', 'Protection against tapping and frequency-selective interference', 'Precise coordination required'],
            ['CDM', 'Code orthogonality', 'Bandwidth efficient; no coordination or sync between senders; protects against interference and tapping', 'Complex receivers; precise power control'],
          ]} />
        </Section>
        <Section kind="check" n="4" title="Check yourself">
          <MCQ id="mux-1" q="Which scheme needs precise synchronisation between all senders because each uses the whole band for a short slot?" opts={['SDM', 'FDM', 'TDM', 'CDM']} answer={2} why="TDM: if clocks drift, slots overlap. Guard times absorb small errors." />
          <MCQ id="mux-2" q="In CDM, what plays the role of the guard space?" opts={['Distance', 'Guard bands', 'Guard times', 'The orthogonality of the codes']} answer={3} why="Codes with zero cross-correlation keep channels apart even on the same frequency at the same time." />
          <MCQ id="mux-3" q="FM stations in two distant cities share 98.1 MHz. Which multiplexing separates them?" opts={['SDM', 'TDM', 'CDM', 'None']} answer={0} why="Space division: the guard space is the distance between the cities." />
        </Section>
        <Takeaways items={['Four dimensions: space, frequency, time, code; always with a guard space.', 'FDM: own band, no coordination, wastes bandwidth. TDM: whole band per slot, needs sync. CDM: same band and time, separated by code, needs power control.', 'Multiplexing = one owner combines channels; multiple access = many users share (MAC).']} />
      </>
    )
  },
}

/* =========================================================================
   Spread spectrum: DSSS & FHSS
   ========================================================================= */
const CHIP = [0, 1, 1, 0, 1, 0, 1]
const spread: LessonDef = {
  id: 'spread-spectrum', module: 'Multiplexing & spread spectrum', title: 'Spread spectrum: DSSS and FHSS', minutes: 15, level: 'Exam',
  lede: 'Spreading a narrow signal over a wide band sounds wasteful, but it makes the signal look like noise to everyone else and makes narrowband interference harmless. Two ways: chips (DSSS) and hops (FHSS).',
  chips: [{ label: 'Method', icon: 'wave' }, { label: 'Parameter', icon: 'bars' }, { label: 'Used in', icon: 'wifi' }],
  legend: [{ color: '#2f86ce', label: 'user signal' }, { color: '#d9577a', label: 'interference' }],
  learn: ['Explain spreading and despreading and why it resists narrowband interference', 'Run DSSS: XOR with a chipping sequence, spreading factor s = t_b / t_c', 'Explain FHSS with slow and fast hopping and dwell time', 'Compare DSSS and FHSS and name systems that use each'],
  formulas: [{ label: 'Spreading factor', tex: 's = \\frac{t_b}{t_c},\\quad B_{\\text{spread}} = s\\cdot B' }, { label: 'Processing gain', tex: 'G_p = 10\\log_{10} s\\ \\text{dB}' }],
  terms: [['Chip', 'One element of the spreading code; much shorter than a bit.'], ['Chipping sequence / PN code', 'Pseudo-noise bit pattern XORed with each data bit, e.g. 0110101 or the 11-chip Barker code.'], ['Dwell time', 'Time an FHSS sender stays on one frequency before hopping.'], ['RAKE receiver', 'DSSS receiver with several correlators, one per strong multipath copy.']],
  steps: [
    { title: 'Spread, then despread', tag: 'idea', vals: ['Idea', 'same energy, wider band', '—'],
      body: <><p>The sender <strong>spreads</strong> a narrowband signal into a broadband one: same energy, lower power density, so it hides under the noise. Interference adds on the way.</p><p>The receiver <strong>despreads</strong>: the user signal becomes narrow and strong again, while narrowband interference is spread out and filtered away.</p></>, changed: ['Narrow → wide → narrow'] },
    { title: 'DSSS: XOR with chips', tag: 'technique', vals: ['DSSS', 's = t_b / t_c', '802.11b, UMTS'],
      body: <><p><strong>Direct sequence</strong>: XOR each user bit with a fast <strong>chipping sequence</strong>. Schiller’s example uses 0110101: bit 0 → 0110101, bit 1 → 1001010.</p><p>Spreading factor <strong>s = t<sub>b</sub>/t<sub>c</sub></strong> (7 here). Civil systems use 10–100; 802.11 uses the <strong>11-chip Barker code</strong>.</p></>, changed: ['Each bit becomes 7 chips'] },
    { title: 'DSSS receiver', tag: 'technique', vals: ['DSSS', 'correlate & decide', 'RAKE for multipath'],
      body: <><p>The receiver demodulates, XORs (correlates) with the same sequence, sums over the bit time and decides 0 or 1. A few wrong chips do not change the decision.</p><p>It must stay <strong>synchronised</strong>. With multipath, a <strong>RAKE receiver</strong> uses one correlator per strong path and adds them.</p></>, changed: ['Majority of chips wins'] },
    { title: 'FHSS: hop the carrier', tag: 'technique', vals: ['FHSS', 'hopping sequence, dwell time', 'Bluetooth, GSM option'],
      body: <><p><strong>Frequency hopping</strong>: split the band into many narrow channels; sender and receiver hop together according to a <strong>pseudo-random hopping sequence</strong>, staying a <strong>dwell time</strong> on each.</p><p>FHSS is FDM + TDM. Bluetooth hops 1,600 times a second over 79 channels.</p></>, changed: ['The carrier jumps'] },
    { title: 'Slow vs fast hopping', tag: 'technique', vals: ['FHSS', 'bits/hop vs hops/bit', '—'],
      body: <><p><strong>Slow hopping</strong>: several bits per hop (e.g. 3 bits/hop). Cheaper, relaxed tolerances, but less immune to narrowband interference. <strong>Fast hopping</strong>: several hops per bit. Interference hits only a fraction of each bit, but needs very fast synthesisers.</p></>, changed: ['Two hopping speeds'] },
    { title: 'DSSS vs FHSS', tag: 'solution', vals: ['both', '—', '—'],
      body: <><p><strong>DSSS</strong>: robust against narrowband interference and multipath, but complex and needs tight sync. <strong>FHSS</strong>: simpler, uses only a small part of the band at any time, but less robust and easier to detect.</p><p>Both make CDMA possible: different codes or hopping sequences separate users.</p></>, changed: ['Trade-offs'] },
  ],
  scene: ({ step, t }) => {
    if (step === 0) {
      const ph = Math.floor((t * 0.5) % 3)
      const narrow = (u: number) => Math.exp(-Math.pow((u - 0.5) * 18, 2)) * 1.6 - 0.8
      const wide = (u: number) => (Math.abs(u - 0.5) < 0.42 ? 0.35 : 0) - 0.8
      return (
        <g>
          {['sender: narrow', 'on the air: spread + interference', 'receiver: despread'].map((n, i) => (
            <g key={n} opacity={ph === i ? 1 : 0.35} transform={`translate(${-190 + i * 190} 0)`}>
              <path d="M-80,70 L80,70" stroke="#211e1b" strokeWidth="1.4" />
              <Waveform x={-80} y={-10} w={160} h={150} fn={i === 1 ? wide : narrow} color="#2f86ce" sw={2.4} fill={i === 1 ? '#bcd3ef' : '#bcd3ef'} />
              {i === 1 && <rect x={-6} y={-80} width={12} height={150} fill="#d9577a" opacity=".7" />}
              {i === 2 && <rect x={-80} y={50} width={160} height={20} fill="#d9577a" opacity=".35" />}
              <Txt x={0} y={95} size={10} w={800}>{n}</Txt>
            </g>
          ))}
        </g>
      )
    }
    if (step === 1 || step === 2) {
      const bits = [0, 1]
      const cell = 15
      return (
        <g transform="translate(-175 -90)">
          {[['user bits', bits.flatMap((b) => Array(7).fill(b))], ['chipping seq.', [...CHIP, ...CHIP]], ['XOR → sent', bits.flatMap((b) => CHIP.map((c) => c ^ b))]].map(([lab, arr], row) => (
            <g key={lab as string} transform={`translate(0 ${row * 62})`}>
              <text x={-8} y={20} textAnchor="end" fontSize="10.5" fontWeight={800}>{lab as string}</text>
              {(arr as number[]).map((v, i) => <rect key={i} x={20 + i * (cell * 1.75)} y={v ? 0 : 22} width={cell * 1.75 - 2} height={v ? 34 : 12} fill={row === 2 ? '#fcdb9c' : row === 1 ? '#bcd3ef' : '#c3e1b2'} stroke="#211e1b" strokeWidth="1" />)}
              {(arr as number[]).map((v, i) => <text key={'t' + i} x={20 + i * (cell * 1.75) + cell * 0.85} y={50} textAnchor="middle" fontSize="9" fontWeight={700}>{v}</text>)}
            </g>
          ))}
          {step === 2 && <g transform="translate(0 190)"><g className="fade-in"><text x={20} y={10} fontSize="11" fontWeight={800}>receiver XORs again → 0000000 / 1111111 → bits 0, 1</text></g></g>}
        </g>
      )
    }
    if (step === 3 || step === 4) {
      const fast = step === 4 && Math.floor(t * 0.4) % 2 === 1
      const hops = fast ? 12 : 4
      const seq = [2, 4, 1, 3, 0, 4, 2, 1, 3, 0, 2, 4]
      return (
        <g transform="translate(-220 -100)">
          {Array.from({ length: 5 }).map((_, r) => <path key={r} d={`M0,${r * 36 + 18} L440,${r * 36 + 18}`} stroke="var(--line-strong)" strokeDasharray="3 4" />)}
          {Array.from({ length: hops }).map((_, i) => {
            const w = 440 / hops
            const vis = ((t * 0.8) % 1) * hops >= i || step === 4
            return vis ? <rect key={i} x={i * w + 1} y={seq[i] * 36 + 4} width={w - 2} height={28} rx={4} fill="#a9c5e8" stroke="#211e1b" strokeWidth="1.3" /> : null
          })}
          {[0, 1, 2, 3].map((b) => <g key={b}><path d={`M${b * 110},190 L${b * 110},200`} stroke="#211e1b" /><text x={b * 110 + 55} y={210} textAnchor="middle" fontSize="10" fontWeight={800}>bit {b + 1}</text></g>)}
          <text x={-10} y={95} textAnchor="end" fontSize="12" fontWeight={800}>f</text>
          <text x={220} y={235} textAnchor="middle" fontSize="11" fontWeight={800}>{step === 3 ? 'dwell time per hop · pseudo-random sequence' : fast ? 'fast hopping: 3 hops per bit' : 'slow hopping: 1 hop per bit or more bits per hop'}</text>
        </g>
      )
    }
    return (
      <g>
        <Block x={-130} y={-10} a={60} h={24} tone="blue" icon="wave" label="DSSS" />
        <Block x={130} y={-10} a={60} h={24} tone="green" icon="radio" label="FHSS" />
        <Pill x={-130} y={80} text="robust · complex · tight sync" size={10} tone="info" />
        <Pill x={130} y={80} text="simple · less robust · easy to detect" size={10} tone="good" />
        <Pill x={0} y={-110} text="both enable CDMA" size={11} tone="warn" />
        <Rings x={-130} y={-10} t={t} maxR={70} /><Rings x={130} y={-10} t={t + 0.5} maxR={70} color="#2f8a43" />
      </g>
    )
  },
  Notes: N.spreadNotes,
  Extras: () => {
    const [bits, setBits] = useState([1, 0, 1, 1])
    const [flip, setFlip] = useState(false)
    const sent = bits.flatMap((b) => CHIP.map((c) => c ^ b))
    const rx = sent.map((c, i) => (flip && (i % 7 === 2 || i % 7 === 5) && Math.floor(i / 7) === 1 ? 1 - c : c))
    const dec = bits.map((_, k) => { const xs = rx.slice(k * 7, k * 7 + 7).map((c, j) => c ^ CHIP[j]); const ones = xs.reduce((a, b) => a + b, 0); return { xs, bit: ones >= 4 ? 1 : 0 } })
    return (
      <>
        <Section kind="play" n="2" title="DSSS spreader and despreader">
          <Play title="Toggle the data bits, then add chip errors">
            <div className="row">{bits.map((b, i) => <button key={i} className="btn-pop btn-pop--alt" onClick={() => setBits((x) => x.map((v, j) => (j === i ? 1 - v : v)))}>bit {i + 1}: {b}</button>)}
              <button className={'btn-pop' + (flip ? '' : ' btn-pop--alt')} onClick={() => setFlip((f) => !f)}>{flip ? 'Errors on (2 chips of bit 2)' : 'Add 2 chip errors'}</button></div>
            <div style={{ fontFamily: 'var(--font)', fontSize: 13, marginTop: 10, lineHeight: 1.8 }}>
              <div>chipping sequence: <b>0110101</b> (s = 7)</div>
              <div>sent chips: {sent.join('').match(/.{7}/g)!.map((g, i) => <span key={i} className="chip" style={{ marginRight: 4 }}>{g}</span>)}</div>
              <div>received: {rx.join('').match(/.{7}/g)!.map((g, i) => <span key={i} className="chip" style={{ marginRight: 4, background: g !== sent.join('').slice(i * 7, i * 7 + 7) ? 'var(--rose-soft)' : undefined }}>{g}</span>)}</div>
              <div>XOR with sequence: {dec.map((d, i) => <span key={i} className="chip" style={{ marginRight: 4 }}>{d.xs.join('')}</span>)}</div>
              <div>decided bits: <b>{dec.map((d) => d.bit).join(' ')}</b> {dec.every((d, i) => d.bit === bits[i]) ? '✓ correct' : '✗'}</div>
            </div>
          </Play>
        </Section>
        <Section kind="check" n="3" title="Exercises">
          <Num id="ss-1" q="802.11 DSSS sends 1 Msymbol/s with an 11-chip Barker code. What is the chip rate in Mchip/s?" answer={11} abs={0} unit="Mchip/s" solution={<>Chip rate = 11 × 1 M = <strong>11 Mchip/s</strong>; s = 11.</>} />
          <Num id="ss-2" q="What is the processing gain (dB) of a spreading factor of 11?" answer={10.41} abs={0.05} unit="dB" solution={<><T m="10\log_{10}11 = 10.41\,\text{dB}" /></>} />
          <Num id="ss-3" q="A bit lasts 1 µs and a chip 0.1 µs. A 10 kHz signal is spread. What bandwidth (kHz) does the spread signal need?" answer={100} abs={0.5} unit="kHz" solution={<>s = 1/0.1 = 10, so the bandwidth grows by 10: 10 kHz × 10 = <strong>100 kHz</strong>.</>} />
          <MCQ id="ss-4" q="An FHSS system sends 3 bits on each frequency before hopping. This is…" opts={['Fast hopping', 'Slow hopping', 'DSSS', 'TDM only']} answer={1} why="Several bits per hop = slow hopping. Several hops per bit = fast hopping." />
        </Section>
        <Section kind="formula" n="4" title="DSSS vs FHSS">
          <Table head={['', 'DSSS', 'FHSS']} rows={[
            ['How', 'XOR bits with a fast chipping sequence', 'Hop the carrier by a pseudo-random sequence'],
            ['Key parameter', 'Spreading factor s = t_b/t_c', 'Hopping sequence, dwell time, slow/fast'],
            ['Advantages', 'Robust to narrowband interference and multipath (RAKE)', 'Simple; only a small part of the band in use at once; interference only for short times'],
            ['Disadvantages', 'Complex receiver; precise synchronisation', 'Less robust than DSSS; easier to detect'],
            ['Used in', '802.11b (Barker/CCK), UMTS, IS-95, GPS, 802.15.4', 'Bluetooth (1,600 hops/s), original 802.11 FHSS, GSM option'],
          ]} />
        </Section>
        <Takeaways items={['Spread spectrum spreads the same energy over a wider band; despreading restores the signal and spreads interference away.', 'DSSS: XOR with chips; s = t_b/t_c; 802.11 uses the 11-chip Barker code; RAKE receivers for multipath.', 'FHSS: hop by a pseudo-random sequence; slow = bits/hop, fast = hops/bit; Bluetooth hops 1,600/s.']} />
      </>
    )
  },
}

/* =========================================================================
   Advanced modulation: DPSK, MSK/GMSK, OFDM
   ========================================================================= */
const ofdmRates: [string, number, number, number][] = [['BPSK 1/2', 1, 0.5, 6], ['BPSK 3/4', 1, 0.75, 9], ['QPSK 1/2', 2, 0.5, 12], ['QPSK 3/4', 2, 0.75, 18], ['16-QAM 1/2', 4, 0.5, 24], ['16-QAM 3/4', 4, 0.75, 36], ['64-QAM 2/3', 6, 2 / 3, 48], ['64-QAM 3/4', 6, 0.75, 54]]
const advMod: LessonDef = {
  id: 'advanced-modulation', module: 'Modulation', title: 'Advanced modulation: DPSK, GMSK and OFDM', minutes: 15, level: 'Core',
  lede: 'Real systems refine the basic schemes. GSM uses GMSK for a tidy spectrum, 802.11 uses differential PSK, and every modern system from Wi-Fi to LTE splits its data across many OFDM subcarriers.',
  chips: [{ label: 'Scheme', icon: 'wave' }, { label: 'Why', icon: 'bolt' }, { label: 'System', icon: 'wifi' }],
  legend: [{ color: '#2f86ce', label: 'subcarrier' }],
  learn: ['Explain differential PSK and why it needs no phase reference', 'Explain MSK and GMSK and why GSM and Bluetooth use them', 'Explain OFDM: orthogonal subcarriers, long symbols, guard interval', 'Compute an 802.11a OFDM data rate'],
  formulas: [{ label: '802.11a/g OFDM rate', tex: 'R = \\frac{N_{\\text{data}}\\cdot k\\cdot r}{T_{\\text{sym}}} = \\frac{48\\cdot k\\cdot r}{4\\,\\mu s}' }, { label: 'OFDM subcarrier spacing', tex: '\\Delta f = \\frac{1}{T_u}\\ (802.11a: 312.5\\,\\text{kHz},\\ T_u = 3.2\\,\\mu s)' }],
  terms: [['DPSK', 'Differential PSK: data is the phase change between symbols, not the absolute phase.'], ['GMSK', 'Gaussian minimum shift keying: MSK after a Gaussian low-pass filter; narrow spectrum, constant envelope.'], ['Subcarrier', 'One of many narrow carriers in OFDM, each carrying a slow symbol stream.'], ['Cyclic prefix / guard interval', 'Copy of the end of an OFDM symbol placed in front to absorb echoes (0.8 µs in 802.11a).']],
  steps: [
    { title: 'Why go beyond ASK/FSK/PSK?', tag: 'problem', vals: ['—', 'spectrum, robustness, rate', '—'],
      body: <><p>The basic schemes have sharp transitions that splatter energy into neighbouring channels, need an exact phase reference, or suffer from ISI at high rates. Three refinements fix these.</p></>, changed: ['Three problems'] },
    { title: 'Differential PSK', tag: 'technique', vals: ['DBPSK / DQPSK', 'no phase reference', '802.11 DSSS 1–2 Mbit/s'],
      body: <><p>In <strong>DPSK</strong> the data is the <strong>phase change</strong> between consecutive symbols. DBPSK: 0 = no change, 1 = change by 180°. The receiver only compares each symbol with the previous one, so it needs <strong>no absolute phase reference</strong>.</p><p>802.11 DSSS: DBPSK at 1 Mbit/s, DQPSK at 2 Mbit/s.</p></>, changed: ['Phase changes carry the bits'] },
    { title: 'MSK and GMSK', tag: 'technique', vals: ['GMSK', 'narrow spectrum, constant envelope', 'GSM, Bluetooth (GFSK)'],
      body: <><p><strong>MSK</strong> is FSK with the smallest frequency separation (half the bit rate) and a continuous phase: no sudden jumps. <strong>GMSK</strong> first smooths the bits with a <strong>Gaussian low-pass filter</strong>, narrowing the spectrum further.</p><p>GSM: GMSK, 270.833 kbit/s in a 200 kHz channel. Bluetooth and DECT use the related GFSK. Constant envelope allows cheap, efficient amplifiers.</p></>, changed: ['Smooth phase, narrow spectrum'] },
    { title: 'OFDM: many slow carriers', tag: 'technique', vals: ['OFDM', 'orthogonal subcarriers', 'Wi-Fi, LTE, 5G, DVB-T'],
      body: <><p>Split one fast stream into <strong>many slow parallel streams</strong>, each on its own <strong>subcarrier</strong>. Subcarriers are spaced at exactly 1/T<sub>u</sub>, so they are <strong>orthogonal</strong>: their spectra overlap but do not interfere.</p><p>Each subcarrier symbol is long, so delay spread hardly causes ISI.</p></>, changed: ['Overlapping but orthogonal'] },
    { title: 'Guard interval and OFDMA', tag: 'technique', vals: ['OFDM', 'cyclic prefix', 'LTE downlink, 802.11ax'],
      body: <><p>A <strong>guard interval</strong> (cyclic prefix) is added to each symbol to swallow echoes: 802.11a uses 3.2 µs + 0.8 µs = 4 µs symbols.</p><p><strong>OFDMA</strong> gives different subcarriers to different users: multiple access in frequency, as in LTE and 802.11ax.</p></>, changed: ['Echoes absorbed'] },
    { title: '802.11a/g rates', tag: 'formula', vals: ['OFDM + QAM', 'R = 48·k·r / 4 µs', '6 … 54 Mbit/s'],
      body: <><p>802.11a/g: 52 subcarriers in 20 MHz (48 data + 4 pilot), 312.5 kHz apart, 4 µs symbols. Rate = <strong>48 × bits per subcarrier × code rate / 4 µs</strong>.</p><p>BPSK ½ → 6 Mbit/s … 64-QAM ¾ → <Hl>54 Mbit/s</Hl>. The AP picks the scheme from the SNR (adaptive modulation).</p></>, changed: ['From 6 to 54 Mbit/s'] },
  ],
  scene: ({ step, t }) => {
    if (step <= 2) {
      const bitsArr = [1, 0, 1, 1, 0, 0, 1, 0]
      let ph = 0
      const phases = bitsArr.map((b) => (ph = b ? ph + Math.PI : ph))
      const dpsk = (u: number) => { const k = Math.min(7, Math.floor(u * 8)); return Math.sin(2 * Math.PI * 3 * u * 8 + phases[k]) * 0.8 }
      // continuous-phase FSK: accumulate cycles bit by bit so the phase never jumps
      const fOf = (b: number) => (b ? 3.25 : 2.75)
      const gm = (u: number) => {
        const x = Math.min(7.999, u * 8), k = Math.floor(x)
        let cyc = 0
        for (let j = 0; j < k; j++) cyc += fOf(bitsArr[j])
        return Math.sin(2 * Math.PI * (cyc + fOf(bitsArr[k]) * (x - k))) * 0.8
      }
      return (
        <g>
          {step === 0 && <><Pill x={-150} y={-60} text="sharp jumps → spectral splatter" size={10} tone="bad" /><Pill x={150} y={-60} text="need a phase reference" size={10} tone="bad" /><Pill x={0} y={60} text="ISI at high rates" size={10} tone="bad" /></>}
          {step >= 1 && (
            <g>
              {bitsArr.map((b, i) => <Txt key={i} x={-240 + i * 60 + 30} y={-90} size={12} w={800}>{b}</Txt>)}
              <Waveform x={-240} y={0} w={480} h={110} fn={step === 1 ? dpsk : gm} color="#2f86ce" sw={2} samples={600} />
              <Pill x={0} y={100} text={step === 1 ? 'DBPSK: bit 1 = 180° phase change, bit 0 = no change' : 'GMSK: continuous phase, two close frequencies, smoothed'} size={10} tone="info" />
            </g>
          )}
        </g>
      )
    }
    const n = 9
    const sinc = (c: number) => (u: number) => { const x = (u - c) * n * 1.6; return (Math.abs(x) < 1e-6 ? 1 : Math.sin(Math.PI * x) / (Math.PI * x)) * 1.6 - 0.8 }
    if (step === 3 || step === 5) return (
      <g>
        <path d="M-250,80 L250,80" stroke="#211e1b" strokeWidth="1.4" />
        {Array.from({ length: n }).map((_, i) => <Waveform key={i} x={-250} y={0} w={500} h={160} fn={sinc((i + 0.5) / n * 0.8 + 0.1)} color={i % 2 ? '#2f86ce' : '#4fae5a'} sw={1.8} samples={300} />)}
        <Txt x={250} y={98} size={10} w={800} anchor="end">frequency →</Txt>
        {step === 3 && <Pill x={0} y={-110} text="each peak sits on the others’ zeros: orthogonal" size={10.5} tone="warn" />}
        {step === 5 && <Pill x={0} y={-110} text="48 data subcarriers × k bits × r / 4 µs" size={11} tone="good" />}
      </g>
    )
    return (
      <g>
        <Lanes lanes={[{ label: 'symbol', bars: [{ t0: 0, t1: 0.8, label: 'CP', color: '#fcdb9c' }, { t0: 0.8, t1: 4, label: 'useful 3.2 µs', color: '#a9c5e8' }, { t0: 4, t1: 4.8, label: 'CP', color: '#fcdb9c' }, { t0: 4.8, t1: 8, label: 'useful 3.2 µs', color: '#a9c5e8' }] }, { label: 'echo', bars: [{ t0: 0.5, t1: 4.5, color: '#f2b8c5', dashed: true, label: 'delayed copy' }] }]} tMax={8.4} cursor={((t * 2) % 10)} y0={-60} laneH={70} />
        <Pill x={0} y={110} text="the echo ends inside the next cyclic prefix → no ISI" size={10.5} tone="good" />
      </g>
    )
  },
  Notes: N.advModNotes,
  Extras: () => {
    const [k, setK] = useState(7)
    const r = ofdmRates[k]
    return (
      <>
        <Section kind="play" n="2" title="802.11a/g rate calculator">
          <Play title="Pick modulation and code rate">
            <Seg value={k} onChange={setK} options={ofdmRates.map((x, i) => ({ v: i, label: x[0] }))} />
            <Readouts items={[['Bits per subcarrier k', r[1]], ['Code rate', r[2] === 2 / 3 ? '2/3' : r[2] === 0.75 ? '3/4' : '1/2'], ['Data bits per symbol', fmt(48 * r[1] * r[2], 0)], ['Rate', <>{fmt((48 * r[1] * r[2]) / 4, 0)} Mbit/s</>]]} />
            <div className="fb"><T m={`R = \\frac{48\\times${r[1]}\\times${r[2] === 2 / 3 ? '\\tfrac23' : r[2]}}{4\\,\\mu s} = ${r[3]}\\,\\text{Mbit/s}`} /></div>
          </Play>
        </Section>
        <Section kind="check" n="3" title="Exercises">
          <Num id="am-1" q="802.11a with 16-QAM and code rate 3/4: data rate in Mbit/s? (48 data subcarriers, 4 µs per symbol)" answer={36} abs={0.1} unit="Mbit/s" solution={<><T m="48\times4\times0.75 = 144\ \text{bits}/4\,\mu s = 36\,\text{Mbit/s}" /></>} />
          <Num id="am-2" q="An OFDM system has a useful symbol time of 66.7 µs (as in LTE). What is the subcarrier spacing in kHz?" answer={15} abs={0.1} unit="kHz" solution={<><T m="\Delta f = 1/T_u = 1/66.7\,\mu s = 15\,\text{kHz}" /></>} />
          <MCQ id="am-3" q="Why does GSM use GMSK?" opts={['It has the highest bits per symbol', 'Constant envelope and narrow spectrum: efficient amplifiers and little adjacent-channel interference', 'It needs no synchronisation', 'It is a spread-spectrum scheme']} answer={1} why="GMSK’s smooth, continuous phase keeps the spectrum compact in 200 kHz channels and the envelope constant." />
          <MCQ id="am-4" q="What is the main reason OFDM copes well with multipath delay spread?" opts={['It uses higher power', 'Each subcarrier carries long symbols, and a guard interval absorbs echoes', 'It hops frequencies', 'It uses a single carrier']} answer={1} why="Long symbols make the delay spread a small fraction; the cyclic prefix swallows the rest." />
        </Section>
        <Section kind="formula" n="4" title="Summary table">
          <Table head={['Scheme', 'Idea', 'Benefit', 'Used in']} rows={[
            ['DBPSK / DQPSK', 'Bits = phase change', 'No phase reference needed', '802.11 DSSS (1, 2 Mbit/s)'],
            ['MSK', 'FSK with Δf = R_b/2, continuous phase', 'No phase jumps', 'Basis of GMSK'],
            ['GMSK / GFSK', 'Gaussian-filtered MSK/FSK', 'Narrow spectrum, constant envelope', 'GSM, DECT, Bluetooth'],
            ['OFDM', 'Many orthogonal slow subcarriers + guard interval', 'Robust to multipath, high rate', '802.11a/g/n/ac/ax, HiperLAN2, LTE, 5G, DVB-T'],
            ['OFDMA', 'Subcarriers assigned to different users', 'Flexible multiple access', 'LTE, 5G, 802.11ax'],
          ]} />
        </Section>
        <Takeaways items={['DPSK: data in phase changes, no absolute reference (802.11 DBPSK/DQPSK).', 'GMSK: smoothed MSK, constant envelope, narrow spectrum (GSM 270.833 kbit/s in 200 kHz).', 'OFDM: orthogonal subcarriers spaced 1/T_u, long symbols, cyclic prefix; 802.11a: 48 data subcarriers, 4 µs → 6–54 Mbit/s.']} />
      </>
    )
  },
}

export const CH3X = { regulation, rangesFading, multiplexing, spread, advMod }
void Hl; void Building; void Tiles; void Card
