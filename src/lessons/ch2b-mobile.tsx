import { useState } from 'react'
import { Block, Ico, Link, Phone, Pill, Rings, Tile, Tower, Txt, type LessonDef, type Tone } from '../ui/stage'
import { Callout, Hl, MCQ, Play, Section, Table, Takeaways, Tile as Card, Tiles } from '../ui/kit'
import { Hub, Node, Range, Flow, pulse } from '../ui/scenes'
import * as N from '../notes/ch2'

const MOD = 'Issues, technologies & applications'

/* =========================================================================
   2.3 Issues and challenges
   ========================================================================= */
const groups: { n: string; tone: Tone; ic: string; items: string[] }[] = [
  { n: 'Wireless communication', tone: 'blue', ic: 'wifi', items: ['Disconnection', 'Low bandwidth', 'Bandwidth variability', 'High error rate', 'Heterogeneous networks', 'Security risks'] },
  { n: 'Mobility', tone: 'green', ic: 'walk', items: ['Address migration', 'Location-dependent info', 'Migrating locality', 'Handover'] },
  { n: 'Portability', tone: 'orange', ic: 'battery', items: ['Low power (battery)', 'Risks to data (loss, theft)', 'Small user interface', 'Small storage capacity'] },
]
const fixes: [string, string][] = [
  ['Disconnection', 'Disconnected operation: hoard data, work on the local copy, reintegrate later'],
  ['Low bandwidth', 'Compression, caching, prefetching, sending only deltas'],
  ['Bandwidth variability', 'Adaptive applications that change fidelity (video resolution)'],
  ['High error rate', 'FEC and link-level retransmission; mobile-aware TCP'],
  ['Security risks', 'Encryption and authentication on the radio link'],
  ['Address migration', 'Mobile IP: home address + care-of address'],
  ['Migrating locality', 'Handover, location management, edge servers near the user'],
  ['Low power (battery)', 'Sleep modes, DVFS, batching transmissions, offloading to the cloud'],
  ['Risks to data (loss, theft)', 'Device encryption, remote wipe, backup to the server'],
  ['Small user interface', 'Touch, voice input, responsive design'],
  ['Small storage capacity', 'Keep the master copy on servers; cache only what is needed'],
]
const challenges: LessonDef = {
  id: 'mc-challenges', module: MOD, title: 'Issues and challenges of mobile computing', minutes: 14, level: 'Exam',
  lede: 'Everything that makes mobile computing hard falls into three groups: the wireless link, the movement, and the portable device. Learn the groups, then one fix for each problem.',
  chips: [{ label: 'Group', icon: 'grid' }, { label: 'Problem', icon: 'x' }, { label: 'Fix', icon: 'check' }],
  legend: [{ color: '#2f86ce', label: 'wireless' }, { color: '#2f8a43', label: 'mobility' }, { color: '#e8834d', label: 'portability' }],
  learn: ['Name the three groups of challenges', 'List the problems in each group', 'Give a technique that answers each problem', 'Explain disconnected operation (hoarding, emulation, reintegration)'],
  terms: [['Address migration', 'The device’s network address must change (or be hidden) as it moves.'], ['Migrating locality', 'Which servers are “near” changes as the user moves.'], ['Disconnected operation', 'Keep working on hoarded local data while offline, then reintegrate changes.'], ['Heterogeneity', 'Different networks (Wi-Fi, 4G, Bluetooth) with different rates and protocols.']],
  steps: [
    { title: 'Three groups', tag: 'idea', vals: ['3 groups', '—', '—'],
      body: <><p>The classic analysis (Forman & Zahorjan) splits the challenges into <Hl>wireless communication</Hl>, <Hl>mobility</Hl> and <Hl>portability</Hl>. Kamal and Schiller list the same issues under slightly different names.</p></>, changed: ['Three families of problems'] },
    { title: 'Wireless communication', tag: 'problem', vals: ['Wireless', 'Disconnection, low & variable bandwidth…', 'Caching, compression, FEC'],
      body: <><p><strong>Disconnection</strong> (dead zones, handovers), <strong>low bandwidth</strong>, <strong>bandwidth variability</strong>, <strong>high error rates</strong> and variable latency, <strong>heterogeneous networks</strong>, and <strong>security risks</strong> because the medium is open.</p></>, changed: ['Problems from the radio link'] },
    { title: 'Mobility', tag: 'problem', vals: ['Mobility', 'Address migration, location…', 'Mobile IP, location management'],
      body: <><p><strong>Address migration</strong>: the IP address says where you are, so it must change or be hidden. <strong>Location-dependent information</strong> (local printer, time zone). <strong>Migrating locality</strong>: the nearest server changes. And <strong>handover</strong> between cells or access points.</p></>, changed: ['Problems from moving'] },
    { title: 'Portability', tag: 'problem', vals: ['Portability', 'Battery, theft, small UI, small storage', 'Power saving, encryption'],
      body: <><p><strong>Low power</strong>: batteries are heavy and improve slowly. <strong>Risks to data</strong>: easy to lose, drop or steal. <strong>Small user interface</strong>: small screen, keyboard. <strong>Small storage capacity</strong>.</p></>, changed: ['Problems from the device'] },
    { title: 'Disconnected operation', tag: 'technique', vals: ['Wireless', 'Disconnection', 'Hoard → emulate → reintegrate'],
      body: <><p>The best-known fix (the Coda file system) has three states: <strong>hoarding</strong> (fill the cache while connected), <strong>emulation</strong> (work on the local copy while disconnected, logging updates), <strong>reintegration</strong> (send the updates back and resolve conflicts).</p></>, changed: ['Three states'] },
    { title: 'A fix for every problem', tag: 'solution', vals: ['all', '11 problems', '11 fixes'],
      body: <><p>Compression and caching for bandwidth; adaptive fidelity for variability; FEC and ARQ for errors; encryption for security; Mobile IP for address migration; sleep modes and offloading for battery; remote wipe for theft.</p><p>Try the matching game below.</p></>, changed: ['Problem → technique'] },
  ],
  scene: ({ step, t }) => {
    if (step === 0 || step === 5) return (
      <g>
        {groups.map((g, i) => {
          const x = -190 + i * 190
          return (
            <g key={g.n}>
              <Block x={x} y={-10} a={46} h={24} tone={g.tone} icon={g.ic} iconSize={24} pulse={step === 0 ? pulse(t + i) : 0} />
              <Txt x={x} y={52} size={11} w={800}>{g.n}</Txt>
              <Txt x={x} y={68} size={9.5} w={700} op={0.8}>{g.items.length} problems</Txt>
            </g>
          )
        })}
        <Phone x={0} y={140} scale={0.8} glow />
        {step === 5 && <Pill x={0} y={-110} text="every problem has a technique" size={11} tone="good" />}
      </g>
    )
    if (step === 4) {
      const phase = Math.floor((t * 0.5) % 3)
      return (
        <g>
          {['Hoarding', 'Emulation', 'Reintegration'].map((s, i) => {
            const x = -180 + i * 180
            return <g key={s}><Block x={x} y={-20} a={44} h={22} tone={phase === i ? 'yellow' : 'slab'} icon={['db', 'phone', 'server'][i]} pulse={phase === i ? pulse(t) : 0} /><Txt x={x} y={40} size={11.5} w={800}>{s}</Txt><Txt x={x} y={56} size={9.5} w={700} op={0.8}>{['connected: fill cache', 'offline: use cache, log', 'reconnected: sync back'][i]}</Txt></g>
          })}
          <Link pts={[[-130, -14], [-50, -14]]} arrow="end" color="o" />
          <Link pts={[[50, -14], [130, -14]]} arrow="end" color="o" />
          <path d="M180,40 Q0,140 -180,40" fill="none" stroke="#2f8a43" strokeWidth="2" strokeDasharray="6 6" markerEnd="url(#arrow-g)" />
        </g>
      )
    }
    const g = groups[step - 1]
    return <Hub centre={g.n} icon={g.ic} tone={g.tone} items={g.items.map((n) => ({ label: n }))} active={g.items.map((_, i) => i)} t={t} rx={175} ry={118} size={9.5} />
  },
  Notes: N.challengesNotes,
  Extras: () => {
    const [i, setI] = useState(0)
    const [pick, setPick] = useState<number | null>(null)
    const [score, setScore] = useState(0)
    const order = [3, 7, 0, 5, 9, 1, 8, 4, 2, 10, 6]
    const cur = fixes[order[i % order.length]]
    const opts = [cur[1], ...fixes.filter((f) => f[0] !== cur[0]).slice((i * 3) % 7, ((i * 3) % 7) + 2).map((f) => f[1])]
    const rot = i % 3
    const shown = [...opts.slice(rot), ...opts.slice(0, rot)]
    return (
      <>
        <Section kind="formula" n="2" title="The full map">
          <Table head={['Group', 'Problem', 'Technique that helps']} rows={fixes.map(([p, f]) => [groups.find((g) => g.items.includes(p))?.n ?? '', p, f])} />
          <Callout kind="exam">Answer structure for “discuss the challenges of mobile computing”: name the three groups, list 3–4 problems in each, and give one solution per problem. Examiners reward the solutions.</Callout>
        </Section>
        <Section kind="play" n="3" title="Match the fix to the problem">
          <Play title={`Round ${i + 1} · score ${score}`}>
            <p>Problem: <strong>{cur[0]}</strong></p>
            <div className="opts" style={{ marginTop: 8 }}>
              {shown.map((o, k) => <button key={k} className={'opt' + (pick !== null && o === cur[1] ? ' right' : '') + (pick === k && o !== cur[1] ? ' wrong' : '')} disabled={pick !== null} onClick={() => { setPick(k); if (o === cur[1]) setScore((s) => s + 1) }}><span className="k">{String.fromCharCode(65 + k)}</span><span>{o}</span></button>)}
            </div>
            {pick !== null && <button className="btn-pop" style={{ marginTop: 8 }} onClick={() => { setPick(null); setI((x) => x + 1) }}>Next →</button>}
          </Play>
        </Section>
        <Section kind="check" n="4" title="Exam practice">
          <MCQ id="ch-1" tag="Exam question" q="‘The IP address of a device identifies its location, so it must change as the device moves’ is the challenge of…" opts={['Bandwidth variability', 'Address migration', 'Small storage capacity', 'Heterogeneity']} answer={1} why="Address migration is a mobility challenge, solved for example by Mobile IP." />
          <MCQ id="ch-2" tag="Exam question" q="Which three states make up disconnected operation?" opts={['Inquiry, page, connected', 'Hoarding, emulation, reintegration', 'Prioritisation, elimination, yield', 'Scanning, association, roaming']} answer={1} why="Hoard while connected, emulate the server while disconnected, reintegrate when reconnected." />
          <MCQ id="ch-3" tag="Exam question" q="Low power, risks to data, small user interface and small storage belong to which group?" opts={['Wireless communication', 'Mobility', 'Portability', 'Regulation']} answer={2} why="They come from the device being small and carried around: portability." />
        </Section>
        <Takeaways items={['Three groups: wireless communication, mobility, portability.', 'Wireless: disconnection, low/variable bandwidth, high errors, heterogeneity, security. Mobility: address migration, location-dependent info, migrating locality, handover. Portability: low power, risks to data, small UI, small storage.', 'Disconnected operation: hoarding → emulation → reintegration.']} />
      </>
    )
  },
}

/* =========================================================================
   2.4 Technologies
   ========================================================================= */
const techs: { n: string; r: number; range: string; rate: string; use: string }[] = [
  { n: 'NFC / RFID', r: 18, range: '< 10 cm (NFC)', rate: '106–424 kbit/s', use: 'Payments, tickets, access cards, tags' },
  { n: 'IrDA', r: 34, range: '≤ 1 m, line of sight', rate: '115 kbit/s – 4 Mbit/s', use: 'Old phone/PDA links, remote controls' },
  { n: 'Bluetooth / BLE', r: 60, range: '1–100 m (class 3–1)', rate: '1–3 Mbit/s (BLE 1–2)', use: 'Headsets, wearables, files' },
  { n: 'ZigBee', r: 78, range: '10–100 m, mesh', rate: '20–250 kbit/s', use: 'Sensors, smart home, metering' },
  { n: 'Wi-Fi (802.11)', r: 104, range: '≈ 30–100 m', rate: '11 Mbit/s – multi-Gbit/s', use: 'Home, campus, hotspots' },
  { n: 'WiMAX (802.16)', r: 140, range: 'several km', rate: 'tens of Mbit/s', use: 'Metropolitan broadband' },
  { n: 'Cellular 2G–5G', r: 180, range: 'cells of 100 m – 30 km', rate: '9.6 kbit/s – Gbit/s', use: 'Voice, data anywhere' },
  { n: 'Satellite / GNSS', r: 225, range: 'global', rate: 'kbit/s – 100+ Mbit/s', use: 'Remote areas, positioning (GPS)' },
]
const technologies: LessonDef = {
  id: 'mc-technologies', module: MOD, title: 'Mobile computing technologies', minutes: 12, level: 'Core',
  lede: 'A phone carries half a dozen radios, each with its own range and rate, plus service and software technologies on top. Know them as a ladder from centimetres to the whole planet.',
  chips: [{ label: 'Technology', icon: 'wifi' }, { label: 'Range', icon: 'pin' }, { label: 'Rate', icon: 'bars' }],
  legend: [{ color: '#2f86ce', label: 'coverage' }],
  learn: ['Order the radio technologies by range', 'Quote a typical rate and use for each', 'Name the service and software technologies (SMS, USSD, WAP, apps, cloud)', 'Pick the right technology for a scenario'],
  terms: [['USSD', 'Unstructured supplementary service data: session menus over GSM signalling (e.g. *123#). No internet needed.'], ['WAP', 'Wireless application protocol: early mobile web stack for small screens.'], ['GNSS', 'Global navigation satellite systems: GPS, Galileo, GLONASS, BeiDou.'], ['Edge computing', 'Servers placed near the base station to cut latency.']],
  steps: [
    { title: 'Radios from cm to the planet', tag: 'idea', vals: ['8 radios', 'cm → global', '—'],
      body: <><p>Arrange the radio technologies by range: <Hl>NFC → IrDA → Bluetooth → ZigBee → Wi-Fi → WiMAX → cellular → satellite</Hl>. Range and rate trade off against power and cost.</p></>, changed: ['Rings by range'] },
    { title: 'Personal area', tag: 'technique', vals: ['NFC, IrDA, BT, ZigBee', '≤ 100 m', 'kbit/s – Mbit/s'],
      body: <><p><strong>NFC</strong> (13.56 MHz, a few cm) for payments and tickets; <strong>RFID</strong> tags for logistics; <strong>IrDA</strong> infrared, line of sight; <strong>Bluetooth</strong> for headsets and wearables; <strong>ZigBee</strong> for low-power sensors. Chapter 4 covers these.</p></>, changed: ['Short-range radios'] },
    { title: 'Local and metro area', tag: 'technique', vals: ['Wi-Fi, WiMAX', '100 m – km', 'Mbit/s – Gbit/s'],
      body: <><p><strong>Wi-Fi (IEEE 802.11)</strong> for buildings and campuses in the licence-free 2.4/5/6 GHz bands. <strong>WiMAX (IEEE 802.16)</strong> for metropolitan broadband over kilometres.</p></>, changed: ['WLAN and WMAN'] },
    { title: 'Wide area: cellular', tag: 'technique', vals: ['2G → 5G', 'km cells', '9.6 kbit/s → Gbit/s'],
      body: <><p><strong>GSM</strong> (voice, SMS, 9.6 kbit/s) → <strong>GPRS</strong> (packets, ~114 kbit/s) → <strong>EDGE</strong> (8-PSK, ~384 kbit/s) → <strong>UMTS/HSPA</strong> (3G) → <strong>LTE</strong> (4G, all-IP) → <strong>5G NR</strong>.</p></>, changed: ['The cellular ladder'] },
    { title: 'Satellite & positioning', tag: 'technique', vals: ['Satellite, GNSS', 'global', '—'],
      body: <><p>Satellite phones and broadband reach ships and remote villages. <strong>GNSS</strong> (GPS and friends) gives position from at least four satellites; <strong>A-GPS</strong>, cell-ID and Wi-Fi positioning help indoors.</p></>, changed: ['Coverage and location'] },
    { title: 'Services and software on top', tag: 'solution', vals: ['SMS, USSD, apps', '—', '—'],
      body: <><p>Service technologies: <strong>SMS</strong>, <strong>MMS</strong>, <strong>USSD</strong> (menus like *123#, used by mobile money), <strong>WAP</strong>. Software: mobile OSs, <strong>J2ME</strong> (old), native apps, the mobile web, push notifications, <strong>cloud and edge computing</strong>.</p></>, changed: ['What runs over the radios'] },
  ],
  scene: ({ step, t }) => {
    const act = step === 1 ? [0, 1, 2, 3] : step === 2 ? [4, 5] : step === 3 ? [6] : step === 4 ? [7] : step === 0 ? [0, 1, 2, 3, 4, 5, 6, 7] : []
    if (step === 5) return (
      <g>
        <Phone x={-200} y={70} scale={1.3} glow />
        {['SMS', 'USSD *123#', 'MMS', 'WAP', 'Apps', 'Mobile web', 'Push', 'Cloud / edge'].map((n, i) => (
          <g key={n}><Block x={-70 + (i % 4) * 95} y={-60 + Math.floor(i / 4) * 110} a={30} h={14} tone={i < 4 ? 'teal' : 'purple'} pulse={pulse(t + i * 0.7) * 0.6} /><Pill x={-70 + (i % 4) * 95} y={-60 + Math.floor(i / 4) * 110 + 50} text={n} size={9.5} tone={i < 4 ? 'info' : 'violet'} /></g>
        ))}
        <Link pts={[[-170, 40], [-110, 0]]} kind="flow" arrow="end" color="o" />
      </g>
    )
    return (
      <g>
        {techs.map((x, i) => <Range key={x.n} x={0} y={60} r={x.r * 1.15} color={act.includes(i) ? '#2f86ce' : '#a69d91'} opacity={act.includes(i) ? 0.9 : 0.35} fill={act.includes(i) ? 0.05 : 0} />)}
        <Phone x={0} y={64} scale={0.9} glow />
        {techs.map((x, i) => act.includes(i) && (
          <g key={x.n}>
            <path d={`M${-x.r * 1.15},60 L-200,${-128 + i * 30}`} stroke="#1f63a0" strokeWidth="1" strokeDasharray="2 3" fill="none" />
            <Pill x={-238} y={-128 + i * 30} text={x.n} size={9.5} tone="info" />
          </g>
        ))}
        {step === 3 && <Tower x={190} y={40} t={t} scale={0.8} />}
        {step === 4 && <g transform={`translate(0 ${Math.sin(t) * 3})`}><Ico name="sat" x={200} y={-120} size={36} /></g>}
      </g>
    )
  },
  Notes: N.technologiesNotes,
  Extras: () => {
    const scen: [string, string, string][] = [
      ['Pay for a taxi by tapping your phone on a reader', 'NFC', 'Centimetre range and a deliberate tap make it suitable for payments.'],
      ['A farmer checks crop prices on a basic phone with no data plan', 'USSD / SMS', 'Runs over GSM signalling, no internet or smartphone needed.'],
      ['Stream a lecture video in the campus library', 'Wi-Fi', 'High rate, local coverage, licence-free.'],
      ['Wireless earbuds', 'Bluetooth', 'Short range, low power, audio profiles.'],
      ['500 battery sensors on a farm reporting soil moisture every hour', 'ZigBee', 'Very low power and rate, mesh to extend range.'],
      ['A video call from a moving bus', 'Cellular (4G/5G)', 'Wide-area coverage with handover.'],
      ['Navigation in the countryside', 'GNSS (GPS)', 'Satellite positioning works anywhere with sky view.'],
    ]
    const opts = ['NFC', 'USSD / SMS', 'Wi-Fi', 'Bluetooth', 'ZigBee', 'Cellular (4G/5G)', 'GNSS (GPS)']
    const [i, setI] = useState(0)
    const [pick, setPick] = useState<string | null>(null)
    const s = scen[i % scen.length]
    return (
      <>
        <Section kind="formula" n="2" title="The technology ladder">
          <Table head={['Technology', 'Typical range', 'Typical rate', 'Typical use']} rows={techs.map((x) => [x.n, x.range, x.rate, x.use])} />
          <Tiles>
            <Card tone="b" title="Cellular generations"><ul><li>2G GSM: digital voice, SMS, 9.6 kbit/s</li><li>2.5G GPRS / 2.75G EDGE: packets, up to ~384 kbit/s</li><li>3G UMTS/HSPA: mobile broadband</li><li>4G LTE: all-IP, OFDMA, MIMO</li><li>5G NR: eMBB, URLLC, mMTC</li></ul></Card>
            <Card tone="v" title="Service & software technologies"><ul><li>SMS, MMS, USSD, WAP</li><li>J2ME (historic), Android & iOS SDKs, Flutter</li><li>Mobile web, push notifications</li><li>Cloud, edge computing, offloading</li></ul></Card>
          </Tiles>
        </Section>
        <Section kind="play" n="3" title="Pick the technology">
          <Play title={`Scenario ${(i % scen.length) + 1} of ${scen.length}`}>
            <p><strong>{s[0]}</strong></p>
            <div className="row" style={{ marginTop: 8 }}>{opts.map((o) => <button key={o} className={'btn-pop' + (pick === o ? '' : ' btn-pop--alt')} disabled={pick !== null} onClick={() => setPick(o)}>{o}</button>)}</div>
            {pick && <div className={'fb ' + (pick === s[1] ? 'ok' : 'no')}><strong>{pick === s[1] ? 'Good choice.' : `Best fit: ${s[1]}.`}</strong> {s[2]}</div>}
            {pick && <button className="btn-pop" style={{ marginTop: 8 }} onClick={() => { setPick(null); setI((x) => x + 1) }}>Next →</button>}
          </Play>
        </Section>
        <Section kind="check" n="4" title="Check yourself">
          <MCQ id="tech-1" q="Which technology has the shortest range?" opts={['Bluetooth', 'NFC', 'ZigBee', 'Wi-Fi']} answer={1} why="NFC works over a few centimetres, by design." />
          <MCQ id="tech-2" q="Which technology lets mobile money run on feature phones without internet access?" opts={['WAP', 'USSD', 'LTE', 'Wi-Fi Direct']} answer={1} why="USSD sessions travel over GSM signalling channels; no data plan or smartphone needed." />
        </Section>
        <Takeaways items={['Range ladder: NFC/RFID → IrDA → Bluetooth → ZigBee → Wi-Fi → WiMAX → cellular → satellite.', 'Cellular: GSM → GPRS → EDGE → UMTS → LTE → 5G.', 'On top: SMS, MMS, USSD, WAP, apps, mobile web, push, cloud/edge.']} />
      </>
    )
  },
}

/* =========================================================================
   2.5 Applications
   ========================================================================= */
const sectors = [
  { label: 'M-commerce & banking', icon: 'cart' }, { label: 'M-health', icon: 'heart' }, { label: 'M-learning', icon: 'book' },
  { label: 'Location-based', icon: 'pin' }, { label: 'Transport & logistics', icon: 'car' }, { label: 'Emergency', icon: 'bolt' },
  { label: 'Enterprise & field work', icon: 'laptop' }, { label: 'Entertainment & social', icon: 'play' }, { label: 'Agriculture & government', icon: 'tree' },
]
const applications: LessonDef = {
  id: 'mc-applications', module: MOD, title: 'Mobile computing applications in practice', minutes: 11, level: 'Core',
  lede: 'Mobile computing changed banking, health, education, transport and government. For each sector know an example, the technology it uses and the challenge it must solve.',
  chips: [{ label: 'Sector', icon: 'grid' }, { label: 'Technology', icon: 'wifi' }, { label: 'Tier', icon: 'server' }],
  legend: [{ color: '#2f8a43', label: 'current sector' }],
  learn: ['List nine application sectors with examples', 'Trace a mobile-money transfer through the three tiers', 'Link each application to its enabling technology and main challenge'],
  terms: [['M-commerce', 'Buying, selling and paying through a mobile device.'], ['LBS', 'Location-based services: information or actions that depend on where the user is.'], ['Mobile cheque', 'Depositing a cheque by photographing it with a banking app (Kamal).']],
  steps: [
    { title: 'Nine sectors', tag: 'idea', vals: ['9 sectors', '—', '—'],
      body: <><p>Mobile computing appears in commerce and banking, health, learning, location-based services, transport, emergencies, enterprise, entertainment, agriculture and government.</p></>, changed: ['Nine areas'] },
    { title: 'M-commerce & mobile money', tag: 'technique', vals: ['M-commerce', 'USSD, apps, NFC, QR', 'All 3 tiers'],
      body: <><p>Mobile banking and wallets (telebirr, CBE Birr, M-Pesa), bill payment, tickets, QR and NFC payments. Kamal adds the <strong>mobile cheque</strong> (photograph and deposit) and stock trading.</p><p>Challenges: <strong>security</strong> and working on <strong>feature phones</strong>, hence USSD.</p></>, changed: ['Money moves by phone'] },
    { title: 'Tracing a transfer', tag: 'technique', vals: ['M-commerce', 'USSD over GSM', 'Tier 1 → 2 → 3'],
      body: <><p>You dial a USSD code (<strong>tier 1</strong>, your phone). GSM signalling carries the session to a <strong>USSD gateway and the mobile-money platform</strong> (tier 2: menus, authentication with your PIN, business rules). The platform updates the <strong>accounts database</strong> (tier 3) and sends you an SMS receipt.</p></>, changed: ['Phone → gateway → database'] },
    { title: 'Health, learning, location', tag: 'technique', vals: ['M-health, M-learning, LBS', 'BLE, cellular, GPS', '—'],
      body: <><p><strong>M-health</strong>: Bluetooth glucose and ECG monitors, SMS reminders, telemedicine. <strong>M-learning</strong>: e-learning apps, lecture replay. <strong>LBS</strong>: maps, ride-hailing dispatch, geofenced offers, “find nearest pharmacy”.</p></>, changed: ['Personal services'] },
    { title: 'Transport, emergency, enterprise', tag: 'technique', vals: ['Fleet, 112, field work', 'GPS, cellular, RFID', '—'],
      body: <><p><strong>Transport</strong>: fleet tracking, vehicle telematics, <strong>supply-chain</strong> tracking with RFID. <strong>Emergency</strong>: ambulances send patient data, disaster ad hoc networks. <strong>Enterprise</strong>: field staff reach ERP/CRM through a 3-tier system.</p></>, changed: ['Business and safety'] },
    { title: 'Media, agriculture, government', tag: 'solution', vals: ['Media, farming, e-gov', 'Cellular, SMS', '—'],
      body: <><p><strong>Entertainment</strong>: music, video, games, social media. <strong>Agriculture</strong>: price and weather alerts by SMS. <strong>Government</strong>: e-services, digital ID, tax and utility payments.</p></>, changed: ['Everyday life'] },
  ],
  scene: ({ step, t }) => {
    if (step === 2) return (
      <g>
        <Node x={-210} y={40} icon="phone" tone="orange" label="Tier 1: phone" sub="dial *xyz#" a={28} h={14} on t={t} />
        <Tower x={-90} y={60} t={t} scale={0.8} label="GSM signalling" />
        <Node x={40} y={10} icon="server" tone="blue" label="Tier 2: USSD gateway" sub="menus, PIN, rules" a={30} h={18} on t={t + 1} />
        <Node x={200} y={40} icon="db" tone="green" label="Tier 3: accounts DB" sub="debit / credit" a={28} h={20} on t={t + 2} />
        <Flow a={[-185, 30]} b={[-110, -10]} t={t} />
        <Flow a={[-70, -10]} b={[10, 0]} t={t + 0.3} />
        <Flow a={[70, 10]} b={[172, 30]} t={t + 0.6} />
        <Pill x={0} y={-120} text="SMS receipt comes back the same way" size={10} tone="good" />
      </g>
    )
    const act = step === 0 ? undefined : step === 1 ? [0] : step === 3 ? [1, 2, 3] : step === 4 ? [4, 5, 6] : [7, 8]
    return <Hub centre="mobile computing" icon="phone" items={sectors} active={act} t={t} rx={225} ry={120} size={9.5} />
  },
  Notes: N.applicationsNotes,
  Extras: () => (
    <>
      <Section kind="worked" n="2" title="Applications, technologies and challenges">
        <Table head={['Sector', 'Example', 'Enabling technology', 'Main challenge']} rows={[
          ['M-commerce & banking', 'Mobile money, wallets, mobile cheque, tickets', 'USSD, SMS, apps, NFC, QR', 'Security, feature-phone users'],
          ['M-health', 'Remote monitoring, SMS reminders, telemedicine', 'Bluetooth/BLE, cellular', 'Reliability, privacy'],
          ['M-learning', 'E-learning apps, lecture replay', 'Wi-Fi, cellular', 'Bandwidth, data cost'],
          ['Location-based', 'Maps, ride-hailing, geofenced offers', 'GNSS, cell-ID, Wi-Fi positioning', 'Accuracy, privacy'],
          ['Transport & logistics', 'Fleet tracking, supply chain', 'GPS, cellular, RFID', 'Coverage on routes'],
          ['Emergency', 'Ambulance telemetry, disaster networks', 'Cellular, ad hoc', 'Infrastructure loss'],
          ['Enterprise', 'Field sales, ERP/CRM access', '3-tier client–server, VPN', 'Sync, security'],
          ['Entertainment & social', 'Streaming, games, social media', 'Wi-Fi, 4G/5G', 'Bandwidth, latency'],
          ['Agriculture & government', 'Price alerts, e-services, digital ID', 'SMS, USSD, apps', 'Literacy, coverage'],
        ]} />
        <Callout kind="note">The Chapter 1 lesson on applications grouped them into seven families by use (personal communication, information, commerce, media, enterprise, embedded sensing, short-range). This lesson groups them by sector. Both are valid; use whichever the question asks for.</Callout>
      </Section>
      <Section kind="check" n="3" title="Check yourself">
        <MCQ id="app-1" q="In a USSD mobile-money transfer, where are the menus, PIN check and business rules handled?" opts={['On the SIM card only', 'In tier 2: the USSD gateway / mobile-money platform', 'In the base station', 'In tier 3 only']} answer={1} why="The phone (tier 1) only shows menus; the platform (tier 2) runs the logic and updates the database (tier 3)." />
        <MCQ id="app-2" q="Kamal’s ‘mobile cheque’ application relies mainly on…" opts={['The phone camera and a banking app', 'Bluetooth pairing', 'Infrared', 'A pager']} answer={0} why="You photograph the cheque; the app reads it and deposits the funds electronically." />
      </Section>
      <Takeaways items={['Sectors: m-commerce/banking, m-health, m-learning, LBS, transport/logistics, emergency, enterprise, entertainment/social, agriculture/government.', 'A USSD transfer: phone (tier 1) → USSD gateway & platform (tier 2) → accounts database (tier 3).', 'Always pair an application with its technology and its main challenge.']} />
    </>
  ),
}

export const CH2B: LessonDef[] = [challenges, technologies, applications]
void Rings; void Tile; void Hl; void Block; void Txt; void Link
