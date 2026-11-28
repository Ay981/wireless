import { useState, type ReactNode } from 'react'
import { Block, Ico, Link, Packet, Phone, Pill, Rings, Stream, Tile, Tower, Txt, type LessonDef, type Pt } from '../ui/stage'
import { Callout, Hl, MCQ, Num, Play, Section, Table, Takeaways, Tile as Card, Tiles, Worked } from '../ui/kit'
import { Tex } from '../ui/Tex'
import { fmt } from '../lib/math'

/* =========================================================================
   F1  Types of services
   ========================================================================= */
const SERV = [
  { n: 'Voice', ic: 'phone', tone: 'blue' as const, delay: 'Very tight: tens of ms', loss: 'A little loss tolerated (concealed by codecs)', rate: 'Low and steady (≈ 8–32 kbps)', ex: 'Phone call, VoIP, voice over LTE/5G' },
  { n: 'Interactive data', ic: 'globe', tone: 'green' as const, delay: 'Moderate: hundreds of ms', loss: 'Repaired by retransmission (e.g. TCP)', rate: 'Bursty (low to medium)', ex: 'Web browsing, email, messaging, remote desktop' },
  { n: 'Bulk download', ic: 'box', tone: 'yellow' as const, delay: 'Loose: seconds OK', loss: 'Must be repaired (integrity required)', rate: 'As high as the radio allows (use all available bandwidth)', ex: 'File download, software update, backup, cloud sync' },
  { n: 'Live video', ic: 'film', tone: 'rose' as const, delay: 'Tight: few hundred ms', loss: 'Some loss may be concealed', rate: 'High and fairly steady (0.5–5 Mbps)', ex: 'Video call, live TV, live streaming' },
  { n: 'Streaming video', ic: 'play', tone: 'purple' as const, delay: 'Buffered: seconds of buffer', loss: 'Repaired before playout if possible (adaptive streaming, HTTP)', rate: 'High, can be smoothed (1–10+ Mbps)', ex: 'YouTube, Netflix, lecture capture' },
]
const services: LessonDef = {
  id: 'services', module: 'Services & applications', title: 'Types of services and what each demands', minutes: 11, level: 'Core',
  lede: 'Voice, data and multimedia look alike to a phone user, but the network treats them very differently. Each cares about three things: delay, loss and data rate.',
  chips: [{ label: 'Service', icon: 'phone' }, { label: 'Delay', icon: 'clock' }, { label: 'Data rate', icon: 'bars' }],
  legend: [{ color: '#2f86ce', label: 'voice' }, { color: '#4fae5a', label: 'data' }, { color: '#7c63d0', label: 'multimedia' }],
  learn: ['Describe voice, data and multimedia services', 'Compare delay, loss tolerance and data rate', 'Match example applications to each requirement'],
  terms: [['Circuit-switched', 'A dedicated path for the whole call (1G/2G voice).'], ['Packet-switched', 'Data split into packets that share links (GPRS onwards).'], ['Latency / delay', 'Time a packet takes to arrive.'], ['QoS', 'Quality of service: the guarantees a service needs.']],
  steps: [
    { title: 'Voice', tag: 'technique', vals: ['tens of ms', 'small loss OK', '8–32 kbps'], body: <><p>Two-way speech in real time. Needs a <Hl>tight delay</Hl> (tens of milliseconds; a long delay makes conversation awkward) and a steady, low data rate. A little loss is acceptable (codecs conceal it). Historically circuit-switched in 1G/2G; later packet voice (VoIP, VoLTE, VoNR).</p></>, changed: ['Low rate, strict delay'] },
    { title: 'Data', tag: 'technique', vals: ['100s of ms', 'retransmit', 'bursty'], body: <><p>Messages, files, web browsing, email, sensors, IoT. <Hl>More delay is acceptable</Hl> than for voice, but data must arrive <strong>intact</strong> (loss repaired by retransmission). Uses packet switching from GPRS onwards, with best-effort, variable data rates.</p></>, changed: ['Bursty; no loss allowed'] },
    { title: 'Multimedia', tag: 'technique', vals: ['bound or buffer', 'some loss OK', '0.5–10+ Mbps'], body: <><p>Images, clips, music, video calls, streaming TV, gaming. Needs <strong>higher throughput</strong>. Live/real-time uses (video calls) need a delay bound; on-demand streaming uses a buffer to smooth the rate. Typically packet switched.</p></>, changed: ['High throughput'] },
    { title: 'Compare', tag: 'solution', vals: ['voice < data < multimedia', 'varies', '—'], body: <><p>Summary of demands: voice = tight delay, low steady rate; interactive data = moderate delay, bursty, no loss; bulk download = loose delay, as much rate as possible; live video = tight delay, high steady rate; streaming video = buffered, high rate that can be smoothed.</p></>, changed: ['Five service types'] },
  ],
  scene: ({ step, t }) => {
    const sel = step === 0 ? 0 : step === 1 ? 1 : step === 2 ? 3 : -1
    const lanes: [string, string, number][] = [['Voice', 'phone', 0], ['Data', 'globe', 1], ['Multimedia', 'film', 2]]
    return (
      <g>
        {lanes.map(([n, ic, i]) => {
          const y = -90 + i * 80
          const on = step === 3 || sel === (i === 2 ? 3 : i)
          const pts: Pt[] = [[-120, y + 14], [150, y + 14]]
          const size = [3, 5, 8][i]
          const gap = [0.5, 0.34, 0.2][i]
          return (
            <g key={n} opacity={on ? 1 : 0.3}>
              <Block x={-190} y={y} a={26} h={14} tone={(['blue', 'green', 'purple'] as const)[i]} icon={ic} />
              <Txt x={-190} y={y + 42} size={10} w={800}>{n}</Txt>
              <Link pts={pts} arrow="end" kind="solid" />
              {Array.from({ length: i === 0 ? 5 : i === 1 ? 3 : 2 }).map((_, k) => {
                const burst = i === 1 ? (Math.sin(t * 1.1 + k * 2) > -0.2 ? 1 : 0) : 1
                const p = ((t * [0.5, 0.38, 0.28][i] + k * gap) % 1)
                return burst ? <rect key={k} x={-120 + p * 270 - size * 2} y={y + 14 - size * 1.2} width={size * 4} height={size * 2.4} rx="3" fill={['#2f86ce', '#4fae5a', '#7c63d0'][i]} stroke="#211e1b" strokeWidth="1.4" /> : null
              })}
              <Block x={210} y={y} a={26} h={14} tone="slab" icon={['speaker', 'laptop', 'play'][i]} />
              <Pill x={20} y={y - 18} text={['tight delay · low steady rate', 'bursty · must arrive intact', 'high throughput · delay bound or buffer'][i]} size={9.5} tone={on ? 'warn' : undefined} />
            </g>
          )
        })}
      </g>
    )
  },
  Extras: () => {
    const [i, setI] = useState(0)
    const s = SERV[i]
    return (
      <>
        <Section kind="play" n="2" title="Play: pick a service">
          <Play>
            <div className="seg">{SERV.map((x, k) => <button key={x.n} className={k === i ? 'on' : ''} onClick={() => setI(k)}>{x.n}</button>)}</div>
            <div className="tgrid"><Card tone="o" title="Delay"><p>{s.delay}</p></Card><Card tone="r" title="Loss"><p>{s.loss}</p></Card><Card tone="g" title="Data rate"><p>{s.rate}</p></Card><Card tone="b" title="Examples"><p>{s.ex}</p></Card></div>
          </Play>
        </Section>
        <Section kind="formula" n="3" title="What each service demands from the network">
          <Table head={['Service', 'Typical examples', 'Delay requirement', 'Loss tolerance', 'Data-rate requirement']} rows={SERV.map((x) => [x.n, x.ex, x.delay, x.loss, x.rate])} />
          <Callout kind="note">Voice historically circuit-switched in 1G/2G, and packet-voiced later (VoIP, VoLTE, VoNR). Data uses packet switching from GPRS onwards. Multimedia is typically packet switched.</Callout>
        </Section>
        <Section kind="check" n="4" title="Check yourself">
          <MCQ id="sv-1" q="Which service has the tightest delay requirement?" opts={['Bulk file download', 'Voice call', 'Email', 'Cloud backup']} answer={1} why="Two-way speech needs a delay of tens of milliseconds." />
          <MCQ id="sv-2" q="Streaming a recorded lecture uses a buffer because…" opts={['It cannot tolerate any loss', 'Buffering smooths rate variations and hides delay', 'It is circuit-switched', 'It needs a tiny data rate']} answer={1} why="On-demand streaming can buffer seconds of video so it plays smoothly." />
          <MCQ id="sv-3" q="Email and file transfers must…" opts={['Arrive in tens of ms', 'Arrive intact (loss repaired)', 'Use circuit switching', 'Ignore loss']} answer={1} why="Data tolerates delay but not corruption; lost packets are retransmitted." />
        </Section>
        <Takeaways items={['Voice: tight delay, low steady rate, small loss OK.', 'Data: moderate delay, bursty, must arrive intact.', 'Multimedia: high throughput; live needs a delay bound, streaming uses a buffer.', 'Bulk download: loose delay, uses all available bandwidth.']} />
      </>
    )
  },
}

/* =========================================================================
   F2  Applications of mobile computing
   ========================================================================= */
const APPS = [
  { n: 'Personal communication', ic: 'phone', tone: 'blue' as const, d: 'Voice calls and VoIP, SMS and instant messaging, video calling, tethering / personal hotspot.' },
  { n: 'Information access', ic: 'globe', tone: 'green' as const, d: 'Web browsing, email, maps and navigation, university e-learning and lecture replay.' },
  { n: 'Commerce', ic: 'cart', tone: 'yellow' as const, d: 'Mobile banking and payments, digital wallet, tickets (transport, events), retail and shopping, supply-chain tracking and visibility.' },
  { n: 'Media', ic: 'film', tone: 'rose' as const, d: 'Music and albums (streaming), mobile TV, on-demand video (YouTube, Netflix), podcasts and media sharing.' },
  { n: 'Enterprise', ic: 'server', tone: 'purple' as const, d: 'Field staff reaching a company database through a two- or three-tier client–server architecture; remote access to company systems; productivity apps (email, CRM, ERP).' },
  { n: 'Embedded / sensing', ic: 'bolt', tone: 'orange' as const, d: 'Smart meters (electricity, gas, water), home security (cameras, alarms), vehicle telematics, industrial automation and IoT sensors.' },
  { n: 'Short-range', ic: 'headset', tone: 'teal' as const, d: 'Bluetooth headset, printer, object exchange; file and object exchange; infrared (IrDA) line-of-sight; wireless personal area networks (PAN).' },
]
const apps: LessonDef = {
  id: 'applications', module: 'Services & applications', title: 'Applications of mobile computing', minutes: 9, level: 'Core',
  lede: 'Seven families of applications, from personal chat to factory sensors. For the exam, give a definition and two examples for each.',
  chips: [{ label: 'Area', icon: 'grid' }, { label: 'Example', icon: 'pin' }, { label: 'Network', icon: 'tower' }],
  legend: [{ color: '#2f86ce', label: 'application area' }],
  learn: ['List the seven application families', 'Give two examples of each', 'Link applications to the services they need'],
  terms: [['Tethering', 'Sharing your phone’s mobile data with another device.'], ['Telematics', 'Sending data from vehicles for tracking and diagnostics.'], ['PAN', 'Personal area network: a few metres around you.'], ['IrDA', 'Infrared Data Association: short-range line-of-sight infrared.']],
  steps: [
    { title: 'A phone at the centre', tag: 'idea', vals: ['7 areas', '—', '—'], body: <><p>Mobile computing is used in personal, social, business and industrial applications. We group them into seven families, each with different requirements for delay, data rate and reliability.</p></>, changed: ['Seven families around the hub'] },
    ...APPS.map((a) => ({ title: a.n, tag: 'technique' as const, vals: [a.n, a.d.split(',')[0].split(';')[0].slice(0, 22), '—'], body: <><p>{a.d}</p></>, changed: [a.n] })),
  ],
  scene: ({ step, t }) => (
    <g>
      <Tile x={0} y={85} a={200} tone="green" opacity={0.22} />
      <Block x={0} y={10} a={34} h={18} tone="blue" icon="phone" pulse={(Math.sin(t * 3) + 1) / 2} />
      <Rings x={0} y={10} t={t} maxR={60} />
      {APPS.map((a, i) => {
        const ang = (i / 7) * Math.PI * 2 - Math.PI / 2
        const x = Math.cos(ang) * 215, y = Math.sin(ang) * 108 + 15
        const on = step === 0 || step === i + 1
        return (
          <g key={a.n} opacity={on ? 1 : 0.28}>
            <Link pts={[[0, 10], [x * 0.7, y * 0.75 + 4]]} kind={on ? 'flow' : 'off'} arrow="none" />
            <Block x={x} y={y - 14} a={22} h={12} tone={a.tone} icon={a.ic} iconSize={16} />
            <Txt x={x} y={y + 30} size={9.8} w={800}>{a.n}</Txt>
          </g>
        )
      })}
    </g>
  ),
  Extras: () => (
    <>
      <Section kind="formula" n="2" title="The seven families">
        <Table head={['#', 'Family', 'What it covers']} rows={APPS.map((a, i) => [String(i + 1), a.n, a.d])} />
        <Callout kind="exam">Exam style: “Give four applications of mobile computing.” → e.g. personal communication (VoIP, messaging), information access (maps, e-learning), commerce (mobile banking, wallets), media (streaming), enterprise (field staff), embedded/sensing (smart meters), short-range (Bluetooth). Tie each to its main requirement: calls = low delay; streaming = high rate; sensors = low rate, many devices.</Callout>
      </Section>
      <Section kind="check" n="3" title="Check yourself">
        <MCQ id="ap-1" q="Smart meters, home security cameras and vehicle telematics belong to which family?" opts={['Media', 'Embedded / sensing', 'Personal communication', 'Short-range']} answer={1} why="Embedded and sensing applications: metering, security, telematics, industrial automation." />
        <MCQ id="ap-2" q="Which is a short-range application?" opts={['Mobile banking', 'Bluetooth headset or printer', 'Netflix', 'Field-staff database access']} answer={1} why="Bluetooth and IrDA support short-range file/object exchange and PANs." />
        <MCQ id="ap-3" q="Tethering means…" opts={['Charging a phone', 'Sharing the phone’s mobile data connection with another device', 'Roaming abroad', 'Using Wi-Fi only']} answer={1} why="It is the personal hotspot feature." />
      </Section>
      <Takeaways items={['Seven families: personal communication, information access, commerce, media, enterprise, embedded/sensing, short-range.', 'Different applications place different demands: delay, throughput, reliability, number of devices.']} />
    </>
  ),
}

/* =========================================================================
   F3  Difficulties & technologies
   ========================================================================= */
const hardF: LessonDef = {
  id: 'difficulties', module: 'Services & applications', title: 'The difficulties, and the technologies around the phone', minutes: 10, level: 'Core',
  lede: 'A first look at why wireless and mobile computing is challenging, and a map of the technologies the rest of the course covers.',
  chips: [{ label: 'Challenge', icon: 'bolt' }, { label: 'Fix', icon: 'check' }, { label: 'Chapter', icon: 'book' }],
  legend: [{ color: '#d9577a', label: 'difficulty' }, { color: '#2f8a43', label: 'technology' }],
  learn: ['List the four groups of difficulties', 'Name the main wireless and mobile technologies', 'Map each to the chapter that covers it'],
  terms: [['Heterogeneous', 'Made of many different kinds of networks and devices.'], ['WLAN / WPAN', 'Wireless local / personal area network.'], ['WSN', 'Wireless sensor network.'], ['MANET', 'Mobile ad hoc network: no fixed infrastructure.']],
  steps: [
    { title: 'The radio channel is variable', tag: 'problem', vals: ['channel', 'adapt', 'Ch. 3'], body: <><p>The radio channel changes with place, time and the user’s speed. Signal quality varies with location and environment, and the spectrum is scarce and licensed. Answer: antennas, propagation understanding, modulation, multiple access (Chapter 3).</p></>, changed: ['Signal strength varies'] },
    { title: 'Mobility needs handoff', tag: 'problem', vals: ['mobility', 'handoff, Mobile IP', 'Ch. 5–6'], body: <><p>A moving user must be <strong>handed off</strong> from cell to cell; the network maintains the connection while the user moves (handover/roaming). The device stays connected between cells. Answer: cellular networks and Mobile IP (Chapters 5 and 6).</p></>, changed: ['Cells with handoff arrows'] },
    { title: 'Device constraints', tag: 'problem', vals: ['small battery & antenna', 'low power design', 'Ch. 2'], body: <><p>The device has a <strong>small battery</strong> (limited energy), a small, low-gain antenna, and small size, weight and power. It is designed for mobility, not high power. Answer: mobile devices and software stack (Chapter 2).</p></>, changed: ['Battery and antenna limits'] },
    { title: 'An open, heterogeneous medium', tag: 'problem', vals: ['open medium', 'security', 'Ch. 7'], body: <><p>Anyone nearby can <strong>hear</strong> the radio medium, and the networks use different standards. The cloud services and applications live elsewhere. Answer: authentication, encryption and wireless security (Chapter 7).</p></>, changed: ['Eavesdropper nearby'] },
    { title: 'Technologies today', tag: 'solution', vals: ['8 technologies', 'one per need', 'Ch. 4–6'], body: <><p><strong>Cellular</strong> (GSM/UMTS/LTE/5G): wide-area voice and data. <strong>WLAN 802.11</strong> (Wi-Fi): local hotspots. <strong>WiMAX</strong>: metropolitan. <strong>Bluetooth</strong> (PAN). <strong>ZigBee</strong>: low-power IoT/sensors. <strong>IrDA</strong>: infrared line of sight. <strong>Mobile IP</strong>: mobility and roaming at the network layer. <strong>Ad hoc / WSN</strong>: sensor and infrastructure-less networks.</p></>, changed: ['Technology map'] },
  ],
  scene: ({ step, t }) => {
    const walk = (Math.sin(t * 0.7) + 1) / 2
    return (
      <g>
        <Tile x={0} y={95} a={230} tone="green" opacity={0.22} />
        {step === 0 && <><Tower x={-150} y={70} t={t} /><Phone x={120} y={85} /><path d="M-130,25 C-60,-60 0,60 100,30" fill="none" stroke="#d9577a" strokeWidth="3" strokeDasharray="6 5" className="flow" /><Pill x={0} y={-60} text="signal quality changes with place and time" size={10} tone="bad" /></>}
        {step === 1 && <><Tower x={-150} y={70} t={t} scale={0.8} /><Tower x={0} y={70} t={t + 0.3} scale={0.8} /><Tower x={150} y={70} t={t + 0.6} scale={0.8} /><Ico name="car" x={-130 + walk * 260} y={105} size={26} /><Pill x={0} y={-60} text="handoff: cell 1 → cell 2 → cell 3" size={10} tone="info" /></>}
        {step === 2 && <><Phone x={-60} y={85} scale={1.4} /><Ico name="battery" x={80} y={40} size={44} /><rect x="55" y="32" width={Math.max(4, 38 * (1 - ((t * 0.12) % 1)))} height="16" fill="#d9577a" opacity=".8" /><Pill x={20} y={-30} text="small battery · small antenna" size={10} tone="warn" /></>}
        {step === 3 && <><Tower x={-120} y={70} t={t} /><Phone x={100} y={85} /><Ico name="eye" x={0} y={-30} size={34} /><Link pts={[[0, -10], [-80, 20]]} kind="flow" color="o" /><Pill x={0} y={-80} text="open medium: anyone can listen" size={10} tone="bad" /></>}
        {step === 4 && (
          <g>
            {[['Cellular', 'tower', -200, -90], ['WLAN 802.11', 'wifi', -70, -105], ['WiMAX', 'tower', 70, -105], ['Bluetooth', 'headset', 200, -90], ['ZigBee', 'home', -200, 30], ['IrDA', 'eye', -70, 45], ['Mobile IP', 'globe', 70, 45], ['Ad hoc / WSN', 'bolt', 200, 30]].map(([n, ic, x, y]) => (
              <g key={n as string}><Block x={x as number} y={y as number} a={26} h={12} tone="green" icon={ic as string} iconSize={16} /><Txt x={x as number} y={(y as number) + 40} size={9.8} w={800}>{n as string}</Txt></g>
            ))}
          </g>
        )}
      </g>
    )
  },
  Extras: () => (
    <>
      <Section kind="formula" n="2" title="Difficulties → technologies → chapters">
        <Table head={['Difficulty', 'What goes wrong', 'Where we deal with it']} rows={[
          ['Variable radio channel', 'Signal changes with place, time, speed; scarce licensed spectrum', 'Chapter 3: spectrum, antennas, propagation, modulation, MAC'],
          ['Mobility', 'Moving users need handoff; device must stay reachable', 'Chapters 5 and 6: cellular, Mobile IP, MANET'],
          ['Device constraints', 'Small battery, small antenna, limited size and power', 'Chapter 2: devices, OS, software stack'],
          ['Open, heterogeneous medium', 'Anyone can listen; many network types and standards', 'Chapter 7: wireless security; Chapter 4: WLAN/WPAN standards'],
        ]} />
        <Table head={['Technology', 'Role', 'Chapter']} rows={[
          ['Cellular (GSM, UMTS, LTE, 5G)', 'Wide-area voice and data', 'Chapter 5'], ['WLAN 802.11 (Wi-Fi)', 'Local hotspots', 'Chapter 4'], ['WiMAX', 'Metropolitan broadband', 'Chapter 4'], ['Bluetooth', 'Personal area network', 'Chapter 4'],
          ['ZigBee / WSN', 'Low-power sensors and IoT', 'Chapter 4'], ['IrDA', 'Infrared line of sight', 'Chapter 4'], ['Mobile IP', 'Mobility and roaming at the network layer', 'Chapter 6'], ['Ad hoc / WSN', 'Infrastructure-less and sensor networks', 'Chapter 6'],
        ]} />
      </Section>
      <Section kind="check" n="3" title="Check yourself">
        <MCQ id="df-1" q="Which difficulty is addressed by handoff and Mobile IP?" opts={['Small battery', 'Moving users', 'Antenna design', 'Spectrum licences']} answer={1} why="Mobility: the user changes cells and network attachment." />
        <MCQ id="df-2" q="Which chapter deals with eavesdropping and authentication?" opts={['Chapter 2', 'Chapter 3', 'Chapter 5', 'Chapter 7']} answer={3} why="Chapter 7: wireless security." />
      </Section>
      <Takeaways items={['Four difficulty groups: variable radio channel, mobility (handoff), device constraints, open heterogeneous medium.', 'Technologies: cellular, WLAN 802.11, WiMAX, Bluetooth, ZigBee, IrDA, Mobile IP, ad hoc/WSN.', 'Chapters 3–7 are the answers to these difficulties.']} />
    </>
  ),
}

/* =========================================================================
   G1  Ten exam questions
   ========================================================================= */
function Attempt({ id, q, model, tag }: { id: string; q: ReactNode; model: ReactNode; tag: string }) {
  const [txt, setTxt] = useState('')
  const [show, setShow] = useState(false)
  return (
    <div className="quiz">
      <div className="quiz__tag">{tag}</div>
      <div className="quiz__q">{q}</div>
      <textarea aria-label={`Your attempt for ${id}`} value={txt} onChange={(e) => setTxt(e.target.value)} placeholder="Write your own answer first (it is not saved or sent anywhere)…" rows={3}
        style={{ width: '100%', background: 'var(--paper-2)', border: '1.4px solid var(--ink)', borderRadius: 8, padding: 8, font: 'inherit', resize: 'vertical' }} />
      <div style={{ marginTop: 8 }}><button className="btn-pop" onClick={() => setShow((s) => !s)}>{show ? 'Hide' : 'Show'} model answer</button></div>
      {show && <div className="fb ok" style={{ marginTop: 10 }}>{model}</div>}
    </div>
  )
}
const examQ: LessonDef = {
  id: 'exam-questions', module: 'Exam lab', title: 'The ten exam questions with model answers', minutes: 30, level: 'Exam',
  lede: 'The ten questions the lecture says you must be able to write in an exam. Attempt each on paper or in the box, then compare with a concise model answer.',
  chips: [{ label: 'Question', icon: 'book' }, { label: 'Topic', icon: 'grid' }, { label: 'Marks', icon: 'check' }],
  legend: [{ color: '#e3ae3c', label: 'exam focus' }],
  learn: ['Write short, structured answers', 'Show working for calculations', 'Cover all ten core topics'],
  terms: [['Model answer', 'A concise answer showing the points that earn marks.']],
  steps: [
    { title: 'Definitions (Q1, Q9, Q10)', tag: 'exam', vals: ['Q1, Q9, Q10', 'explain', '—'], body: <><p>Questions 1, 9 and 10 are <strong>explanations</strong>: define communication and mobile communication; explain wireless versus mobile with a 2×2 of examples; name the three 5G service classes. Short, precise sentences plus an example win the marks.</p></>, changed: ['Explain questions'] },
    { title: 'Frequency & antenna (Q2, Q3)', tag: 'exam', vals: ['Q2, Q3', 'f = 300/λ', 'λ/2, λ/4'], body: <><p>Q2: f from λ = 0.33 m and 12.5 cm. Q3: λ/2 and λ/4 at 1800 MHz. Convert units, apply c = fλ.</p></>, changed: ['Master formula questions'] },
    { title: 'Power & propagation (Q4, Q5)', tag: 'exam', vals: ['Q4, Q5', 'free-space law', 'size vs λ'], body: <><p>Q4: 80 mW at 1 km → power at 4 km (free-space path loss). Q5: a 20 cm sign on a GSM 900 path: which mechanism? Compare size with λ.</p></>, changed: ['Path loss + mechanism'] },
    { title: 'Rates & GSM (Q6, Q7)', tag: 'exam', vals: ['Q6, Q7', 'R_b = R_s·k', '124 channels'], body: <><p>Q6: R_b for 64-QAM at 15 ksym/s. Q7: why GSM has 124 channels, not 125, and the frame arithmetic.</p></>, changed: ['Modulation + GSM'] },
    { title: 'Reuse (Q8)', tag: 'exam', vals: ['Q8', 'D = R√3N', '9.16 km'], body: <><p>Q8: D for R = 2 km, N = 7.</p></>, changed: ['Cellular reuse'] },
  ],
  scene: ({ step, t }) => (
    <g>
      <Tile x={0} y={80} a={220} tone="yellow" opacity={0.3} />
      {Array.from({ length: 10 }).map((_, i) => {
        const x = -225 + (i % 5) * 112, y = -75 + Math.floor(i / 5) * 105
        const on = step === 0 ? [0, 8, 9].includes(i) : step === 1 ? [1, 2].includes(i) : step === 2 ? [3, 4].includes(i) : step === 3 ? [5, 6].includes(i) : i === 7
        return (
          <g key={i} opacity={on ? 1 : 0.28}>
            <Block x={x} y={y} a={34} h={16} tone={on ? 'yellow' : 'slab'} label={'Q' + (i + 1)} pulse={on ? (Math.sin(t * 4) + 1) / 2 : 0} />
          </g>
        )
      })}
      <Pill x={0} y={135} text={['explain', 'formula', 'calculate', 'compute + explain', 'calculate'][step]} size={11} tone="violet" />
    </g>
  ),
  Extras: () => (
    <>
      <Section kind="worked" n="2" title="Attempt, then compare">
        <Attempt id="q1" tag="Q1 · Definitions" q={<><strong>Define communication and mobile communication.</strong> Define communication; define mobile communication.</>} model={<><p><strong>Communication:</strong> exchange of information between a sender and a receiver through a medium (wired or wireless), following agreed standards and protocols.</p><p><strong>Mobile communication:</strong> communication in which at least one endpoint can move and remain reachable while keeping connectivity; it uses wireless networks (cellular or other) with handoff and roaming.</p></>} />
        <Attempt id="q2" tag="Q2 · f from λ" q={<><strong>Compute f from λ = 0.33 m and from 12.5 cm.</strong></>} model={<><p>f = c/λ = 300/λ(m) MHz.</p><p>λ = 0.33 m: f = 300/0.33 = <strong>909 MHz</strong> (GSM 900).</p><p>λ = 12.5 cm = 0.125 m: f = 300/0.125 = <strong>2400 MHz = 2.4 GHz</strong> (Wi-Fi).</p></>} />
        <Attempt id="q3" tag="Q3 · λ/2 and λ/4" q={<><strong>Find λ/2 and λ/4 at 1800 MHz.</strong> Find the wavelength, then compute λ/2 and λ/4.</>} model={<><p>λ = c/f = 3×10⁸ / 1.8×10⁹ = 0.167 m (16.7 cm).</p><p>Half-wave dipole λ/2 = 8.3 cm. Quarter-wave monopole λ/4 = 4.2 cm.</p></>} />
        <Attempt id="q4" tag="Q4 · Path loss" q={<><strong>80 mW at 1 km. Find the power at 4 km.</strong> Use the free-space path loss formula and compute the received power.</>} model={<><p>P₂ = P₁(d₁/d₂)² = 80 mW × (1/4)² = 80/16 = <strong>5 mW</strong>.</p><p>In dB: 20 log₁₀(1/4) = −12 dB (a loss of 12 dB).</p></>} />
        <Attempt id="q5" tag="Q5 · Mechanism" q={<><strong>A 20 cm metal sign on a GSM 900 path: which mechanism?</strong> Compare the object size with the wavelength; identify the mechanism.</>} model={<><p>GSM 900: λ = 300/900 = 0.33 m = 33 cm. The sign (20 cm) is smaller than λ, so the dominant mechanism is <strong>scattering</strong> (with some diffraction around it).</p><p>Reflection needs a surface much larger than λ (≥ ~10 m), and attenuation needs an obstacle much larger than λ (≥ ~1 m).</p></>} />
        <Attempt id="q6" tag="Q6 · Bit rate" q={<><strong>R_b for 64-QAM at 15 ksym/s.</strong> Bits per symbol, then compute R_b.</>} model={<><p>k = log₂64 = 6 bits/symbol.</p><p>R_b = R_s × k = 15 ksym/s × 6 = <strong>90 kb/s</strong>.</p></>} />
        <Attempt id="q7" tag="Q7 · GSM channels" q={<><strong>Why 124 GSM channels, not 125? Frame from 8×577 µs.</strong> Explain the guard channel; compute the frame duration.</>} model={<><p>25 MHz / 200 kHz = 125 channel slots; one is kept as a <strong>guard</strong> channel at the band edge, leaving 124 traffic channels (24.8 MHz used).</p><p>Frame = 8 × 577 µs = 4616 µs ≈ 4.616 ms, i.e. ≈ 217 frames/s.</p></>} />
        <Attempt id="q8" tag="Q8 · Reuse distance" q={<><strong>D for R = 2 km, N = 7.</strong> Use the frequency reuse formula D = R√(3N).</>} model={<><p>D = R√(3N) = 2 × √21 = 2 × 4.583 = <strong>9.16 km</strong> (D/R = 4.58).</p></>} />
        <Attempt id="q9" tag="Q9 · Wireless vs mobile" q={<><strong>Wireless vs mobile with a 2×2 of examples.</strong> Explain the difference; give examples.</>} model={<><p><strong>Wireless</strong> refers to the medium (radio instead of a cable). <strong>Mobile</strong> refers to the endpoint that moves while connected.</p><Table head={['', 'Wireless', 'Mobile']} rows={[['Wired fixed', '✗', '✗ (desktop on Ethernet)'], ['Wireless, not mobile', '✓ (Wi-Fi, Bluetooth fixed link)', '✗'], ['Mobile, not wireless', '✗', '✓ (laptop re-plugged)'], ['Both', '✓ (cellular phone)', '✓']]} /></>} />
        <Attempt id="q10" tag="Q10 · 5G classes" q={<><strong>Name the three 5G service classes.</strong> List them and describe each briefly.</>} model={<><ul><li><strong>eMBB</strong>: enhanced mobile broadband (very high data rates).</li><li><strong>URLLC</strong>: ultra-reliable low-latency communications.</li><li><strong>mMTC</strong>: massive machine-type communications (huge numbers of IoT devices).</li></ul></>} />
      </Section>
      <Takeaways items={['Layout every calculation: Given → Formula → Substitute → Answer with units.', 'Always check units before f = 300/λ and before taking logs.', 'Know the one-line definitions (communication, mobile, wireless) and a 2×2 of examples.']} />
    </>
  ),
}

/* =========================================================================
   G2  Unseen drill
   ========================================================================= */
const drill: LessonDef = {
  id: 'unseen-drill', module: 'Exam lab', title: 'Unseen calculation drill', minutes: 25, level: 'Exam',
  lede: 'Six problems that are not in the slides but use exactly the same methods. Do them under time pressure: solve, check, then read the solution.',
  chips: [{ label: 'Problem', icon: 'book' }, { label: 'Method', icon: 'scale' }, { label: 'Answer', icon: 'check' }],
  legend: [{ color: '#e3ae3c', label: 'drill' }],
  learn: ['Apply each method to a new situation', 'Show full working', 'Check results against rules of thumb'],
  terms: [['Unseen', 'A question you have not seen before: same method, new numbers.']],
  steps: [
    { title: 'P1 · fixed wireless link', tag: 'exam', vals: ['P1', '3.5 GHz', 'λ, λ/2, λ/4'], body: <><p>A 3.5 GHz fixed-wireless link: find λ, λ/2 and λ/4. Method: λ = c/f.</p></>, changed: ['Frequency to wavelength'] },
    { title: 'P2 · received power vs distance', tag: 'exam', vals: ['P2', '12 mW @250 m', 'at 1 km'], body: <><p>Received power is 12 mW at 250 m. Find it at 1 km in mW and the change in dB.</p></>, changed: ['Inverse-square and dB'] },
    { title: 'P3 · channel allocation', tag: 'exam', vals: ['P3', '10 MHz', '2 guard'], body: <><p>10 MHz total, 200 kHz channels, 2 reserved as guard: traffic channels?</p></>, changed: ['Channel count'] },
    { title: 'P4 · frequency reuse', tag: 'exam', vals: ['P4', 'R = 1.2 km', 'N = 4'], body: <><p>Cell radius 1.2 km, cluster N = 4: reuse distance D.</p></>, changed: ['D = R√3N'] },
    { title: 'P5 · QAM bit rate', tag: 'exam', vals: ['P5', '80 ksym/s', '16-QAM / 640 kb/s'], body: <><p>16-QAM at 80 ksym/s: bit rate. What QAM order gives 640 kb/s at 80 ksym/s?</p></>, changed: ['R_b = R_s k'] },
    { title: 'P6 · GSM frame', tag: 'exam', vals: ['P6', '8 × 577 µs', '217 /s'], body: <><p>A GSM frame has 8 slots of 577 µs: frame duration and frames per second.</p></>, changed: ['Frame arithmetic'] },
  ],
  scene: ({ step, t }) => (
    <g>
      <Tile x={0} y={85} a={220} tone="yellow" opacity={0.3} />
      {Array.from({ length: 6 }).map((_, i) => {
        const x = -190 + (i % 3) * 190, y = -70 + Math.floor(i / 3) * 105
        const on = i === step
        return <g key={i} opacity={on ? 1 : 0.3}><Block x={x} y={y} a={36} h={16} tone={on ? 'yellow' : 'slab'} label={'P' + (i + 1)} pulse={on ? (Math.sin(t * 4) + 1) / 2 : 0} />{on && <Rings x={x} y={y} t={t} maxR={50} count={2} />}</g>
      })}
    </g>
  ),
  Extras: () => (
    <>
      <Section kind="check" n="2" title="Solve them">
        <Num id="ud-1a" tag="P1 (a)" q="A 3.5 GHz fixed-wireless link. Find the wavelength λ in cm." answer={8.57} abs={0.05} unit="cm" hint="λ = 0.3 / f(GHz) m." solution={<><Tex m="\lambda=3\times10^{8}/3.5\times10^{9}=0.0857\,\text{m}=8.57\,\text{cm}" /></>} />
        <Num id="ud-1b" tag="P1 (b)" q="… and the half-wave length λ/2 (cm)." answer={4.29} abs={0.03} unit="cm" solution={<>λ/2 = 8.57/2 = 4.29 cm.</>} />
        <Num id="ud-1c" tag="P1 (c)" q="… and the quarter-wave length λ/4 (cm)." answer={2.14} abs={0.02} unit="cm" solution={<>λ/4 = 2.14 cm.</>} />
        <Num id="ud-2a" tag="P2 (a)" q="12 mW is received at 250 m. What is the power at 1 km, in mW?" answer={0.75} abs={0.01} unit="mW" hint="Distance × 4 → power ÷ 16." solution={<><Tex m="P_2=12\,(250/1000)^2=12/16=0.75\,\text{mW}" /></>} />
        <Num id="ud-2b" tag="P2 (b)" q="By how many dB does the power change (give a negative number for a loss)?" answer={-12.04} abs={0.1} unit="dB" solution={<><Tex m="10\log_{10}(0.75/12)=10\log_{10}(1/16)=-12.04\,\text{dB}" /></>} />
        <Num id="ud-3" tag="P3" q="An operator has 10 MHz total bandwidth. Each channel is 200 kHz. Two channels are reserved as guard. How many traffic channels are available?" answer={48} abs={0.5} hint="N_total = 10 MHz / 200 kHz = 50." solution={<>N_total = 50; N_traffic = 50 − 2 = <strong>48</strong>.</>} />
        <Num id="ud-4" tag="P4" q="Cell radius R = 1.2 km and cluster size N = 4. Find the reuse distance D (km)." answer={4.157} abs={0.03} unit="km" solution={<><Tex m="D=R\sqrt{3N}=1.2\sqrt{12}=1.2\times3.464=4.157\,\text{km}" /></>} />
        <Num id="ud-5a" tag="P5 (a)" q="A 16-QAM system runs at 80 ksym/s. What is the bit rate (kb/s)?" answer={320} abs={1} unit="kb/s" solution={<><Tex m="k=4;\;R_b=80\times4=320\,\text{kb/s}" /></>} />
        <Num id="ud-5b" tag="P5 (b)" q="What QAM order M is needed for 640 kb/s at the same 80 ksym/s?" answer={256} abs={0.5} hint="k = 640/80 = 8 bits." solution={<>k = 8 ⇒ M = 2⁸ = 256: 256-QAM.</>} />
        <Num id="ud-6a" tag="P6 (a)" q="A GSM frame has 8 slots of 577 µs. What is the frame duration in ms?" answer={4.616} abs={0.005} unit="ms" solution={<><Tex m="T=8\times577\,\mu\text{s}=4616\,\mu\text{s}=4.616\,\text{ms}" /></>} />
        <Num id="ud-6b" tag="P6 (b)" q="How many GSM frames per second?" answer={216.6} abs={0.7} unit="frames/s" solution={<><Tex m="1/0.004616\approx216.6\approx217" /></>} />
      </Section>
      <Section kind="worked" n="3" title="Key formulas used">
        <Callout kind="idea" title="Formulas to remember"><Tex m="\lambda=\frac{c}{f},\ \ P_2=P_1\Big(\frac{d_1}{d_2}\Big)^{2},\ \ \Delta P=10\log_{10}\frac{P_2}{P_1},\ \ D=R\sqrt{3N},\ \ R_b=R_s\log_2M,\ \ T_{frame}=8\times577\,\mu s" /></Callout>
      </Section>
    </>
  ),
}

/* =========================================================================
   G3  Wrap-up and final quiz
   ========================================================================= */
const wrap: LessonDef = {
  id: 'wrap-up', module: 'Exam lab', title: 'Chapter 1 wrap-up, final quiz and what to do next', minutes: 20, level: 'Exam',
  lede: 'A mixed quiz over the whole chapter, the “rebuild from memory” checklist from the lecturer, and the plan for the next lecture and lab.',
  chips: [{ label: 'Topics', icon: 'book' }, { label: 'Quiz', icon: 'check' }, { label: 'Next', icon: 'play' }],
  legend: [{ color: '#2f8a43', label: 'done' }],
  learn: ['Check every topic of Chapter 1 with a mixed quiz', 'Rebuild the key tables from memory', 'Know the next lecture and lab'],
  terms: [['Chapter 2', 'Fundamentals of mobile computing: devices, OS, issues, technologies, applications, client–server models, software stack.']],
  steps: [
    { title: 'What you covered', tag: 'solution', vals: ['8 topics', '—', '—'], body: <><p>Communication and signals · guided vs unguided media · spectrum, antennas and propagation · modulation · multiple access · generations 1G→5G · wireless vs mobile · services and applications.</p></>, changed: ['Eight topics'] },
    { title: 'Rebuild from memory', tag: 'exam', vals: ['4 items', '—', '—'], body: <><p>The lecturer asks you to rebuild, before the next lecture: <strong>(1)</strong> the obstacle-versus-λ table, <strong>(2)</strong> the GSM 900 band, <strong>(3)</strong> D = R√(3N), <strong>(4)</strong> the 1G–5G ladder.</p></>, changed: ['Four things to rebuild'] },
    { title: 'Read & prepare', tag: 'technique', vals: ['textbook ch. 1', 'week-2 lab', '—'], body: <><p><strong>Read</strong> Raj Kamal’s opening chapters on mobile communication and mobile computing. <strong>Prepare</strong> for the week-2 laboratory (WLAN design and configuration): revise Ethernet switching and IP addressing from CoSc 3211.</p></>, changed: ['Reading + lab prep'] },
    { title: 'Next lecture', tag: 'idea', vals: ['Chapter 2', '—', '—'], body: <><p><strong>Chapter 2</strong>: fundamentals of mobile computing: devices, operating systems, issues and challenges, technologies and applications, client–server models, and the software stack.</p></>, changed: ['Chapter 2 preview'] },
  ],
  scene: ({ step, t }) => (
    <g>
      <Tile x={0} y={85} a={220} tone="green" opacity={0.25} />
      {[['Signals', 'wave'], ['Media', 'cable'], ['Spectrum', 'radio'], ['Antennas', 'tower'], ['Propagation', 'eye'], ['Modulation', 'bars'], ['Access', 'grid'], ['Cellular', 'phone']].map(([n, ic], i) => {
        const x = -210 + (i % 4) * 140, y = -80 + Math.floor(i / 4) * 105
        return <g key={n} opacity={step === 0 ? 1 : 0.35}><Block x={x} y={y} a={28} h={12} tone="green" icon={ic} iconSize={16} /><Txt x={x} y={y + 38} size={10} w={800}>{n}</Txt></g>
      })}
      {step === 1 && <Pill x={0} y={-130} text="λ table · GSM 900 band · D = R√3N · 1G→5G ladder" size={10.5} tone="warn" />}
      {step === 2 && <><Ico name="book" x={-80} y={-20} size={44} /><Ico name="router" x={80} y={-20} size={44} /><Pill x={-80} y={30} text="read Kamal ch. 1" size={10} /><Pill x={80} y={30} text="week-2 lab: WLAN" size={10} /></>}
      {step === 3 && <><Block x={0} y={-20} a={44} h={20} tone="blue" icon="phone" label="Chapter 2" labelSize={11} /><Rings x={0} y={-20} t={t} maxR={80} /></>}
    </g>
  ),
  Extras: () => (
    <>
      <Section kind="formula" n="2" title="Chapter 1 formula checklist">
        <Table head={['Topic', 'Formula']} rows={[
          ['Signal', 's(t) = A sin(2πft + φ); f = 1/T'], ['Master formula', 'f(MHz) = 300 / λ(m); λ = c/f; c = 3×10⁸ m/s'], ['Antenna', 'L = λ/2 = c/2f; L = λ/4 = c/4f'], ['Bandwidth', 'B = f_high − f_low'],
          ['Inverse-square', 'S = Pt/4πd²; P₂ = P₁(d₁/d₂)²'], ['Decibels', 'ΔP = 10 log(P₂/P₁); ΔP = 20 log(d₁/d₂); dBm = 10 log P(mW)'], ['AM', 's = [S₀ + k_a m(t)] sin 2πf_c t; μ = (A_max−A_min)/(A_max+A_min); B = 2f_m'],
          ['FM', 'f_i = f_c + k_f m(t); β = Δf/f_m; B ≈ 2(Δf + f_m)'], ['PM', 's = S₀ sin(2πf_c t + φ₀ + k_p m(t))'], ['Digital', 'k = log₂M; R_b = R_s·k; QPSK R_b = 2R_s'],
          ['GSM', '25 MHz/200 kHz = 125 (124); frame 8×577 µs = 4.616 ms; ≈217 frames/s; duty 12.5 %'], ['Cellular', 'D = R√(3N); D/R = 3.00, 3.46, 4.58, 6.00 for N = 3, 4, 7, 12'],
        ]} />
      </Section>
      <Section kind="check" n="3" title="Final mixed quiz">
        <MCQ id="fq-1" q="A fixed microwave link between two buildings is…" opts={['Wireless and mobile', 'Wireless but not mobile', 'Mobile but not wireless', 'Neither']} answer={1} why="Radio medium, but nothing moves." />
        <MCQ id="fq-2" q="A wavelength of 0.125 m corresponds to…" opts={['24 MHz', '900 MHz', '2.4 GHz', '28 GHz']} answer={2} why="f = 300/0.125 = 2400 MHz." />
        <MCQ id="fq-3" q="Doubling the distance in free space changes received power by…" opts={['+6 dB', '−3 dB', '−6 dB', '−12 dB']} answer={2} why="¼ the power = −6.02 dB." />
        <MCQ id="fq-4" q="A quarter-wave antenna at 900 MHz is about…" opts={['75 km', '8.3 cm', '33 cm', '1 m']} answer={1} why="λ = 33.3 cm; λ/4 = 8.3 cm." />
        <MCQ id="fq-5" q="Which scheme keeps amplitude constant and varies the instantaneous frequency?" opts={['AM', 'FM', 'ASK', 'QAM']} answer={1} why="FM." />
        <MCQ id="fq-6" q="QPSK at 1 ksym/s gives a bit rate of…" opts={['1 kbps', '2 kbps', '3 kbps', '4 kbps']} answer={1} why="2 bits/symbol." />
        <MCQ id="fq-7" q="GSM frame duration is…" opts={['577 µs', '4.615 ms', '10 ms', '20 ms']} answer={1} why="8 × 577 µs." />
        <MCQ id="fq-8" q="Cluster size N = 7 gives D/R of…" opts={['3.00', '3.46', '4.58', '6.00']} answer={2} why="√21 = 4.58." />
        <MCQ id="fq-9" q="Which generation introduced OFDMA and all-IP?" opts={['2G', '3G', '4G', '1G']} answer={2} why="4G (LTE)." />
        <MCQ id="fq-10" q="An obstacle much larger than λ mainly causes…" opts={['Scattering', 'Attenuation/reflection', 'Diffraction only', 'Line of sight']} answer={1} why="Large obstacles absorb or reflect; edges near λ diffract; small objects scatter." />
        <MCQ id="fq-11" q="What does 0 dBm equal?" opts={['0 W', '1 mW', '1 W', '1 µW']} answer={1} why="dBm is relative to 1 mW." />
        <MCQ id="fq-12" q="Which is NOT a 5G service class?" opts={['eMBB', 'URLLC', 'mMTC', 'IS-95']} answer={3} why="IS-95 is a 2G CDMA system." />
      </Section>
      <Takeaways items={['You can now explain, calculate and compare everything in Chapter 1.', 'Before the next lecture: rebuild the four items, read Kamal ch. 1, prepare for the WLAN lab.', 'Next: Chapter 2, fundamentals of mobile computing.']} />
    </>
  ),
}

export const F: LessonDef[] = [services, apps, hardF]
export const G: LessonDef[] = [examQ, drill, wrap]
void Packet; void Stream; void Hl; void Worked; void Tiles; void fmt
