import { useState } from 'react'
import { Arcs, Block, Building, Ico, Link, Packet, Phone, Pill, Rings, Stream, Tile, Tower, Txt, along, type LessonDef, type Pt } from '../ui/stage'
import { Callout, Hl, MCQ, Play, Section, Table, Takeaways, Tile as Card, Tiles } from '../ui/kit'
import { clamp } from '../lib/math'

/** fade-in factor for things that appear at a given step */
const appear = (step: number, at: number, st: number) => (step > at ? 1 : step === at ? clamp(st * 2.5, 0, 1) : 0)

/* =========================================================================
   A1  Why wireless & mobile computing
   ========================================================================= */
const why: LessonDef = {
  id: 'why', module: 'The big picture', title: 'Why wireless & mobile computing?', minutes: 8, level: 'Beginner',
  lede: 'Before any formulas: what problem does this whole course solve, and why does it matter for a computer scientist?',
  chips: [{ label: 'Users', icon: 'user' }, { label: 'Cables', icon: 'cable' }, { label: 'Coverage', icon: 'pin' }],
  legend: [{ color: '#2f86ce', label: 'radio link' }, { color: '#e8834d', label: 'user' }],
  learn: ['What wireless + mobile computing give you', 'Six benefits and where each shows up', 'Careers this opens up'],
  terms: [['Wireless', 'Sending information through the air instead of a cable.'], ['Mobile computing', 'Using computers and data while you move.'], ['IoT', 'Internet of Things: everyday objects (meters, cameras, cars) with a network connection.']],
  steps: [
    { title: 'A world without wires', tag: 'problem', vals: ['1', '1 cable', '1 room'],
      body: <><p>Picture an office in 1995. Every computer is tied to a wall socket by a cable. Move the desk and you must re-run the cable.</p><p>Now picture your day: phone in a taxi, laptop in a café, a smartwatch on your wrist. None of them has a cable.</p></>,
      changed: ['One user, one cable, one room'] },
    { title: 'Mobility & flexibility', tag: 'idea', vals: ['1 (moving)', '0', '1 room'],
      body: <><p><strong>Benefit 1.</strong> Users can access voice, data and applications <Hl>anywhere and anytime</Hl>, without a physical connection.</p><p>Watch the phone walk across the scene while the signal follows it.</p></>,
      changed: ['The user moves; the connection stays'] },
    { title: 'Wide coverage', tag: 'idea', vals: ['3', '0', 'City-wide'],
      body: <><p><strong>Benefit 2.</strong> One tower covers a huge area. Cellular, Wi-Fi hotspots and satellites reach places a cable never could (mountains, ships, villages).</p></>,
      changed: ['Satellite + tower: coverage grows'] },
    { title: 'Convenience & productivity', tag: 'idea', vals: ['3', '0', 'City-wide'],
      body: <><p><strong>Benefit 3.</strong> Real-time communication, remote work and access to <strong>cloud</strong> applications from any device.</p></>,
      changed: ['Cloud services appear'] },
    { title: 'Cost efficiency', tag: 'idea', vals: ['3', 'Cut!', 'City-wide'],
      body: <><p><strong>Benefit 4.</strong> No trenches and no cables to every building. Scalable, cost-effective deployment: add a tower, not a thousand wires.</p></>,
      changed: ['Cables crossed out'] },
    { title: 'Modern applications', tag: 'idea', vals: ['6+', '0', 'City-wide'],
      body: <><p><strong>Benefit 5.</strong> Mobile computing, IoT, multimedia, chat, e-commerce and e-government all depend on wireless links.</p></>,
      changed: ['Car, watch and sensors join'] },
    { title: 'Rapid technology advances', tag: 'idea', vals: ['6+', '0', 'City-wide'],
      body: <><p><strong>Benefit 6.</strong> 4G, 5G, Wi-Fi 6/7 and satellite keep raising speeds and lowering delay. Each generation unlocks new services.</p></>,
      changed: ['4G → 5G ladder'] },
    { title: 'Why it matters to you', tag: 'solution', vals: ['6+', '0', 'City-wide'],
      body: <><p>Telecom engineer, RF engineer, network engineer, mobile app developer, IoT engineer, 5G/cloud engineer, cybersecurity specialist, researcher: all use this chapter.</p><p>The slides' point: <Hl>your CS background fits because this field blends networking, programming, systems and data communication.</Hl></p></>,
      changed: ['Eight career paths'] },
  ],
  scene: ({ step, t, st }) => {
    const walk = (Math.sin(t * 0.6) + 1) / 2
    const px = -150 + walk * 90
    return (
      <g>
        {/* cabled "old office" fades out at step >= 1 */}
        {step === 0 && (
          <g className="fade-in">
            <Block x={-130} y={40} a={46} h={14} tone="slab" />
            <Ico name="laptop" x={-130} y={34} size={26} />
            <Link pts={[[-100, 58], [-30, 90], [60, 58]]} arrow="none" kind="solid" width={3} />
            <Block x={80} y={40} a={46} h={30} tone="blue" icon="server" label="Wall socket" labelSize={9} />
            <Pill x={-130} y={-30} text="1995: wired desk" />
            <Pill x={-20} y={110} text="cable = fixed place" tone="bad" />
          </g>
        )}
        {step >= 1 && (
          <g>
            <Tile x={0} y={80} a={190} tone="green" opacity={0.35} />
            <Tower x={0} y={60} t={t} scale={1.25} />
            <Rings x={0} y={60} t={t} maxR={step >= 2 ? 190 : 110} color="#2f86ce" opacity={0.8} />
            <Phone x={px} y={78} glow label="you" />
            {step === 1 && <><Link pts={[[px, 44], [-6, -10]]} kind="flow" color="o" arrow="none" /><Pill x={px - 20} y={118} text="moving, still connected" tone="good" /></>}
          </g>
        )}
        {step >= 2 && (
          <g opacity={appear(step, 2, st)}>
            <g transform={`translate(0 ${Math.sin(t * 1.2) * 3})`}><Ico name="sat" x={150} y={-95} size={34} /></g>
            <Link pts={[[132, -86], [20, -34]]} kind="flow" arrow="none" />
            <Pill x={190} y={-110} text="satellite" icon="sat" tone="info" />
            <Pill x={-150} y={-50} text="Wi-Fi hotspot" icon="wifi" tone="info" />
            <Pill x={-30} y={-132} text="cellular 4G/5G" icon="tower" tone="info" />
          </g>
        )}
        {step >= 3 && (
          <g opacity={appear(step, 3, st)}>
            <Block x={150} y={-10} a={34} h={16} tone="purple" icon="cloud" />
            <Link pts={[[24, 30], [116, -2]]} kind="flow" color="o" arrow="end" />
            <Pill x={150} y={30} text="cloud apps" tone="violet" />
            <Block x={160} y={88} a={30} h={14} tone="slab" icon="laptop" />
            <Pill x={160} y={130} text="remote work" />
          </g>
        )}
        {step === 4 && (
          <g className="fade-in">
            <Ico name="cable" x={-150} y={-70} size={40} />
            <Ico name="x" x={-150} y={-70} size={48} stroke="#c0392b" sw={3} />
            <Pill x={-150} y={-112} text="no trenches" tone="good" />
            <Pill x={130} y={125} text="add a tower, not 1000 wires" tone="warn" />
          </g>
        )}
        {step >= 5 && (
          <g opacity={appear(step, 5, st)}>
            <Ico name="car" x={-190} y={96} size={30} /><Pill x={-190} y={122} text="connected car" size={9.5} />
            <Ico name="watch" x={-92} y={120} size={26} /><Pill x={-92} y={144} text="wearable" size={9.5} />
            <Ico name="home" x={95} y={118} size={28} /><Pill x={95} y={142} text="smart home" size={9.5} />
            <Ico name="heart" x={60} y={-100} size={24} /><Pill x={60} y={-76} text="healthcare" size={9.5} />
          </g>
        )}
        {step === 6 && (
          <g className="fade-in">
            {['3G', '4G', '5G'].map((g, i) => (
              <g key={g}>
                <Block x={-110 + i * 100} y={-95 + (2 - i) * -2} a={26} h={12 + i * 12} tone={(['yellow', 'orange', 'green'] as const)[i]} label={g} />
              </g>
            ))}
            <Link pts={[[-85, -100], [-12, -102]]} arrow="end" />
          </g>
        )}
        {step === 7 && (
          <g className="fade-in">
            {[['RF engineer', 'tower', -170, -40], ['Network eng.', 'router', -110, -110], ['App developer', 'phone', 10, -128], ['IoT engineer', 'home', 120, -105], ['5G / cloud', 'cloud', 175, -30], ['Security', 'lock', 168, 60], ['Researcher', 'book', -175, 50]].map(([n, ic, x, y]) => (
              <g key={n as string}><Pill x={x as number} y={y as number} text={n as string} icon={ic as string} size={9.5} tone="violet" /></g>
            ))}
          </g>
        )}
      </g>
    )
  },
  Extras: () => (
    <>
      <Section kind="worked" n="2" title="The six benefits at a glance">
        <Table head={['#', 'Benefit', 'What it means']} rows={[
          ['1', 'Mobility & flexibility', 'Access voice, data, applications anywhere, anytime, without physical connection'],
          ['2', 'Wide coverage', 'Cellular, Wi-Fi and satellite reach large geographic areas'],
          ['3', 'Convenience & productivity', 'Real-time communication, remote work, cloud access'],
          ['4', 'Cost efficiency', 'Less fixed infrastructure; scalable deployment'],
          ['5', 'Modern applications', 'Mobile computing, IoT, multimedia, e-commerce, e-government'],
          ['6', 'Rapid technological advances', '4G, 5G, Wi-Fi 6/7, satellite: higher speed, lower latency'],
        ]} />
      </Section>
      <Section kind="check" n="3" title="Check yourself">
        <MCQ id="why-1" q="Which benefit means 'you do not have to lay a cable to every building'?" opts={['Mobility & flexibility', 'Cost efficiency', 'Wide coverage', 'Rapid technological advances']} answer={1}
          why="Cost efficiency: less fixed infrastructure and scalable deployment. Wide coverage is about the size of the area one system can reach." />
        <MCQ id="why-2" q="Which pair is NOT one of the lecture's key benefits?" opts={['Stay connected / work remotely', 'Use cloud services', 'Guaranteed zero delay in all conditions', 'Support smart cities']} answer={2}
          why="Wireless links have fading, interference and delay. The lecture never promises zero delay. In fact the radio channel is the hard part of the course." />
      </Section>
      <Takeaways items={['Wireless: no physical cable. Mobile: the user moves. Both appear in the six benefits.', 'The six benefits: mobility, coverage, convenience, cost efficiency, modern applications, rapid technology advances.', 'Careers: telecom/RF/network engineer, mobile developer, IoT, 5G/cloud, security, research.']} />
    </>
  ),
}

/* =========================================================================
   A2  Communication model
   ========================================================================= */
const chain = ['Information source', 'Transmitter', 'Channel', 'Receiver', 'Destination']
const chainIcons = ['mic', 'phone', 'tower', 'tower', 'speaker']
const chainTone = ['blue', 'orange', 'purple', 'green', 'teal'] as const
const chainPts: Pt[] = [[-230, 50], [-115, 20], [0, -8], [115, -36], [230, -64]]
const model: LessonDef = {
  id: 'comm-model', module: 'The big picture', title: 'The communication model', minutes: 9, level: 'Beginner',
  lede: 'Every communication system, from a shout across a field to 5G, has the same five boxes. Learn them once, use them all course.',
  chips: [{ label: 'Signal form', icon: 'wave' }, { label: 'Box', icon: 'grid' }, { label: 'Noise', icon: 'bolt' }],
  legend: [{ color: '#e8834d', label: 'information flowing' }, { color: '#c0392b', label: 'noise / interference' }],
  learn: ['The five boxes in order', 'What each box does to the signal', 'Walk a mobile voice call through them'],
  terms: [['Signal', 'A physical quantity (voltage, light, radio wave) that changes in time to carry information.'], ['Modulate', 'Put the information onto a carrier wave so it can travel.'], ['Channel', 'The medium that carries the signal: fibre, copper, air.'], ['Noise', 'Unwanted energy that distorts the signal.']],
  steps: [
    { title: 'Five boxes', tag: 'idea', vals: ['—', 'overview', 'none'],
      body: <><p>Information moves <Hl>source → transmitter → channel → receiver → destination</Hl>.</p><p>Communication itself is the two-way (or one-way) transmission and reception of data streams (voice, data, multimedia) under agreed standards and protocols.</p></>, changed: ['Five boxes in a row'] },
    { title: 'Information source', tag: 'technique', vals: ['Acoustic', 'Source', 'none'],
      body: <><p>The source <strong>generates the information</strong>: your voice, a sensor reading, a file, a video.</p><p>In a voice call, your speaking produces an <strong>acoustic signal</strong> (sound pressure waves).</p></>, changed: ['Your voice = acoustic signal'] },
    { title: 'Transmitter', tag: 'technique', vals: ['Electrical → radio', 'Transmitter', 'none'],
      body: <><p>The microphone turns sound into an <strong>electrical signal</strong>. The phone then converts, encodes (digitises) and <strong>modulates</strong> it into a radio signal.</p><p>The transmitter adapts the signal to suit the channel.</p></>, changed: ['Sound → electrical → modulated radio'] },
    { title: 'Channel', tag: 'technique', vals: ['Radio wave', 'Channel', 'Small'],
      body: <><p>The channel carries the signal: fibre, copper cable or <Hl>air</Hl>. For a call it is the radio link plus the cellular network that carries it onward.</p><p>On the way, the signal picks up <strong>noise</strong>, <strong>attenuation</strong> (it gets weaker) and <strong>interference</strong>.</p></>, changed: ['Noise sneaks in at the channel'] },
    { title: 'Receiver', tag: 'technique', vals: ['Radio → electrical', 'Receiver', 'Removed'],
      body: <><p>The receiver filters, <strong>demodulates</strong> and decodes the signal to recover the original. It must work out what was sent despite the noise.</p></>, changed: ['Demodulate + decode'] },
    { title: 'Destination', tag: 'technique', vals: ['Acoustic again', 'Destination', 'Removed'],
      body: <><p>The intended recipient (a person, a device, an application) uses the data. The listener hears the voice through the speaker as an <strong>acoustic signal</strong>.</p></>, changed: ['Speaker plays your voice'] },
    { title: 'The whole picture', tag: 'solution', vals: ['4 forms', 'All 5', 'Fought'],
      body: <><p>Notes from the lecture: the medium can be copper, fibre or radio. Signals may be analog or digital. Noise, attenuation and interference degrade reception. Protocols and standards make devices compatible.</p><p>A cellular call is normally <strong>full-duplex</strong>: both people can talk at once.</p></>, changed: ['Standards keep every box compatible'] },
  ],
  scene: ({ step, t }) => {
    const active = step <= 0 ? -1 : Math.min(4, step - 1)
    return (
      <g>
        {chainPts.slice(0, -1).map((p, i) => <Link key={i} pts={[[p[0] + 40, p[1] + 14], [chainPts[i + 1][0] - 40, chainPts[i + 1][1] + 14]]} arrow="end" kind={i < active ? 'solid' : 'off'} color={i < active ? 'o' : 'ink'} />)}
        {chain.map((n, i) => (
          <g key={n}>
            <Block x={chainPts[i][0]} y={chainPts[i][1]} a={38} h={24} tone={chainTone[i]} icon={chainIcons[i]} opacity={step === 0 || i === active ? 1 : 0.72} pulse={i === active ? (Math.sin(t * 4) + 1) / 2 : 0} />
            <Txt x={chainPts[i][0]} y={chainPts[i][1] + 62} size={10.5} w={800}>{n}</Txt>
          </g>
        ))}
        {step >= 1 && <Pill x={chainPts[0][0]} y={chainPts[0][1] - 44} text="acoustic" tone="info" size={9.5} />}
        {step >= 2 && <Pill x={chainPts[1][0]} y={chainPts[1][1] - 44} text="modulated" tone="warn" size={9.5} />}
        {step >= 3 && <Pill x={chainPts[2][0]} y={chainPts[2][1] - 44} text="radio wave" tone="violet" size={9.5} />}
        {step >= 4 && <Pill x={chainPts[3][0]} y={chainPts[3][1] - 44} text="demodulated" tone="good" size={9.5} />}
        {step >= 5 && <Pill x={chainPts[4][0]} y={chainPts[4][1] - 44} text="acoustic" tone="info" size={9.5} />}
        {step === 3 && (
          <g>
            {[0, 1, 2, 3, 4].map((i) => {
              const x = -40 + i * 22
              const y = -100 + Math.sin(t * 5 + i * 1.7) * 6
              return <Ico key={i} name="bolt" x={x} y={y} size={18} stroke="#c0392b" />
            })}
            <Pill x={0} y={-140} text="noise · attenuation · interference" tone="bad" size={9.5} />
          </g>
        )}
        {step >= 1 && (() => {
          const segIdx = Math.min(3, Math.max(0, step - 1))
          const a = chainPts[segIdx], b = chainPts[segIdx + 1]
          const pts: Pt[] = [[a[0] + 40, a[1] + 14], [b[0] - 40, b[1] + 14]]
          return step < 6 ? <Packet pts={pts} p={(t * 0.5) % 1} /> : <Stream pts={[[-190, 64], [190, -50]]} t={t} n={4} />
        })()}
        {step === 2 && <Rings x={chainPts[1][0]} y={chainPts[1][1] - 20} t={t} maxR={50} />}
      </g>
    )
  },
  Extras: () => {
    const [stage, setStage] = useState<number | null>(null)
    const rows = [
      ['1', 'Source', 'Speaker’s voice produces an acoustic signal.'],
      ['2', 'Transmitter', 'Microphone and phone convert, encode and transmit voice data as radio signals.'],
      ['3', 'Channel', 'Radio waves travel between phone and cellular network; the network carries data onward.'],
      ['4', 'Receiver', 'The receiving phone demodulates and decodes the signal back into sound.'],
      ['5', 'Destination', 'Listener hears the reconstructed voice through the speaker.'],
    ]
    return (
      <>
        <Section kind="worked" n="2" title="Example: a mobile voice call, box by box">
          <Table head={['#', 'Box', 'What happens']} rows={rows} />
          <Play title="Tap a box to see which one fails when…">
            <div className="row">
              {['Your battery dies', 'A building blocks the signal', 'The listener’s speaker breaks'].map((s, i) => <button key={s} className="btn-pop btn-pop--alt" onClick={() => setStage(i)}>{s}</button>)}
            </div>
            {stage !== null && <div className="fb">{[
              <>Fails at the <strong>transmitter</strong>: nothing can be modulated and sent.</>,
              <>Hurts the <strong>channel</strong>: signal attenuation and shadowing make the received signal weak or distorted.</>,
              <>Fails at the <strong>destination</strong>: the signal arrived perfectly but cannot be turned back into sound.</>][stage]}</div>}
          </Play>
          <Callout kind="note">A link can be one-way or two-way. The diagram shows one direction. A normal cellular voice call is <strong>full-duplex</strong>: both participants can speak and listen at the same time.</Callout>
        </Section>
        <Section kind="check" n="3" title="Check yourself">
          <MCQ id="cm-1" q="Which box converts a baseband signal into one suitable for the channel (e.g. modulates it)?" opts={['Information source', 'Transmitter', 'Receiver', 'Destination']} answer={1} why="The transmitter encodes/modulates. The receiver does the reverse (demodulates/decodes)." />
          <MCQ id="cm-2" q="Rain, trees and other radios weaken or distort the signal between the towers. Which box is responsible?" opts={['Channel', 'Transmitter', 'Destination', 'Information source']} answer={0} why="Noise, attenuation and interference are properties of the channel (the medium)." />
          <MCQ id="cm-3" q="In a phone call, what kind of signal comes OUT of the speaker?" opts={['Radio signal', 'Digital bits', 'Acoustic signal', 'Optical signal']} answer={2} why="Source and destination both deal in sound: an acoustic signal. In between it is electrical, then radio." />
        </Section>
        <Takeaways items={['Order: Information source → Transmitter → Channel → Receiver → Destination.', 'Transmitter: encode/modulate. Receiver: demodulate/decode.', 'Channel adds noise, attenuation, interference. Protocols and standards make devices compatible.', 'Medium choices: copper, fibre, or radio. Signals: analog or digital.']} />
      </>
    )
  },
}

/* =========================================================================
   A3  Wireless vs mobile
   ========================================================================= */
const wvm: LessonDef = {
  id: 'wireless-vs-mobile', module: 'The big picture', title: 'Wireless vs mobile (the exam favourite)', minutes: 12, level: 'Exam',
  lede: 'These two words are not synonyms. “Wireless” is about the medium. “Mobile” is about the endpoint moving. The exam always tests the difference.',
  chips: [{ label: 'Wireless?', icon: 'wifi' }, { label: 'Mobile?', icon: 'walk' }, { label: 'Example', icon: 'pin' }],
  legend: [{ color: '#2f86ce', label: 'radio link' }, { color: '#211e1b', label: 'cable' }],
  learn: ['Define wireless and mobile in one line each', 'Place any example in the 2×2 grid', 'Explain why the distinction shapes the whole course'],
  terms: [['Handover/handoff', 'Moving an active call/session from one base station to the next.'], ['Roaming', 'Using service in another network area while moving.'], ['Fixed wireless', 'Radio link between two stationary points.']],
  steps: [
    { title: 'Two different questions', tag: 'problem', vals: ['?', '?', '—'],
      body: <><p>Ask two separate questions about any system:</p><p><strong>1.</strong> Is there a <Hl>cable</Hl> between the devices? (the medium)</p><p><strong>2.</strong> Does the endpoint <Hl>move</Hl> while in use? (the mobility)</p></>, changed: ['Two axes: medium × movement'] },
    { title: 'Wired + fixed', tag: 'technique', vals: ['No', 'No', 'Desktop on Ethernet'],
      body: <><p>A desktop PC on an Ethernet cable in a lab. Cable: yes. Moving: no. Neither wireless nor mobile.</p></>, changed: ['Wired, fixed'] },
    { title: 'Wireless but NOT mobile', tag: 'technique', vals: ['Yes', 'No', 'Building-to-building link'],
      body: <><p>Two stationary buildings talk through a microwave dish link. The medium is radio, so it is <strong>wireless</strong>. Neither end moves, so it is <strong>not mobile</strong>.</p><p>Same for a fixed Wi-Fi access point and a desktop that never leaves its desk.</p></>, changed: ['Fixed wireless link'] },
    { title: 'Mobile but NOT wireless', tag: 'technique', vals: ['No', 'Yes', 'Laptop moved & plugged in'],
      body: <><p>A laptop is carried to a meeting room and plugged into a wall socket there. The endpoint <strong>changes location</strong> (mobile) but uses a cable (not wireless).</p><p>Its point of attachment and IP address may change: a mobility problem even without radio.</p></>, changed: ['Mobile wired user'] },
    { title: 'Wireless AND mobile', tag: 'technique', vals: ['Yes', 'Yes', 'Phone in a moving car'],
      body: <><p>A phone moves through the city, passing from one cell tower to the next with the call alive. This needs radio <strong>and</strong> mobility handling: handover, roaming, location management.</p></>, changed: ['Both problems at once'] },
    { title: 'Why it matters', tag: 'solution', vals: ['both', 'both', 'Whole course'],
      body: <><p><strong>Wireless</strong> brings radio problems: fading, interference, shared spectrum. <strong>Mobile</strong> brings moving problems: handoff, new IP address, routing.</p><p>Chapters 3–5 fight the medium; Chapters 5–6 fight the movement; Chapter 7 secures an open medium.</p></>, changed: ['Course map: medium vs mobility'] },
  ],
  scene: ({ step, t }) => {
    const cx = (i: number) => (i === 0 ? -140 : 140)
    const cy = (j: number) => (j === 0 ? -55 : 60)
    const hi = [[-1, -1], [0, 0], [1, 0], [0, 1], [1, 1], [-1, -1]][step] ?? [-1, -1]
    const cell = (i: number, j: number) => hi[0] === i && hi[1] === j
    const walk = (Math.sin(t * 0.8) + 1) / 2
    return (
      <g>
        <Txt x={-140} y={-130} size={11} w={800}>FIXED endpoint</Txt>
        <Txt x={140} y={-130} size={11} w={800}>MOBILE endpoint</Txt>
        <Txt x={-285} y={-52} size={11} w={800} anchor="start">WIRED</Txt>
        <Txt x={-285} y={62} size={11} w={800} anchor="start">WIRELESS</Txt>
        {[0, 1].map((i) => [0, 1].map((j) => (
          <Tile key={i + '' + j} x={cx(i)} y={cy(j) + 12} a={96} tone={cell(i, j) ? 'green' : 'slab'} opacity={step === 0 || cell(i, j) ? 1 : 0.5} />
        )))}
        {/* wired fixed */}
        <g opacity={step === 0 || cell(0, 0) ? 1 : 0.4}>
          <Block x={-170} y={-60} a={20} h={8} tone="slab" icon="laptop" iconSize={16} />
          <Link pts={[[-152, -48], [-120, -34]]} arrow="none" width={3} />
          <Block x={-108} y={-48} a={16} h={14} tone="blue" icon="router" iconSize={14} />
        </g>
        {/* wireless fixed: two dishes */}
        <g opacity={step === 0 || cell(0, 1) ? 1 : 0.4}>
          <Building x={-184} y={30} a={20} h={34} tone="slab" />
          <Building x={-96} y={30} a={20} h={34} tone="slab" />
          <Link pts={[[-165, 40], [-116, 40]]} kind="flow" arrow="both" />
          <Rings x={-140} y={80} t={t} maxR={30} count={2} />
        </g>
        {/* wired mobile */}
        <g opacity={step === 0 || cell(1, 0) ? 1 : 0.4}>
          <Block x={90 + walk * 20} y={-58 + walk * 6} a={18} h={8} tone="slab" icon="laptop" iconSize={14} />
          <Link pts={[[110 + walk * 20, -50 + walk * 6], [180, -40]]} arrow="none" width={3} kind="dash" />
          <Block x={190} y={-50} a={14} h={12} tone="blue" icon="router" iconSize={12} />
        </g>
        {/* wireless mobile */}
        <g opacity={step === 0 || cell(1, 1) ? 1 : 0.4}>
          <Tower x={95} y={95} t={t} scale={0.55} />
          <Tower x={200} y={95} t={t + 0.4} scale={0.55} />
          <Ico name="car" x={110 + walk * 80} y={80} size={24} />
          <Link pts={[[110 + walk * 80, 62], [150, 38]]} kind="flow" color="o" arrow="none" />
        </g>
        {step === 1 && <Pill x={-140} y={-100} text="neither" tone="bad" />}
        {step === 2 && <Pill x={-140} y={4} text="wireless ✓  mobile ✗" tone="warn" />}
        {step === 3 && <Pill x={140} y={-100} text="wireless ✗  mobile ✓" tone="warn" />}
        {step === 4 && <Pill x={140} y={4} text="wireless ✓  mobile ✓" tone="good" />}
        {step === 5 && <><Pill x={-140} y={125} text="PHY & MAC · ch 3–5" tone="info" /><Pill x={140} y={125} text="handoff & Mobile IP · ch 5–6" tone="violet" /></>}
      </g>
    )
  },
  Extras: () => {
    const items: { n: string; w: boolean; m: boolean }[] = [
      { n: 'Desktop on Ethernet in a lab', w: false, m: false },
      { n: 'Fixed microwave link between two buildings', w: true, m: false },
      { n: 'Laptop carried to a meeting room and plugged in', w: false, m: true },
      { n: 'Smartphone on a call in a moving car', w: true, m: true },
      { n: 'Campus Wi-Fi access point serving a fixed desktop', w: true, m: false },
      { n: 'Wi-Fi on a laptop while walking across campus', w: true, m: true },
      { n: 'Fixed satellite dish at home', w: true, m: false },
      { n: 'Bluetooth headset following you around', w: true, m: true },
    ]
    const [i, setI] = useState(0)
    const [ans, setAns] = useState<{ w?: boolean; m?: boolean }>({})
    const [score, setScore] = useState(0)
    const it = items[i % items.length]
    const checked = ans.w !== undefined && ans.m !== undefined
    const correct = checked && ans.w === it.w && ans.m === it.m
    return (
      <>
        <Section kind="play" n="2" title="Sort it: wireless? mobile?">
          <Play title={`Example ${(i % items.length) + 1} of ${items.length} · score ${score}`}>
            <p><strong>{it.n}</strong></p>
            <div className="row" style={{ marginTop: 10 }}>
              <span>Wireless?</span>
              <div className="seg">{[true, false].map((v) => <button key={String(v)} className={ans.w === v ? 'on' : ''} disabled={checked} onClick={() => setAns((a) => ({ ...a, w: v }))}>{v ? 'Yes' : 'No'}</button>)}</div>
              <span>Mobile?</span>
              <div className="seg">{[true, false].map((v) => <button key={String(v)} className={ans.m === v ? 'on' : ''} disabled={checked} onClick={() => setAns((a) => ({ ...a, m: v }))}>{v ? 'Yes' : 'No'}</button>)}</div>
            </div>
            {checked && (
              <div className={'fb ' + (correct ? 'ok' : 'no')}>
                <strong>{correct ? 'Correct. ' : 'Not quite. '}</strong>
                Wireless = {it.w ? 'yes (radio medium)' : 'no (uses a cable)'}; Mobile = {it.m ? 'yes (the endpoint moves)' : 'no (stays put)'}.
              </div>
            )}
            {checked && <button className="btn-pop" style={{ marginTop: 8 }} onClick={() => { if (correct) setScore((s) => s + 1); setAns({}); setI((x) => x + 1) }}>Next example →</button>}
          </Play>
        </Section>

        <Section kind="formula" n="3" title="The definitions to memorise">
          <Tiles>
            <Card tone="b" title="Communication"><p>Exchange of information between a sender and a receiver. Wired or wireless. Carries voice, data, video, multimedia.</p></Card>
            <Card tone="o" title="Wireless"><p>Communication without a physical cable, using <strong>unguided electromagnetic waves</strong> (radio, microwave, infrared). It describes the <strong>medium</strong>.</p></Card>
            <Card tone="g" title="Mobile"><p>The user or device can <strong>move</strong> and remain reachable, keeping an active session. It describes the <strong>endpoint</strong>.</p></Card>
          </Tiles>
          <Table head={['Aspect', 'Wireless communication', 'Mobility']} rows={[
            ['Main concept', 'Communication without physical cables', 'Communication while moving'],
            ['Main focus', 'Transmission medium (radio waves)', 'Movement and continuous connectivity'],
            ['Device movement', 'Not required (can be fixed)', 'Supported (user/device can change location)'],
            ['Key technologies', 'Wi-Fi, microwave, satellite…', 'Cellular networks, handover, roaming, location management'],
            ['Example', 'Fixed wireless link between two buildings', 'Smartphone keeping a call while travelling'],
          ]} />
          <Callout kind="exam" title="One-line answer for the exam">Wireless concerns <em>how information is transmitted</em>; mobility concerns <em>whether connectivity and services remain accessible as the user or device changes location</em>.</Callout>
          <Callout kind="trap">“Wireless ≠ always mobile” (a fixed microwave link is wireless but not mobile) and “Mobile ≠ only phone calls” (apps, data, sensors, connected vehicles). Handover = keeping a session while changing base station. Roaming = service in another area/network.</Callout>
        </Section>

        <Section kind="worked" n="4" title="Why the distinction matters for the rest of the course">
          <Tiles>
            <Card tone="b" title="A wireless fixed link"><ul><li>Fading, interference, shared spectrum</li><li>No handoff, no moving IP address</li></ul></Card>
            <Card tone="g" title="A mobile wired user"><ul><li>Point of attachment changes (new IP / routing)</li><li>Last hop is clean and guided</li><li>No wireless fading</li></ul></Card>
            <Card tone="r" title="A mobile wireless user"><ul><li>Both sets of problems at once</li><li>Radio medium: fading, interference</li><li>Mobility: handoff, new address</li></ul></Card>
          </Tiles>
          <Table head={['Medium', 'Wireless?', 'Mobile?']} rows={[
            ['Wired Ethernet desktop', '✗', '✗ (fixed)'],
            ['Wired Ethernet laptop carried and plugged in', '✗', '✓'],
            ['Wi-Fi 802.11 access point for a fixed desktop', '✓', '✗'],
            ['Wi-Fi laptop while walking', '✓', '✓'],
            ['Fixed wireless (WiMAX) rooftop link', '✓', '✗'],
            ['Cellular GSM/LTE/5G handset moving between cells', '✓', '✓'],
            ['Bluetooth personal-area headset', '✓', '✓ (moves with you)'],
            ['Satellite fixed dish / terminal in a vehicle', '✓', '✗ fixed / ✓ vehicle'],
          ]} />
        </Section>

        <Section kind="check" n="5" title="Exam practice">
          <MCQ id="wm-1" tag="Exam question" q="A microwave link joins two buildings that never move. It is…" opts={['Wireless and mobile', 'Wireless but not mobile', 'Mobile but not wireless', 'Neither']} answer={1} why="Radio medium → wireless. No endpoint movement → not mobile." />
          <MCQ id="wm-2" tag="Exam question" q="A laptop is carried to another room and plugged into a wall socket. It is…" opts={['Wireless and mobile', 'Wireless but not mobile', 'Mobile but not wireless', 'Neither']} answer={2} why="The endpoint moved (mobile) but uses a cable (not wireless). Mobility problems like a new IP address still arise." />
          <MCQ id="wm-3" tag="Exam question" q="‘Mobile describes the ______ , wireless describes the ______.’" opts={['medium; endpoint', 'endpoint; medium', 'protocol; frequency', 'user; operator']} answer={1} why="Mobile → the endpoint (or router) changing location. Wireless → the medium (radio waves instead of a cable)." />
          <MCQ id="wm-4" tag="Exam question" q="Give the best example of a system that is both wireless AND mobile." opts={['Desktop on Ethernet', 'Fixed rooftop WiMAX link', 'GSM phone moving between cells', 'Fixed satellite dish']} answer={2} why="A cellular handset uses radio and changes its point of attachment (handoff) as it moves." />
        </Section>
        <Takeaways items={['Wireless = medium (radio, no cable). Mobile = endpoint moves and stays reachable.', 'Four combinations exist: wired-fixed, wireless-fixed, wired-mobile, wireless-mobile.', 'Wireless problems: fading, interference, shared spectrum. Mobile problems: handoff, new IP address, routing, location.', 'Cellular = wireless + mobile. Fixed microwave link = wireless only. Laptop re-plugged = mobile only.']} />
      </>
    )
  },
}

/* =========================================================================
   A4  Mobile / ubiquitous / pervasive
   ========================================================================= */
const ubi: LessonDef = {
  id: 'mobile-ubiquitous-pervasive', module: 'The big picture', title: 'Mobile, ubiquitous & pervasive computing', minutes: 7, level: 'Core',
  lede: 'Three related ideas with three different scopes. Know the one-line definition of each and do not treat them as synonyms.',
  chips: [{ label: 'Scope', icon: 'grid' }, { label: 'Where', icon: 'pin' }],
  legend: [{ color: '#2f86ce', label: 'mobile' }, { color: '#2f8a43', label: 'ubiquitous' }, { color: '#7c63d0', label: 'pervasive' }],
  learn: ['Define mobile computing', 'Define ubiquitous computing', 'Define pervasive computing and compare all three'],
  terms: [['Ubiquitous', 'Found everywhere; computing blended into the environment.'], ['Pervasive', 'ICT present everywhere, for everyone, at all times.'], ['Context-aware', 'The system adapts to where you are and what you are doing.']],
  steps: [
    { title: 'Three related ideas', tag: 'idea', vals: ['—', '—'], body: <><p>All three describe computing leaving the desktop. They differ in <Hl>how far</Hl> it spreads.</p></>, changed: ['Three nested circles'] },
    { title: 'Mobile computing', tag: 'technique', vals: ['Devices & networks', 'On the move'],
      body: <><p>Computation on a <strong>mobile device</strong>, plus distributed servers that connect and synchronise using mobile protocols. Small portable radios using centrally held software and data.</p><p>Examples: smartphones, tablets, mobile apps, tethering/personal hotspot.</p></>, changed: ['Phone ↔ mobile network ↔ central data'] },
    { title: 'Ubiquitous computing', tag: 'technique', vals: ['Environment', 'Blended into daily life'],
      body: <><p>Computing devices <strong>blended into everyday objects</strong>, so the environment itself is “computing”. Smart home devices, wearables, connected cars, smart buildings and cities, IoT devices.</p></>, changed: ['Smart home, car, wearable'] },
    { title: 'Pervasive computing', tag: 'technique', vals: ['Everything', 'Everywhere, always'],
      body: <><p>ICT used <strong>everywhere, by everyone, at all times</strong>: toys, cars, homes, factories with embedded processors, sensors, actuators and displays. Often <Hl>invisible</Hl> or built into everyday objects. It is context-aware and adaptive.</p></>, changed: ['Widest scope: invisible computing'] },
    { title: 'Compare', tag: 'solution', vals: ['mobile < ubiquitous < pervasive', 'Do not treat as synonyms'],
      body: <><p>Pervasive is the broadest idea: ICT everywhere, at all times (visible or invisible, context-aware). Ubiquitous embeds computing in everyday objects. Mobile focuses on mobile devices and networks.</p></>, changed: ['Related but not synonyms'] },
  ],
  scene: ({ step, t }) => {
    const ring = (r: number, c: string, on: boolean, label: string, ly: number) => (
      <g opacity={on ? 1 : 0.25}>
        <ellipse cx="0" cy="10" rx={r} ry={r / 2} fill={c} fillOpacity=".18" stroke={c} strokeWidth="2.4" />
        <Txt x={0} y={ly} size={11} w={800}>{label}</Txt>
      </g>
    )
    return (
      <g>
        {ring(255, '#7c63d0', step === 0 || step === 3 || step === 4, 'PERVASIVE: everywhere, for everyone, always', -142 + 0)}
        {ring(180, '#2f8a43', step === 0 || step === 2 || step === 4, 'UBIQUITOUS: in everyday objects', -86)}
        {ring(100, '#2f86ce', step === 0 || step === 1 || step === 4, 'MOBILE', -36)}
        <Block x={0} y={20} a={28} h={14} tone="blue" icon="phone" />
        {step >= 1 && <><Phone x={-40} y={40 + Math.sin(t) * 2} scale={0.8} glow /><Ico name="tower" x={40} y={30} size={26} /></>}
        {step === 1 && <Link pts={[[-30, 22], [30, 22]]} kind="flow" arrow="both" />}
        {(step === 2 || step === 4) && <>
          <Ico name="home" x={-130} y={20} size={26} /><Ico name="watch" x={130} y={22} size={24} /><Ico name="car" x={-60} y={72} size={24} /><Ico name="cloud" x={60} y={72} size={24} />
        </>}
        {(step === 3 || step === 4) && <>
          <Ico name="heart" x={-200} y={50} size={22} /><Ico name="cart" x={200} y={50} size={22} /><Ico name="eye" x={-170} y={-10} size={22} /><Ico name="bolt" x={170} y={-8} size={22} />
          <Ico name="box" x={-110} y={95} size={22} /><Ico name="grid" x={110} y={95} size={22} />
        </>}
        {step === 3 && <Pill x={0} y={118} text="often invisible · context-aware" tone="violet" />}
      </g>
    )
  },
  Extras: () => (
    <>
      <Section kind="worked" n="2" title="Side by side">
        <Table head={['', 'Mobile', 'Ubiquitous', 'Pervasive']} rows={[
          ['Idea', 'Computing on a mobile device + distributed servers over mobile protocols', 'Computing blended into everyday objects', 'ICT everywhere, by everyone, at all times'],
          ['Examples', 'Smartphones, tablets, mobile apps, tethering', 'Smart home, wearables, connected cars, smart cities, IoT', 'Toys, cars, homes, factories with embedded processors; sensors, actuators, displays'],
          ['Scope', 'Narrowest: devices & networks', 'Wider: embedded in the environment', 'Widest: visible or invisible, context-aware'],
        ]} />
        <Callout kind="exam">The lecture says: “Mobile, ubiquitous and pervasive computing are related but not the same. Define all three and do not treat them as synonyms.”</Callout>
      </Section>
      <Section kind="check" n="3" title="Check yourself">
        <MCQ id="ubi-1" q="Which term is broadest: ICT everywhere, by everyone, at all times, often invisible?" opts={['Mobile computing', 'Ubiquitous computing', 'Pervasive computing', 'Cloud computing']} answer={2} why="Pervasive computing is the broadest of the three." />
        <MCQ id="ubi-2" q="A smart thermostat, wearable and connected car are best examples of…" opts={['Mobile computing only', 'Ubiquitous computing', 'A wired LAN', 'Baseband signalling']} answer={1} why="Computing devices blended into everyday objects: ubiquitous computing." />
      </Section>
      <Takeaways items={['Mobile: computing on mobile devices + mobile networks (phones, apps, tethering).', 'Ubiquitous: computing embedded in everyday objects (smart home, wearables, IoT).', 'Pervasive: ICT everywhere, for everyone, always; often invisible and context-aware (broadest).']} />
    </>
  ),
}

export const A: LessonDef[] = [why, model, wvm, ubi]
