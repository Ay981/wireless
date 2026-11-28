import { useMemo, useState, type ReactNode } from 'react'
import { Block, Pill, Txt, type LessonDef, type Tone } from '../ui/stage'
import { Callout, Section, Seg, Table, Takeaways } from '../ui/kit'
import { pulse } from '../ui/scenes'
import { useProgress } from '../lib/progress'
import { seeded } from '../lib/math'
import { ALL } from './index'

const MOD = 'Mid-exam lab'

/* =========================================================================
   Blueprint: the outline mapped to lessons
   ========================================================================= */
export const BLUEPRINT: { ch: number; title: string; items: { sec: string; ids: string[] }[] }[] = [
  { ch: 1, title: 'Introduction', items: [
    { sec: '1.1 Introduction to wireless communication & mobile computing', ids: ['why', 'comm-model', 'history', 'mobile-ubiquitous-pervasive', 'reference-model'] },
    { sec: '1.2 Types of services', ids: ['services', 'service-types'] },
    { sec: '1.3 Wireless vs mobile', ids: ['wireless-vs-mobile'] },
    { sec: '1.4 Applications', ids: ['applications', 'app-scenarios', 'difficulties'] },
  ] },
  { ch: 2, title: 'Mobile computing', items: [
    { sec: '2.1 Fundamentals of mobile computing', ids: ['mc-fundamentals', 'mc-architecture'] },
    { sec: '2.2 Mobile devices and mobile OS', ids: ['mobile-devices', 'mobile-os'] },
    { sec: '2.3 Mobile computing issues and challenges', ids: ['mc-challenges'] },
    { sec: '2.4 Mobile computing technologies', ids: ['mc-technologies'] },
    { sec: '2.5 Mobile computing applications', ids: ['mc-applications'] },
  ] },
  { ch: 3, title: 'Wireless network principles', items: [
    { sec: '3.1 Wireless basics', ids: ['signal', 'guided', 'unguided', 'freq-bandwidth'] },
    { sec: '3.2 Frequency allocation and regulation', ids: ['spectrum', 'regulation'] },
    { sec: '3.3 Antennas', ids: ['antenna', 'antenna-length'] },
    { sec: '3.4 Signal propagation', ids: ['propagation', 'propagation-hard', 'inverse-square', 'relative-power', 'decibels', 'pathloss-workshop', 'ranges-fading'] },
    { sec: '3.5 Multiplexing', ids: ['multiplexing', 'spread-spectrum'] },
    { sec: '3.6 Modulation', ids: ['carrier', 'am', 'fm', 'pm', 'digital-modulation', 'ask', 'fsk', 'bpsk', 'qpsk', '8psk', 'qam', 'bits-per-symbol', 'advanced-modulation'] },
    { sec: '3.7 Media access control', ids: ['multiple-access', 'mac-why', 'aloha-csma', 'reservation-mac', 'cdma', 'gsm900', 'gsm-arithmetic', 'access-systems', 'cellular-reuse', 'generations'] },
    { sec: '3.8 Classifications of wireless networks', ids: ['network-classes', 'network-architectures'] },
  ] },
]

const chTone: Tone[] = ['slab', 'yellow', 'purple', 'blue']
const blueprint: LessonDef = {
  id: 'mid-blueprint', module: MOD, title: 'Mid-exam blueprint: Chapters 1–3 mapped to lessons', minutes: 6, level: 'Exam',
  lede: 'Every subsection of the official course outline for Chapters 1–3, with the lessons that cover it and your progress. Use it as your revision checklist.',
  chips: [{ label: 'Chapter', icon: 'book' }, { label: 'Subsections', icon: 'grid' }],
  legend: [{ color: '#2f8a43', label: 'done' }],
  learn: ['See exactly what the mid covers', 'Find the lesson for any outline subsection', 'Plan a revision order'],
  terms: [['Course outline', 'CoSc 4111 outline, Chapter 1 Introduction, Chapter 2 Mobile Computing, Chapter 3 Wireless Network Principles.']],
  steps: [
    { title: 'Chapter 1 · Introduction', tag: 'exam', vals: ['Ch 1', '4 subsections'], body: <><p>Definitions and distinctions: communication, wireless vs mobile, mobile/ubiquitous/pervasive, the five-layer reference model, the types of services (voice/data/multimedia and bearer/tele/supplementary), applications and location-dependent services.</p></>, changed: ['Mostly explain-type questions'] },
    { title: 'Chapter 2 · Mobile computing', tag: 'exam', vals: ['Ch 2', '5 subsections'], body: <><p>Definition, three components, four characteristics, tiered architecture and middleware, device classes and limitations, Android and iOS, the three groups of challenges with their fixes, technologies and applications.</p></>, changed: ['Lists and comparisons'] },
    { title: 'Chapter 3 · Wireless principles', tag: 'exam', vals: ['Ch 3', '8 subsections'], body: <><p>The calculation chapter: f = c/λ, antenna lengths, inverse-square and dB, path-loss exponent and Doppler, modulation bit rates, Aloha throughput, GSM arithmetic, reuse distance, CDMA decoding. Plus regulation, multiplexing, spread spectrum, MAC problems and network classifications.</p></>, changed: ['Calculations and mechanisms'] },
    { title: 'How to revise', tag: 'solution', vals: ['all', '17 subsections'], body: <><p><strong>1.</strong> Tick off the checklist below. <strong>2.</strong> Read the comparison cheat sheet. <strong>3.</strong> Write answers in the question bank before reading the models. <strong>4.</strong> Sit the mock exam twice. <strong>5.</strong> Redo the calculation drills you got wrong.</p></>, changed: ['A five-step plan'] },
  ],
  scene: ({ step, t }) => (
    <g>
      {BLUEPRINT.map((c, i) => {
        const x = -190 + i * 190
        const on = step === i || step === 3
        return (
          <g key={c.ch} opacity={on ? 1 : 0.35}>
            <Block x={x} y={-20} a={50} h={20 + c.items.length * 6} tone={chTone[c.ch]} icon="book" iconSize={22} pulse={step === i ? pulse(t) : 0} />
            <Txt x={x} y={60 + c.items.length * 6} size={11.5} w={800}>Chapter {c.ch}</Txt>
            <Txt x={x} y={76 + c.items.length * 6} size={10} w={700}>{c.title}</Txt>
          </g>
        )
      })}
      {step < 3 && <g>{BLUEPRINT[step].items.map((it, k) => <Pill key={it.sec} x={k % 2 ? 140 : -140} y={-150 + Math.floor(k / 2) * 26} text={it.sec.length > 40 ? it.sec.slice(0, 39) + '…' : it.sec} size={9} tone="info" />)}</g>}
      {step === 3 && <Pill x={0} y={-140} text="checklist → cheat sheet → question bank → mock exam → drills" size={10.5} tone="warn" />}
    </g>
  ),
  Extras: () => {
    const prog = useProgress()
    const title = (id: string) => ALL.find((l) => l.id === id)?.title ?? id
    return (
      <>
        {BLUEPRINT.map((c) => {
          const ids = c.items.flatMap((i) => i.ids)
          const d = ids.filter((id) => prog.get(id).done).length
          return (
            <Section key={c.ch} kind="worked" n={c.ch} title={`Chapter ${c.ch} · ${c.title} (${d}/${ids.length} done)`}>
              <div className="progress" style={{ margin: '0 0 10px' }}><i style={{ width: `${(d / ids.length) * 100}%` }} /></div>
              <Table head={['Outline subsection', 'Lessons']} rows={c.items.map((it) => [it.sec, <ul key={it.sec} style={{ margin: 0 }}>{it.ids.map((id) => <li key={id}><a href={'#/lesson/' + id} style={{ color: 'var(--ink)' }}>{prog.get(id).done ? '✓ ' : '○ '}{title(id)}</a></li>)}</ul>])} />
            </Section>
          )
        })}
        <Callout kind="note">Chapter 4 (WLANs) and later chapters are not on the mid. The course outline also lists Chapters 4–7 for the final.</Callout>
        <Takeaways items={['Ch 1: definitions, services, wireless vs mobile, applications.', 'Ch 2: components, characteristics, architecture, devices & OS, challenges, technologies, applications.', 'Ch 3: basics, regulation, antennas, propagation, multiplexing, modulation, MAC, classifications. Most calculations are here.']} />
      </>
    )
  },
}

/* =========================================================================
   Comparison cheat sheet
   ========================================================================= */
const COMPARE: { ch: number; t: string; head: string[]; rows: string[][] }[] = [
  { ch: 1, t: 'Wireless vs mobile', head: ['', 'Wireless', 'Mobile'], rows: [['Describes', 'The medium (no cable)', 'The endpoint (moves, stays reachable)'], ['Problems', 'Fading, interference, shared spectrum', 'Handover, address change, location'], ['Wireless only', 'Fixed microwave link', '—'], ['Mobile only', '—', 'Laptop re-plugged in another room'], ['Both', 'Phone call in a moving car', 'Phone call in a moving car']] },
  { ch: 1, t: 'Mobile vs ubiquitous vs pervasive', head: ['', 'Mobile', 'Ubiquitous', 'Pervasive'], rows: [['Idea', 'Computing on mobile devices + servers', 'Computing in everyday objects', 'ICT everywhere, for everyone, always'], ['Scope', 'Narrowest', 'Wider', 'Widest, often invisible']] },
  { ch: 1, t: 'Bearer vs tele vs supplementary', head: ['', 'Bearer', 'Tele', 'Supplementary'], rows: [['What', 'Bits between interfaces', 'Complete end-to-end service', 'Modifies another service'], ['Layers', '1–3', '1–7', '—'], ['Examples', '9.6 kbit/s data', 'Telephony, 112, SMS, fax', 'CLIP, forwarding, waiting, multiparty']] },
  { ch: 1, t: 'Transparent vs non-transparent bearer', head: ['', 'Transparent', 'Non-transparent'], rows: [['Protocols', 'Physical layer + FEC', 'Adds RLP (layer 2) with ARQ'], ['Delay / rate', 'Constant', 'Variable'], ['Errors', 'Residual errors remain', 'Nearly error-free']] },
  { ch: 1, t: 'Voice vs data vs multimedia', head: ['', 'Voice', 'Data', 'Multimedia'], rows: [['Delay', 'Tight (tens of ms)', 'Tolerant', 'Bound (live) or buffered'], ['Loss', 'Some tolerated', 'None (retransmit)', 'Concealed (live) / repaired'], ['Rate', 'Low, steady', 'Bursty', 'High']] },
  { ch: 2, t: 'Nomadic vs mobile computing', head: ['', 'Nomadic', 'Mobile'], rows: [['Use while moving?', 'No', 'Yes'], ['Needs', 'Re-connection', 'Handover, roaming, location management'], ['Example', 'Laptop in hotel A, then hotel B', 'Navigation in a taxi']] },
  { ch: 2, t: '2-tier vs 3-tier', head: ['', '2-tier', '3-tier'], rows: [['Structure', 'Client ↔ server', 'Presentation ↔ application/middleware ↔ data'], ['Device work', 'More (fat client)', 'Less (thin client)'], ['Radio traffic', 'Every query crosses it', 'Reduced, compressed, synchronised']] },
  { ch: 2, t: 'Android vs iOS', head: ['', 'Android', 'iOS'], rows: [['Licence', 'Open source (Google)', 'Closed (Apple)'], ['Kernel', 'Linux', 'XNU'], ['Layers', 'Kernel, HAL, libs + ART, framework, apps', 'Core OS, Core Services, Media, Cocoa Touch'], ['Languages', 'Kotlin, Java', 'Swift, Objective-C']] },
  { ch: 2, t: 'Challenge groups', head: ['Group', 'Problems', 'Fixes'], rows: [['Wireless', 'Disconnection, low/variable bandwidth, errors, heterogeneity, security', 'Hoarding, caching, compression, adaptation, FEC/ARQ, encryption'], ['Mobility', 'Address migration, location-dependent info, migrating locality, handover', 'Mobile IP, location management'], ['Portability', 'Low power, risks to data, small UI, small storage', 'Sleep, DVFS, offloading, remote wipe']] },
  { ch: 3, t: 'Guided vs unguided media', head: ['', 'Guided', 'Unguided'], rows: [['Medium', 'Twisted pair, coax, fibre', 'Air / free space'], ['Direction', 'Along the cable', 'Radiated; antennas'], ['Pros', 'Low noise, secure, high rate', 'Mobility, coverage, no cabling'], ['Cons', 'Fixed, costly to lay', 'Fading, interference, regulation']] },
  { ch: 3, t: 'Licensed vs licence-free spectrum', head: ['', 'Licensed', 'Licence-free (ISM)'], rows: [['Access', 'Exclusive, paid', 'Anyone within power limits'], ['Interference', 'Protected', 'Shared, unprotected'], ['Examples', 'GSM, LTE, 5G, broadcast', 'Wi-Fi, Bluetooth, ZigBee (2.4 GHz)']] },
  { ch: 3, t: 'Propagation mechanisms', head: ['Mechanism', 'When', 'Example'], rows: [['Reflection', 'Obstacle ≫ λ', 'Building, ground'], ['Diffraction', 'Edge ≈ λ', 'Rooftop, hill edge'], ['Scattering', 'Object ≤ λ', 'Leaves, lamp posts, signs'], ['Refraction', 'Change of medium density', 'Atmosphere bends the wave']] },
  { ch: 3, t: 'Short-term vs long-term fading', head: ['', 'Short-term (fast)', 'Long-term (slow)'], rows: [['Cause', 'Multipath phases', 'Distance, shadowing'], ['Scale', 'Fractions of λ', 'Tens of metres'], ['Fix', 'Diversity, FEC, interleaving', 'Power control']] },
  { ch: 3, t: 'SDM, FDM, TDM, CDM', head: ['', 'Guard space', 'Pro', 'Con'], rows: [['SDM', 'Distance', 'Simple, reuse', 'Fails in shared space'], ['FDM', 'Guard band', 'No coordination', 'Wastes bandwidth'], ['TDM', 'Guard time', 'Flexible throughput', 'Needs sync'], ['CDM', 'Orthogonality', 'Efficient, secure', 'Complex, power control']] },
  { ch: 3, t: 'DSSS vs FHSS', head: ['', 'DSSS', 'FHSS'], rows: [['How', 'XOR with chips', 'Hop the carrier'], ['Pro', 'Robust, multipath (RAKE)', 'Simple, small band at a time'], ['Con', 'Complex, tight sync', 'Less robust, easier to detect'], ['Used', '802.11b, UMTS, GPS', 'Bluetooth, GSM option']] },
  { ch: 3, t: 'AM vs FM vs PM', head: ['', 'AM', 'FM', 'PM'], rows: [['Varies', 'Amplitude', 'Frequency', 'Phase'], ['Bandwidth', 'B = 2f_m', 'B ≈ 2(Δf + f_m)', 'Similar to FM'], ['Noise', 'Sensitive', 'Robust', 'Robust']] },
  { ch: 3, t: 'Digital schemes', head: ['Scheme', 'Varies', 'Bits/symbol'], rows: [['ASK', 'Amplitude', '1'], ['FSK', 'Frequency', '1'], ['BPSK', 'Phase (2)', '1'], ['QPSK', 'Phase (4)', '2'], ['8-PSK', 'Phase (8)', '3'], ['16-QAM', 'Amplitude + phase', '4'], ['64-QAM', 'Amplitude + phase', '6']] },
  { ch: 3, t: 'Pure vs slotted Aloha', head: ['', 'Pure', 'Slotted'], rows: [['Send', 'Any time', 'At slot start'], ['Vulnerable', '2T', 'T'], ['S', 'G e^(−2G)', 'G e^(−G)'], ['Max', '18.4 % at G = 0.5', '36.8 % at G = 1']] },
  { ch: 3, t: 'Hidden vs exposed terminal', head: ['', 'Hidden', 'Exposed'], rows: [['Situation', 'A and C cannot hear each other; both send to B', 'C hears B (→A) and defers to send to D'], ['Effect', 'Collision at B', 'Wasted capacity'], ['Fix', 'CTS silences C', 'C hears RTS, not CTS → may send']] },
  { ch: 3, t: 'SDMA vs TDMA vs FDMA vs CDMA', head: ['', 'SDMA', 'TDMA', 'FDMA', 'CDMA'], rows: [['Separation', 'Cells, antennas', 'Time sync', 'Frequency filters', 'Codes'], ['Pro', 'Simple', 'Digital, flexible', 'Simple, robust', 'Flexible, soft handover'], ['Con', 'Inflexible', 'Sync, guard space', 'Inflexible, scarce frequencies', 'Complex, power control']] },
  { ch: 3, t: 'Infrastructure vs ad hoc', head: ['', 'Infrastructure', 'Ad hoc'], rows: [['Talks via', 'AP / base station', 'Directly, multi-hop'], ['Pro', 'Simple clients, QoS possible', 'No planning, robust'], ['Con', 'Planning, cost, single point', 'Complex nodes, security']] },
  { ch: 3, t: 'Coverage classes', head: ['Class', 'Range', 'Standard'], rows: [['WBAN', '≈ 2 m', '802.15.6'], ['WPAN', '≈ 10 m', '802.15 (Bluetooth, ZigBee)'], ['WLAN', '≈ 100 m', '802.11'], ['WMAN', '≈ 50 km', '802.16 (WiMAX)'], ['WWAN', 'country', '3GPP (GSM … 5G)'], ['Satellite', 'global', 'Iridium, VSAT']] },
]
const compare: LessonDef = {
  id: 'compare-tables', module: MOD, title: 'Compare and contrast: every comparison table for Chapters 1–3', minutes: 20, level: 'Exam',
  lede: 'The course outline asks you to “compare and contrast”. Here are all the comparisons in one place, short enough to rebuild from memory the night before.',
  chips: [{ label: 'Chapter', icon: 'book' }, { label: 'Tables', icon: 'grid' }],
  legend: [{ color: '#e3ae3c', label: 'exam focus' }],
  learn: ['Rebuild each comparison table from memory', 'Use the table structure for “compare X and Y” answers'],
  terms: [['Compare and contrast', 'Give similarities and differences on the same criteria, ideally as a table.']],
  steps: [1, 2, 3].map((c) => ({ title: `Chapter ${c}`, tag: 'exam' as const, vals: [`Ch ${c}`, `${COMPARE.filter((x) => x.ch === c).length} tables`], body: <><p>{COMPARE.filter((x) => x.ch === c).map((x) => x.t).join(' · ')}</p></>, changed: [`${COMPARE.filter((x) => x.ch === c).length} comparisons`] })),
  scene: ({ step, t }) => {
    const list = COMPARE.filter((x) => x.ch === step + 1)
    return (
      <g>
        {list.map((x, i) => {
          const col = i % 3, row = Math.floor(i / 3)
          return <Pill key={x.t} x={-185 + col * 185} y={-130 + row * 34} text={x.t.length > 26 ? x.t.slice(0, 25) + '…' : x.t} size={9.5} tone={Math.floor(t) % list.length === i ? 'warn' : 'info'} />
        })}
      </g>
    )
  },
  Extras: () => {
    const [ch, setCh] = useState(0)
    return (
      <>
        <Section kind="formula" n="2" title="The tables">
          <Seg value={ch} onChange={setCh} options={[{ v: 0, label: 'All' }, { v: 1, label: 'Chapter 1' }, { v: 2, label: 'Chapter 2' }, { v: 3, label: 'Chapter 3' }]} />
          {COMPARE.filter((x) => !ch || x.ch === ch).map((x) => (
            <div key={x.t} style={{ marginTop: 16 }}>
              <h3 style={{ fontSize: 13.5, marginBottom: 6 }}>{x.t} <span className="chip">Ch {x.ch}</span></h3>
              <Table head={x.head} rows={x.rows} />
            </div>
          ))}
        </Section>
        <Callout kind="exam">For any “compare” question: draw a table, use the same criteria for both sides (what it is, how it works, advantages, disadvantages, example), and add one sentence of conclusion.</Callout>
      </>
    )
  },
}

/* =========================================================================
   Short-answer question bank
   ========================================================================= */
function Attempt({ q, model, tag }: { q: ReactNode; model: ReactNode; tag: string }) {
  const [txt, setTxt] = useState('')
  const [show, setShow] = useState(false)
  return (
    <div className="quiz">
      <div className="quiz__tag">{tag}</div>
      <div className="quiz__q">{q}</div>
      <textarea aria-label="Your attempt" value={txt} onChange={(e) => setTxt(e.target.value)} placeholder="Write your answer first (not saved or sent anywhere)…" rows={3}
        style={{ width: '100%', background: 'var(--paper-2)', border: '1.4px solid var(--ink)', borderRadius: 8, padding: 8, font: 'inherit', resize: 'vertical' }} />
      <div style={{ marginTop: 8 }}><button className="btn-pop" onClick={() => setShow((s) => !s)}>{show ? 'Hide' : 'Show'} model answer</button></div>
      {show && <div className="fb ok" style={{ marginTop: 10 }}>{model}</div>}
    </div>
  )
}
const SA: { ch: number; m: string; q: string; a: ReactNode; link: string }[] = [
  { ch: 1, m: '3', q: 'Differentiate wireless communication from mobility. Give one example of a system that is wireless but not mobile, and one that is mobile but not wireless.', link: 'wireless-vs-mobile', a: <><p>Wireless describes the <strong>medium</strong>: information travels as electromagnetic waves without a cable. Mobility describes the <strong>endpoint</strong>: the user or device changes location and stays reachable.</p><p>Wireless, not mobile: a fixed microwave link between two buildings. Mobile, not wireless: a laptop carried to another room and plugged into Ethernet there.</p></> },
  { ch: 1, m: '3', q: 'Define mobile, ubiquitous and pervasive computing.', link: 'mobile-ubiquitous-pervasive', a: <><p><strong>Mobile</strong>: computation on a mobile device with distributed servers that connect and synchronise through mobile protocols. <strong>Ubiquitous</strong>: computing blended into everyday objects (smart home, wearables). <strong>Pervasive</strong>: ICT everywhere, by everyone, at all times, often invisible and context-aware; the broadest of the three.</p></> },
  { ch: 1, m: '5', q: 'Using the simplified reference model, explain the wireless and mobility issues at each layer.', link: 'reference-model', a: <><p>Physical: frequency selection, carrier generation, signal detection, modulation, encryption. Data link: medium access, multiplexing, error correction, synchronisation. Network: addressing, routing, device location, handover. Transport: end-to-end connection, QoS, flow/congestion control (TCP misreads radio loss). Application: service location, multimedia, adaptive applications, web on small devices. End systems run all five layers; base stations only the lower three.</p></> },
  { ch: 1, m: '4', q: 'Explain bearer, tele and supplementary services, with two examples of each.', link: 'service-types', a: <><p><strong>Bearer</strong>: transfer data between user–network interfaces, layers 1–3 (async/sync data at 2.4–9.6 kbit/s; packet data). Transparent (FEC only, constant delay) or non-transparent (RLP/ARQ, error-free, variable delay). <strong>Tele</strong>: complete end-to-end services, layers 1–7 (telephony, emergency 112, SMS, fax). <strong>Supplementary</strong>: modify the others, cannot stand alone (CLIP/CLIR, call forwarding, call waiting, multiparty, barring).</p></> },
  { ch: 1, m: '3', q: 'Compare voice, data and multimedia services in terms of delay, loss and data rate.', link: 'services', a: <><p>Voice: tight delay, tolerates some loss, low steady rate. Data: tolerant of delay, no loss (retransmission), bursty rate. Multimedia: high rate; live needs a delay bound and conceals loss, on-demand uses a buffer.</p></> },
  { ch: 1, m: '3', q: 'List and explain the location-dependent services.', link: 'app-scenarios', a: <><p>Follow-on (calls and desktop follow you), location aware (discover what is here, e.g. the lobby printer), privacy (control who knows your location), information (pull: you ask; push: offers sent to you), support (caches and state follow the device).</p></> },
  { ch: 1, m: '2', q: 'Name the five boxes of the communication model and what happens at each in a phone call.', link: 'comm-model', a: <><p>Source (voice, acoustic) → transmitter (microphone, digitise, encode, modulate) → channel (radio + network; noise, attenuation, interference) → receiver (demodulate, decode) → destination (speaker, listener).</p></> },
  { ch: 2, m: '3', q: 'Define mobile computing and explain its three components.', link: 'mc-fundamentals', a: <><p>Computation on a mobile device where distributed servers participate, connect and synchronise through mobile communication protocols. Components: <strong>mobile communication</strong> (infrastructure, protocols, networks), <strong>mobile hardware</strong> (devices), <strong>mobile software</strong> (OS and apps).</p></> },
  { ch: 2, m: '2', q: 'List the four characteristics of mobile computing.', link: 'mc-fundamentals', a: <><p>Portability, connectivity, social interactivity, individuality.</p></> },
  { ch: 2, m: '4', q: 'Explain the three-tier architecture of a mobile computing system and why it suits mobile devices.', link: 'mc-architecture', a: <><p>Tier 1 presentation on the device (UI, local copies); tier 2 application/middleware (business logic, synchronisation server, protocol conversion, compression); tier 3 data (enterprise database). The device stays light and saves energy, less data crosses the radio link, logic changes centrally, and the database is protected. N-tier: tiers = 2 + in-between servers.</p></> },
  { ch: 2, m: '4', q: 'Discuss the challenges of mobile computing under three headings, with a solution for each.', link: 'mc-challenges', a: <><p><strong>Wireless</strong>: disconnection (hoarding, disconnected operation), low and variable bandwidth (compression, caching, adaptive fidelity), high errors (FEC, ARQ), heterogeneity, security (encryption). <strong>Mobility</strong>: address migration (Mobile IP), location-dependent information, migrating locality (location management, edge servers). <strong>Portability</strong>: low power (sleep, DVFS, offloading), risks to data (encryption, remote wipe, backup), small UI, small storage.</p></> },
  { ch: 2, m: '3', q: 'What is disconnected operation? Describe its three states.', link: 'mc-challenges', a: <><p>Working on local data while disconnected. <strong>Hoarding</strong>: fill the cache while connected. <strong>Emulation</strong>: act on the local copy and log updates while disconnected. <strong>Reintegration</strong>: send updates back and resolve conflicts on reconnection.</p></> },
  { ch: 2, m: '4', q: 'Describe the Android architecture and compare Android with iOS.', link: 'mobile-os', a: <><p>Android: Linux kernel → HAL → native libraries + ART → Java API framework → apps. iOS: Core OS (XNU) → Core Services → Media → Cocoa Touch. Android is open source on many vendors’ hardware (Kotlin/Java, ART); iOS is closed on Apple hardware (Swift/Objective-C, native AOT).</p></> },
  { ch: 2, m: '3', q: 'Explain three limitations of mobile devices.', link: 'mobile-devices', a: <><p>Energy (battery grows slowly; radio transmission is costly), hardware (limited memory and storage, small screen and keyboard), quality and security of service (limited range, patchy connectivity, eavesdropping, theft).</p></> },
  { ch: 3, m: '2', q: 'Compute the frequency for λ = 0.33 m, and the half-wave and quarter-wave antenna lengths at 1800 MHz.', link: 'antenna-length', a: <><p>f = 300/0.33 ≈ 909 MHz. At 1800 MHz: λ = 0.167 m, λ/2 = 8.3 cm, λ/4 = 4.2 cm.</p></> },
  { ch: 3, m: '3', q: 'Explain why spectrum is regulated; name the ITU-R regions and contrast licensed with licence-free bands.', link: 'regulation', a: <><p>Spectrum is scarce; same frequency + same place = interference; waves cross borders. ITU-R plans worldwide: Region 1 Europe/Africa/Middle East, Region 2 Americas, Region 3 Asia-Pacific; the WRC revises allocations; national regulators (FCC, ECA) apply them. Licensed: exclusive, paid, protected (cellular). Licence-free ISM (2.4 GHz): anyone within power limits, shared (Wi-Fi, Bluetooth).</p></> },
  { ch: 3, m: '3', q: 'Distinguish transmission, detection and interference range.', link: 'ranges-fading', a: <><p>Transmission: error rate low enough to communicate. Detection: signal distinguishable from noise but too many errors. Interference: cannot be detected but adds to the noise and disturbs other transmissions.</p></> },
  { ch: 3, m: '3', q: 'Explain multipath propagation, delay spread and ISI, and give two countermeasures.', link: 'ranges-fading', a: <><p>Copies travel different paths and arrive at different times; the spread (≈ 3 µs in cities) smears symbols into their neighbours (ISI) when comparable to the symbol time. Countermeasures: equaliser with training sequence, guard times, OFDM with cyclic prefix, RAKE receivers.</p></> },
  { ch: 3, m: '3', q: 'Received power is 80 mW at 1 km. Find it at 4 km and the change in dB.', link: 'relative-power', a: <><p>P₂ = 80 × (1/4)² = 5 mW. ΔP = 10 log(5/80) = −12 dB.</p></> },
  { ch: 3, m: '4', q: 'Explain SDM, FDM, TDM and CDM with their guard spaces, advantages and disadvantages.', link: 'multiplexing', a: <><p>SDM: separate space, guard = distance. FDM: own frequency band, guard bands; no coordination but wastes bandwidth. TDM: whole band per slot, guard times; flexible but needs sync. CDM: same band and time, separated by codes; guard = orthogonality; efficient and secure but complex receivers and power control.</p></> },
  { ch: 3, m: '3', q: 'Explain DSSS with an example and compare it with FHSS.', link: 'spread-spectrum', a: <><p>XOR each bit with a chipping sequence (0110101: 0 → 0110101, 1 → 1001010); s = t_b/t_c. Receiver correlates and decides. DSSS: robust, multipath via RAKE, complex, tight sync. FHSS: hop by pseudo-random sequence (slow/fast hopping), simpler, less robust.</p></> },
  { ch: 3, m: '2', q: 'Compute the bit rate of 64-QAM at 15 ksym/s.', link: 'bits-per-symbol', a: <><p>k = log₂64 = 6; R_b = 15 × 6 = 90 kbit/s.</p></> },
  { ch: 3, m: '4', q: 'Explain the hidden and exposed terminal problems and how MACA solves them.', link: 'reservation-mac', a: <><p>Hidden: A and C cannot hear each other, both send to B → collision at B. Exposed: C hears B sending to A and wrongly defers from sending to D. MACA: RTS from sender, CTS from receiver with the length. C hears B’s CTS and stays quiet (hidden solved). If C hears an RTS but no CTS, it may send (exposed solved).</p></> },
  { ch: 3, m: '3', q: 'Compare pure and slotted Aloha and give their maximum throughputs.', link: 'aloha-csma', a: <><p>Pure: send any time, vulnerable 2T, S = G e^(−2G), max 18.4 % at G = 0.5. Slotted: send at slot start, vulnerable T, S = G e^(−G), max 36.8 % at G = 1; needs synchronisation.</p></> },
  { ch: 3, m: '4', q: 'Using Ak = 010011 and Bk = 110101, show how a receiver separates A’s bit 1 and B’s bit 0 in CDMA.', link: 'cdma', a: <><p>Ak = (−1,+1,−1,−1,+1,+1), Bk = (+1,+1,−1,+1,−1,+1); Ak·Bk = 0. As = Ak, Bs = −Bk; C = (−2,0,0,−2,+2,0). C·Ak = +6 → 1; C·Bk = −6 → 0. Needs power control (near/far).</p></> },
  { ch: 3, m: '3', q: 'Explain why GSM has 124 channels, not 125, and compute the frame duration.', link: 'gsm-arithmetic', a: <><p>25 MHz / 200 kHz = 125; one is a guard channel → 124. Frame = 8 × 577 µs ≈ 4.615 ms (≈ 217 frames/s).</p></> },
  { ch: 3, m: '2', q: 'Find the reuse distance for R = 2 km and N = 7.', link: 'cellular-reuse', a: <><p>D = R√(3N) = 2√21 ≈ 9.17 km.</p></> },
  { ch: 3, m: '3', q: 'Classify wireless networks by coverage and by infrastructure.', link: 'network-classes', a: <><p>Coverage: WBAN (~2 m) &lt; WPAN (~10 m, 802.15) &lt; WLAN (~100 m, 802.11) &lt; WMAN (~50 km, 802.16) &lt; WWAN (cellular) &lt; satellite. Infrastructure: infrastructure-based (AP/base station) vs ad hoc (MANET, mesh, WSN, VANET).</p></> },
]
const questions: LessonDef = {
  id: 'mid-short-answers', module: MOD, title: 'Question bank: short-answer questions with model answers', minutes: 45, level: 'Exam',
  lede: 'Twenty-eight exam-style questions across Chapters 1–3, with mark-scheme style model answers. Write yours first, then compare.',
  chips: [{ label: 'Chapter', icon: 'book' }, { label: 'Questions', icon: 'grid' }],
  legend: [{ color: '#2f8a43', label: 'model answer' }],
  learn: ['Practise writing concise, structured answers', 'See what earns the marks', 'Jump back to the lesson for any weak spot'],
  terms: [['Model answer', 'A concise answer with the points that earn marks.']],
  steps: [1, 2, 3].map((c) => ({ title: `Chapter ${c} questions`, tag: 'exam' as const, vals: [`Ch ${c}`, `${SA.filter((x) => x.ch === c).length} questions`], body: <><p>{SA.filter((x) => x.ch === c).length} questions. Typical verbs: {c === 3 ? 'compute, explain, compare' : 'define, explain, list, compare'}.</p></>, changed: [`Chapter ${c}`] })),
  scene: ({ step, t }) => (
    <g>
      {SA.filter((x) => x.ch === step + 1).map((x, i, arr) => {
        const col = i % 4, row = Math.floor(i / 4)
        const on = Math.floor(t * 1.2) % arr.length === i
        return <g key={i} opacity={on ? 1 : 0.5}><Block x={-210 + col * 140} y={-110 + row * 70} a={30} h={10} tone={on ? 'yellow' : 'slab'} label={'Q' + (i + 1)} pulse={on ? pulse(t) : 0} /></g>
      })}
    </g>
  ),
  Extras: () => {
    const [ch, setCh] = useState(0)
    return (
      <Section kind="worked" n="2" title="Attempt, then compare">
        <Seg value={ch} onChange={setCh} options={[{ v: 0, label: 'All' }, { v: 1, label: 'Chapter 1' }, { v: 2, label: 'Chapter 2' }, { v: 3, label: 'Chapter 3' }]} />
        <div style={{ marginTop: 12 }}>
          {SA.filter((x) => !ch || x.ch === ch).map((x, i) => (
            <Attempt key={x.q} tag={`Ch ${x.ch} · ${x.m} marks · Q${i + 1}`} q={<>{x.q} <a href={'#/lesson/' + x.link} style={{ fontSize: 12, color: 'var(--muted)' }}>(lesson)</a></>} model={x.a} />
          ))}
        </div>
      </Section>
    )
  },
}

/* =========================================================================
   Mock exam
   ========================================================================= */
const BANK: { ch: number; q: string; o: string[]; a: number; why: string }[] = [
  { ch: 1, q: 'A fixed microwave link between two buildings is…', o: ['Wireless and mobile', 'Wireless but not mobile', 'Mobile but not wireless', 'Neither'], a: 1, why: 'Radio medium, no movement.' },
  { ch: 1, q: 'Which box of the communication model modulates the signal?', o: ['Source', 'Transmitter', 'Channel', 'Receiver'], a: 1, why: 'The transmitter encodes and modulates; the receiver demodulates.' },
  { ch: 1, q: 'Which is the broadest concept?', o: ['Mobile computing', 'Ubiquitous computing', 'Pervasive computing', 'Nomadic computing'], a: 2, why: 'Pervasive: ICT everywhere, by everyone, at all times.' },
  { ch: 1, q: 'Call forwarding in GSM is a…', o: ['Bearer service', 'Teleservice', 'Supplementary service', 'Physical-layer function'], a: 2, why: 'It modifies a teleservice and cannot stand alone.' },
  { ch: 1, q: 'A non-transparent bearer service uses…', o: ['FEC only', 'RLP with ARQ on top of FEC', 'No error control', 'Only layer 7'], a: 1, why: 'Error-free but variable delay.' },
  { ch: 1, q: 'In Schiller’s reference model, a base station implements…', o: ['All five layers', 'Physical, data link, network', 'Only physical', 'Transport and application'], a: 1, why: 'Intermediate systems need only the lower three layers.' },
  { ch: 1, q: 'Which service has the tightest delay requirement?', o: ['E-mail', 'File download', 'Voice call', 'Video on demand'], a: 2, why: 'Conversational voice needs delays of tens of milliseconds.' },
  { ch: 1, q: '“The restaurant nearby has an offer” appearing unasked is a…', o: ['Pull service', 'Push service', 'Follow-on service', 'Support service'], a: 1, why: 'Sent without a request: push.' },
  { ch: 1, q: 'Who first demonstrated electromagnetic waves experimentally?', o: ['Maxwell', 'Hertz', 'Marconi', 'Faraday'], a: 1, why: 'Hertz, 1886.' },
  { ch: 1, q: 'Handover means…', o: ['Using another operator abroad', 'Moving an active session to a new base station', 'Encrypting a call', 'Switching off the radio'], a: 1, why: 'Roaming is service in another network; handover keeps an active session across cells.' },
  { ch: 2, q: 'The three components of mobile computing are…', o: ['Source, channel, receiver', 'Communication, hardware, software', 'Physical, MAC, network', 'Client, server, database'], a: 1, why: 'Mobile communication, mobile hardware, mobile software.' },
  { ch: 2, q: 'Which is NOT one of the four characteristics of mobile computing?', o: ['Portability', 'Connectivity', 'Individuality', 'Centralisation'], a: 3, why: 'P-C-S-I: portability, connectivity, social interactivity, individuality.' },
  { ch: 2, q: 'In a 3-tier architecture, the synchronisation server sits in…', o: ['Tier 1', 'Tier 2', 'Tier 3', 'The base station'], a: 1, why: 'The application/middleware tier.' },
  { ch: 2, q: 'A client, a presentation server, an application server and a database. Number of tiers?', o: ['2', '3', '4', '5'], a: 2, why: 'Tiers = 2 + 2 in-between servers = 4.' },
  { ch: 2, q: 'Address migration is a challenge of…', o: ['Portability', 'Mobility', 'Wireless communication', 'Regulation'], a: 1, why: 'Moving devices change their point of attachment.' },
  { ch: 2, q: 'Hoarding, emulation and reintegration describe…', o: ['Handover', 'Disconnected operation', 'Power control', 'Bluetooth pairing'], a: 1, why: 'The three states of disconnected operation (Coda).' },
  { ch: 2, q: 'Directly above the Linux kernel in Android is…', o: ['ART', 'Hardware abstraction layer', 'Java API framework', 'Cocoa Touch'], a: 1, why: 'Kernel → HAL → native libraries + ART → framework → apps.' },
  { ch: 2, q: 'Why do mobile OSs kill background apps instead of swapping?', o: ['Swap is illegal', 'Flash wears out and swapping costs energy', 'Apps never use RAM', 'To save screen space'], a: 1, why: 'Flash endurance and battery.' },
  { ch: 2, q: 'Which device can only receive short messages?', o: ['PDA', 'Pager', 'Laptop', 'Smartphone'], a: 1, why: 'Pagers are receive-only.' },
  { ch: 2, q: 'The SIM card is a…', o: ['Smart label', 'Smartcard', 'Smart token', 'Set-top box'], a: 1, why: 'A smartcard with processor and memory.' },
  { ch: 2, q: 'Mobile money on feature phones without data usually runs over…', o: ['WAP', 'USSD', 'LTE', 'NFC'], a: 1, why: 'USSD uses GSM signalling, no internet needed.' },
  { ch: 2, q: 'Which radio technology has the shortest range?', o: ['NFC', 'Bluetooth', 'Wi-Fi', 'ZigBee'], a: 0, why: 'A few centimetres.' },
  { ch: 3, q: 'A wavelength of 12.5 cm corresponds to…', o: ['240 MHz', '900 MHz', '2.4 GHz', '24 GHz'], a: 2, why: 'f = 300/0.125 = 2400 MHz.' },
  { ch: 3, q: 'Which body plans frequencies worldwide?', o: ['IEEE', 'ITU-R', 'ETSI', 'FCC'], a: 1, why: 'The ITU Radiocommunication Sector.' },
  { ch: 3, q: 'Ethiopia belongs to ITU Region…', o: ['1', '2', '3', 'none'], a: 0, why: 'Region 1: Europe, Africa, Middle East.' },
  { ch: 3, q: 'Wi-Fi at 2.4 GHz uses…', o: ['Licensed spectrum', 'The licence-free ISM band', 'Military spectrum', 'Infrared only'], a: 1, why: '2.400–2.4835 GHz ISM.' },
  { ch: 3, q: 'Doubling distance in free space changes received power by…', o: ['−3 dB', '−6 dB', '−12 dB', '+6 dB'], a: 1, why: '1/4 of the power.' },
  { ch: 3, q: 'With path-loss exponent n = 4, doubling distance costs…', o: ['6 dB', '9 dB', '12 dB', '24 dB'], a: 2, why: '3n dB = 12 dB.' },
  { ch: 3, q: 'An obstacle much smaller than λ mainly causes…', o: ['Reflection', 'Scattering', 'Shadowing', 'Refraction'], a: 1, why: 'Small objects scatter.' },
  { ch: 3, q: 'Long-term fading is usually compensated by…', o: ['Equalisers', 'Power control', 'Interleaving', 'Shorter symbols'], a: 1, why: 'Slow changes in average power.' },
  { ch: 3, q: 'In CDM the guard space is…', o: ['Distance', 'A guard band', 'A guard time', 'Code orthogonality'], a: 3, why: 'Orthogonal codes separate channels.' },
  { ch: 3, q: 'Several hops per bit is…', o: ['Slow hopping', 'Fast hopping', 'DSSS', 'TDM'], a: 1, why: 'Fast hopping.' },
  { ch: 3, q: '802.11 DSSS spreads with…', o: ['A 7-chip m-sequence', 'The 11-chip Barker code', 'Walsh codes of length 64', 'No code'], a: 1, why: '11 chips per symbol: 11 Mchip/s.' },
  { ch: 3, q: 'QPSK at 1 Msym/s gives…', o: ['1 Mbit/s', '2 Mbit/s', '3 Mbit/s', '4 Mbit/s'], a: 1, why: '2 bits per symbol.' },
  { ch: 3, q: 'GSM uses which modulation?', o: ['QAM', 'GMSK', 'OFDM', 'ASK'], a: 1, why: 'Gaussian MSK, 270.833 kbit/s in 200 kHz.' },
  { ch: 3, q: 'Maximum throughput of slotted Aloha?', o: ['18.4 %', '36.8 %', '50 %', '80 %'], a: 1, why: '1/e at G = 1.' },
  { ch: 3, q: 'A and C cannot hear each other and both send to B. This is…', o: ['Exposed terminal', 'Hidden terminal', 'Near/far', 'Capture'], a: 1, why: 'Collision at B undetectable by A or C.' },
  { ch: 3, q: 'Which MAC scheme uses a busy tone on the downlink?', o: ['DAMA', 'PRMA', 'ISMA', 'MACA'], a: 2, why: 'Inhibit sense multiple access (CDPD).' },
  { ch: 3, q: 'CDMA needs precise power control because of…', o: ['Hidden terminals', 'The near/far effect', 'Guard bands', 'Doppler'], a: 1, why: 'A near strong sender drowns far ones.' },
  { ch: 3, q: 'IEEE 802.16 (WiMAX) is a…', o: ['WPAN', 'WLAN', 'WMAN', 'WBAN'], a: 2, why: 'Metropolitan area.' },
]
const PAPER = 25
function MockExam() {
  const [seed, setSeed] = useState(1)
  const [ans, setAns] = useState<Record<number, number>>({})
  const [done, setDone] = useState(false)
  const paper = useMemo(() => {
    const r = seeded(seed * 7919)
    const pick = (ch: number, n: number) => BANK.map((q, i) => ({ q, i })).filter((x) => x.q.ch === ch).sort(() => r() - 0.5).slice(0, n)
    return [...pick(1, 6), ...pick(2, 7), ...pick(3, 12)]
  }, [seed])
  const score = paper.filter((x) => ans[x.i] === x.q.a).length
  const byCh = [1, 2, 3].map((c) => { const qs = paper.filter((x) => x.q.ch === c); return [c, qs.filter((x) => ans[x.i] === x.q.a).length, qs.length] as const })
  return (
    <>
      <div className="row"><span className="chip">{PAPER} questions · ~25 min</span><span className="chip">{Object.keys(ans).length}/{PAPER} answered</span>
        <button className="btn-pop btn-pop--alt" onClick={() => { setSeed((s) => s + 1); setAns({}); setDone(false) }}>New paper ↻</button></div>
      {paper.map((x, k) => (
        <div className="quiz" key={x.i} style={{ marginTop: 14 }}>
          <div className="quiz__tag">Q{k + 1} · Chapter {x.q.ch}</div>
          <div className="quiz__q">{x.q.q}</div>
          <div className="opts">
            {x.q.o.map((o, j) => (
              <button key={j} disabled={done} className={'opt' + (done && j === x.q.a ? ' right' : '') + (done && ans[x.i] === j && j !== x.q.a ? ' wrong' : '')} style={!done && ans[x.i] === j ? { borderColor: 'var(--ink)', background: 'var(--blue-soft)' } : undefined} onClick={() => setAns((a) => ({ ...a, [x.i]: j }))}>
                <span className="k">{String.fromCharCode(65 + j)}</span><span>{o}</span>
              </button>
            ))}
          </div>
          {done && <div className={'fb ' + (ans[x.i] === x.q.a ? 'ok' : 'no')}><strong>{ans[x.i] === x.q.a ? 'Correct. ' : ans[x.i] === undefined ? 'Not answered. ' : 'Wrong. '}</strong>{x.q.why}</div>}
        </div>
      ))}
      <div style={{ marginTop: 16 }}>
        {!done ? <button className="btn-pop" onClick={() => setDone(true)}>Submit and mark</button> : (
          <div className={'fb ' + (score >= PAPER * 0.7 ? 'ok' : 'no')}>
            <strong>Score: {score}/{PAPER} ({Math.round((score / PAPER) * 100)} %).</strong> {byCh.map(([c, s, n]) => `Chapter ${c}: ${s}/${n}`).join(' · ')}. {score >= PAPER * 0.7 ? 'Good. Try a new paper to see fresh questions.' : 'Revisit the chapters with the lowest score, then try a new paper.'}
          </div>
        )}
      </div>
    </>
  )
}
const mock: LessonDef = {
  id: 'mock-mid', module: MOD, title: 'Mock mid exam (Chapters 1–3)', minutes: 30, level: 'Exam',
  lede: 'A 25-question paper drawn from a 40-question bank, weighted towards Chapter 3. Answer everything, submit, read every explanation, then take a new paper.',
  chips: [{ label: 'Chapter 1', icon: 'book' }, { label: 'Chapter 2', icon: 'phone' }, { label: 'Chapter 3', icon: 'wave' }],
  legend: [{ color: '#e3ae3c', label: 'mock exam' }],
  learn: ['Test yourself under exam conditions', 'Find your weakest chapter', 'Read the reasoning for every answer'],
  terms: [['Paper', 'One random selection: 6 questions from Chapter 1, 7 from Chapter 2, 12 from Chapter 3.']],
  steps: [
    { title: 'Before you start', tag: 'exam', vals: ['6', '7', '12'], body: <><p>Set a timer for 25 minutes. No notes. Answer every question, even if you have to guess.</p></>, changed: ['Exam conditions'] },
    { title: 'After you submit', tag: 'solution', vals: ['score', 'score', 'score'], body: <><p>Read every explanation, including the ones you got right. Note the chapter with the lowest score and revise it with the blueprint, then take a new paper.</p></>, changed: ['Learn from the marks'] },
  ],
  scene: ({ step, t }) => (
    <g>
      {[1, 2, 3].map((c, i) => <g key={c}><Block x={-180 + i * 180} y={-10} a={44} h={[6, 7, 12][i] * 4} tone={(['yellow', 'purple', 'blue'] as Tone[])[i]} icon="check" pulse={step === 0 ? pulse(t + i) : 0} /><Txt x={-180 + i * 180} y={70 + [6, 7, 12][i] * 4} size={11} w={800}>Ch {c}: {[6, 7, 12][i]} Qs</Txt></g>)}
      <Pill x={0} y={-120} text={step === 0 ? '25 questions · 25 minutes' : 'submit → read explanations → new paper'} size={11} tone="warn" />
    </g>
  ),
  Extras: () => <Section kind="check" n="2" title="The paper"><MockExam /></Section>,
}

export const MID: LessonDef[] = [blueprint, compare, questions, mock]
