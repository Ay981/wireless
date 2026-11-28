import { useState } from 'react'
import { Block, Ico, Link, Phone, Pill, Rings, Tile, Tower, Txt, type LessonDef, type Tone } from '../ui/stage'
import { Callout, Hl, MCQ, Play, Section, Table, Takeaways, Tile as Card, Tiles } from '../ui/kit'
import { Stack, Hub, Node, appear, pulse } from '../ui/scenes'
import * as N from '../notes/ch1x'

/* =========================================================================
   A short history of wireless communication
   ========================================================================= */
const eras: { y: string; n: string; ic: string; tone: Tone }[] = [
  { y: '150 BC–1794', n: 'Light & flags', ic: 'eye', tone: 'yellow' },
  { y: '1831–1864', n: 'Theory', ic: 'book', tone: 'purple' },
  { y: '1886', n: 'Hertz’s proof', ic: 'wave', tone: 'blue' },
  { y: '1895–1907', n: 'Marconi', ic: 'radio', tone: 'orange' },
  { y: '1906–1933', n: 'Broadcast', ic: 'speaker', tone: 'rose' },
  { y: '1946–1986', n: 'Analog mobile', ic: 'car', tone: 'teal' },
  { y: '1991–2000', n: 'Digital', ic: 'phone', tone: 'green' },
  { y: '2001–today', n: 'Broadband', ic: 'wifi', tone: 'blue' },
]
const history: LessonDef = {
  id: 'history', module: 'The big picture', title: 'A short history of wireless communication', minutes: 9, level: 'Beginner',
  lede: 'From smoke signals to 5G in eight steps. Knowing who proved what, and when, helps you explain why today’s systems look the way they do.',
  chips: [{ label: 'Era', icon: 'clock' }, { label: 'Key name', icon: 'user' }, { label: 'Breakthrough', icon: 'bolt' }],
  legend: [{ color: '#e8834d', label: 'current era' }],
  learn: ['Order the milestones from optical signalling to 5G', 'Name Maxwell, Hertz and Marconi and what each did', 'Link 1G, 2G, WLAN and Bluetooth to their decades'],
  terms: [['Optical telegraph', 'Chappe’s 1794 tower-to-tower semaphore: wireless, but with light.'], ['Maxwell’s equations', 'The 1864 theory predicting electromagnetic waves.'], ['GSM', 'Groupe Spéciale Mobile (1982), later Global System for Mobile communications: the first pan-European digital cellular standard.']],
  steps: [
    { title: 'Light and flags', tag: 'idea', vals: ['150 BC – 1794', 'Polybius, Chappe', 'Optical signalling'],
      body: <><p>Wireless is older than electricity. Smoke signals are described by Polybius in Greece around <strong>150 BC</strong>; Han-dynasty China passed light signals along chains of towers.</p><p>In <strong>1794</strong> Claude Chappe built the <strong>optical telegraph</strong>: semaphore arms on towers, read by telescope from the next tower.</p></>, changed: ['Light as the first wireless medium'] },
    { title: 'The theory', tag: 'idea', vals: ['1831 – 1864', 'Faraday, Maxwell', 'EM theory'],
      body: <><p><strong>Michael Faraday</strong> (1831) showed electromagnetic induction. <strong>James Clerk Maxwell</strong> (1864) wrote the equations that predict electromagnetic waves travelling at the speed of light.</p></>, changed: ['Waves predicted on paper'] },
    { title: 'The proof', tag: 'solution', vals: ['1886', 'Heinrich Hertz', 'EM waves exist'],
      body: <><p><strong>Heinrich Hertz</strong> (1886) demonstrated the wave character of electrical transmission through space, proving Maxwell right. The unit of frequency, the <Hl>hertz</Hl>, is named after him.</p></>, changed: ['Spark-gap experiment'] },
    { title: 'Marconi’s radio telegraph', tag: 'technique', vals: ['1895 – 1907', 'Guglielmo Marconi', 'Wireless telegraphy'],
      body: <><p><strong>Marconi</strong> gave the first demonstration of <strong>wireless telegraphy in 1895</strong> (long waves, &gt;200 kW). The first <strong>transatlantic</strong> transmission followed in <strong>1901</strong>, and commercial transatlantic links in 1907, with thirty 100 m antennas per side.</p></>, changed: ['Morse code across the ocean'] },
    { title: 'Voice and broadcasting', tag: 'technique', vals: ['1906 – 1933', 'Fessenden, Armstrong', 'Radio broadcast, FM'],
      body: <><p>1906: Fessenden’s first voice and music broadcast. 1915: wireless voice New York–San Francisco. 1920: first commercial radio station (KDKA). 1926: train telephone Hamburg–Berlin. <strong>1933</strong>: Armstrong’s <strong>frequency modulation</strong>.</p></>, changed: ['Radio reaches homes'] },
    { title: 'Analog mobile phones (1G)', tag: 'technique', vals: ['1946 – 1986', 'Bell, NMT, AMPS', 'Car phones → 1G'],
      body: <><p>Car-mounted radiotelephones (US 1946, German A-Netz 1958, B-Netz 1972). Then the first cellular <strong>1G</strong> systems: Nordic <strong>NMT 450</strong> (agreed 1979) and US <strong>AMPS</strong> at 850 MHz (1983). Europe ended up with many incompatible analog systems.</p></>, changed: ['Handsets in cars, then cells'] },
    { title: 'Going digital (2G, WLAN, Bluetooth)', tag: 'technique', vals: ['1982 – 2000', 'ETSI, IEEE', 'GSM, 802.11, Bluetooth'],
      body: <><p>1982: CEPT founds <strong>Groupe Spéciale Mobile</strong>. 1991: GSM standardised (900 MHz, 124 channels, SMS, roaming) and DECT. 1997: <strong>IEEE 802.11</strong> (2 Mbit/s). 1998: Iridium satellite phones, UMTS chosen for IMT-2000. 1999: <strong>802.11b and Bluetooth</strong>. 2000: GPRS packets.</p></>, changed: ['One digital standard for Europe'] },
    { title: 'Mobile broadband (3G → 5G)', tag: 'solution', vals: ['2001 – today', '3GPP, IEEE', '3G, LTE, 5G, Wi-Fi 6/7'],
      body: <><p>2001: first 3G (FOMA, Japan). 2009: first commercial <strong>LTE (4G)</strong>. 2019: first commercial <strong>5G</strong>. Wi-Fi went from 2 Mbit/s (1997) to multi-gigabit 802.11ax/be.</p><p>The pattern: every generation was driven by a new <Hl>service</Hl> (voice → SMS → data → video → IoT).</p></>, changed: ['From kbit/s to Gbit/s'] },
  ],
  scene: ({ step, t }) => (
    <g>
      <Link pts={[[-270, 120], [270, -100]]} arrow="end" kind="off" />
      {eras.map((e, i) => {
        const x = -238 + i * 68, y = 104 - i * 27.5
        const on = i === step, past = i < step
        return (
          <g key={e.n} opacity={on ? 1 : past ? 0.8 : 0.32}>
            <Block x={x} y={y} a={24} h={10 + i * 4} tone={on || past ? e.tone : 'slab'} icon={e.ic} iconSize={15} pulse={on ? pulse(t) : 0} />
            <Txt x={x} y={y + 46 + i * 4} size={8.6} w={800}>{e.y}</Txt>
          </g>
        )
      })}
      <Pill x={eras[step].n.length > 12 ? -150 : -170} y={-118} text={eras[step].n} size={13} tone="warn" />
      {step === 2 && <Rings x={-102} y={49} t={t} maxR={70} color="#2f86ce" />}
      {step === 3 && <g className="fade-in"><Ico name="tower" x={-120} y={-40} size={30} /><Ico name="tower" x={60} y={-40} size={30} /><Link pts={[[-100, -48], [40, -48]]} kind="flow" arrow="end" /><Pill x={-30} y={-70} text="1901: across the Atlantic" size={9.5} tone="info" /></g>}
      {step === 6 && <g className="fade-in"><Pill x={-120} y={-80} text="GSM · DECT · 802.11 · Bluetooth" size={10} tone="good" /></g>}
      {step === 7 && <g className="fade-in"><Pill x={-120} y={-80} text="3G 2001 · 4G 2009 · 5G 2019" size={10} tone="good" /></g>}
    </g>
  ),
  Notes: N.historyNotes,
  Extras: () => {
    const items = ['Maxwell’s equations', 'Hertz proves EM waves', 'Marconi’s transatlantic link', 'Armstrong’s FM', 'AMPS (1G) in the US', 'GSM standard published', 'IEEE 802.11 (first WLAN)', 'First commercial LTE']
    const [order, setOrder] = useState<number[]>([])
    const correct = order.every((v, i) => v === i)
    const shuffled = [5, 2, 7, 0, 3, 6, 1, 4]
    return (
      <>
        <Section kind="worked" n="2" title="The milestones to remember">
          <Table head={['Year', 'Milestone', 'Why it matters']} rows={[
            ['1794', 'Chappe’s optical telegraph', 'Wireless signalling with light, long before radio'],
            ['1864', 'Maxwell’s equations', 'Predicts electromagnetic waves'],
            ['1886', 'Hertz demonstrates EM waves', 'Proof; unit Hz named after him'],
            ['1895 / 1901', 'Marconi: wireless telegraphy / transatlantic', 'Radio becomes practical'],
            ['1933', 'Armstrong: FM', 'Noise-resistant analog radio'],
            ['1979–1983', 'NMT 450 and AMPS (1G)', 'First cellular systems, analog voice'],
            ['1991–1992', 'GSM (2G) standardised and launched', 'Digital, roaming, SMS, encryption'],
            ['1997 / 1999', 'IEEE 802.11 / 802.11b and Bluetooth', 'Wireless LAN and PAN arrive'],
            ['2001 / 2009 / 2019', '3G / 4G LTE / 5G', 'Mobile broadband, all-IP, IoT and low latency'],
          ]} />
        </Section>
        <Section kind="play" n="3" title="Put them in order">
          <Play title={`Tap in chronological order · ${order.length}/${items.length}`}>
            <div className="row">
              {shuffled.map((i) => (
                <button key={i} className="btn-pop btn-pop--alt" disabled={order.includes(i)} onClick={() => setOrder((o) => [...o, i])}>{items[i]}</button>
              ))}
            </div>
            {order.length > 0 && <ol className="steps">{order.map((i, k) => <li key={k} style={{ color: i === k ? undefined : 'var(--bad)' }}>{items[i]}{i !== k && ' ✗'}</li>)}</ol>}
            {order.length === items.length && <div className={'fb ' + (correct ? 'ok' : 'no')}><strong>{correct ? 'Perfect order.' : 'Some are out of place.'}</strong> Correct order: {items.join(' → ')}.</div>}
            {order.length > 0 && <button className="btn-pop" style={{ marginTop: 8 }} onClick={() => setOrder([])}>Reset</button>}
          </Play>
        </Section>
        <Section kind="check" n="4" title="Check yourself">
          <MCQ id="hist-1" q="Who first demonstrated that electromagnetic waves travel through space?" opts={['Maxwell', 'Hertz', 'Marconi', 'Faraday']} answer={1} why="Maxwell predicted them (1864); Hertz proved them experimentally (1886); Marconi made radio practical (1895)." />
          <MCQ id="hist-2" q="Which was the first system designed as one digital, roaming standard for all of Europe?" opts={['NMT', 'AMPS', 'GSM', 'B-Netz']} answer={2} why="NMT (Nordic) and AMPS (US) were analog 1G. GSM was designed to be fully digital with Europe-wide roaming at 900 MHz." />
          <MCQ id="hist-3" q="Which pair arrived in 1999?" opts={['GSM and DECT', '802.11b and Bluetooth', 'LTE and 5G', 'AMPS and NMT']} answer={1} why="802.11b (11 Mbit/s Wi-Fi) and the first Bluetooth specification both date from 1999." />
        </Section>
        <Takeaways items={['Maxwell predicted (1864), Hertz proved (1886), Marconi made it work (1895, transatlantic 1901).', '1G analog (NMT 1979, AMPS 1983) → 2G digital GSM (1991/92) → 3G (2001) → 4G LTE (2009) → 5G (2019).', 'WLAN: IEEE 802.11 in 1997; 802.11b and Bluetooth in 1999.']} />
      </>
    )
  },
}

/* =========================================================================
   The simplified reference model
   ========================================================================= */
const L5 = [
  { label: 'Physical', tone: 'orange' as Tone }, { label: 'Data link', tone: 'yellow' as Tone }, { label: 'Network', tone: 'green' as Tone },
  { label: 'Transport', tone: 'blue' as Tone }, { label: 'Application', tone: 'purple' as Tone },
]
const layerJobs = [
  'frequency selection, carrier generation, signal detection, modulation, (encryption)',
  'medium access, multiplexing, error correction, frame synchronisation',
  'routing, addressing, device location, handover',
  'end-to-end connection, QoS, flow & congestion control',
  'service location, multimedia, adaptive apps, web access',
]
const refModel: LessonDef = {
  id: 'reference-model', module: 'The big picture', title: 'The simplified reference model: wireless problems layer by layer', minutes: 12, level: 'Core',
  lede: 'Schiller’s five-layer model lists what each layer must do when the link is radio and the user moves. It is the map of the whole course.',
  chips: [{ label: 'Layer', icon: 'grid' }, { label: 'Wireless/mobile issue', icon: 'wifi' }, { label: 'Chapter', icon: 'book' }],
  legend: [{ color: '#2f86ce', label: 'radio hop' }, { color: '#211e1b', label: 'wired hop' }],
  learn: ['Name the five layers and the job of each', 'Say which systems need all five and which need only three', 'Give one wireless/mobile problem per layer'],
  terms: [['End system', 'A device running applications (phone, PDA, server): needs all five layers.'], ['Intermediate system', 'A base station or router: needs only network, data link and physical layers.'], ['Interworking unit', 'The part of a base station that joins the radio link to the fixed network.']],
  steps: [
    { title: 'PDA, base station, computer', tag: 'idea', vals: ['All five', '—', '1'],
      body: <><p>Schiller’s picture: a mobile device talks over <Hl>radio</Hl> to a <strong>base station</strong> (radio transceiver + interworking unit), which forwards over a <strong>cable</strong> to a fixed computer.</p><p>End systems run all five layers. The base station needs only the lower three.</p></>, changed: ['Three systems, two hops'] },
    { title: 'Physical layer', tag: 'technique', vals: ['Physical', 'Bits ↔ radio signals', '3'],
      body: <><p>Converts a bit stream into signals and back. For wireless: <strong>frequency selection, carrier generation, signal detection, modulation</strong> and, depending on the scheme, encryption.</p><p>Covered in Chapter 3 (spectrum, antennas, propagation, modulation).</p></>, changed: ['Radio signal on the air'] },
    { title: 'Data link layer', tag: 'technique', vals: ['Data link', 'Sharing the air, fixing errors', '3–4'],
      body: <><p>Main tasks: <strong>accessing the medium</strong>, multiplexing data streams, <strong>correcting transmission errors</strong>, and synchronisation (finding the start of a frame).</p><p>Gives a reliable point-to-point or point-to-multipoint link. Covered by MAC (Chapter 3) and 802.11/Bluetooth (Chapter 4).</p></>, changed: ['MAC decides who may transmit'] },
    { title: 'Network layer', tag: 'technique', vals: ['Network', 'Routing a moving device', '5–6'],
      body: <><p>Routes packets through the network. Wireless and mobile topics: <strong>addressing, routing, device location and handover</strong> between networks.</p><p>Covered by cellular handover (Chapter 5) and Mobile IP (Chapter 6).</p></>, changed: ['Where is the device now?'] },
    { title: 'Transport layer', tag: 'technique', vals: ['Transport', 'TCP over radio', '6'],
      body: <><p>Sets up an <strong>end-to-end connection</strong>: quality of service, flow control and congestion control.</p><p>The classic problem: TCP assumes packet loss means congestion, so radio errors make it slow down for no reason.</p></>, changed: ['End-to-end only'] },
    { title: 'Application layer', tag: 'technique', vals: ['Application', 'Adapting to the link', '2'],
      body: <><p><strong>Service location</strong>, support for multimedia, <strong>adaptive applications</strong> that cope with large variations in bandwidth and delay, and web access from a small device.</p><p>Demanding examples: video (high data rate) and interactive gaming (low latency and jitter).</p></>, changed: ['Apps that adapt'] },
    { title: 'Peers talk to peers', tag: 'solution', vals: ['Same level only', 'Base station invisible to apps', 'all'],
      body: <><p>Only entities at the <strong>same level</strong> communicate: transport with transport, network with network. So the applications do not notice the base station in between.</p><p>That is why Mobile IP and the wireless MAC can be swapped in without rewriting the apps.</p></>, changed: ['End-to-end vs hop-by-hop'] },
  ],
  scene: ({ step, t }) => {
    const active = step >= 1 && step <= 5 ? step - 1 : step === 6 ? [0, 1, 2, 3, 4] : undefined
    const mid = step >= 1 && step <= 3 ? step - 1 : step === 6 ? [0, 1, 2] : undefined
    return (
      <g>
        <Stack x={-185} y={98} layers={L5} active={active} t={t} a={58} h={15} gap={26} labelSize={9} labelOn="side" title="Mobile device" notes="none" />
        <Stack x={0} y={98} layers={L5.slice(0, 3)} active={mid} t={t} a={58} h={15} gap={26} labelSize={9} labelOn="side" title="Base station" notes="none" />
        <Stack x={185} y={98} layers={L5} active={active} t={t} a={58} h={15} gap={26} labelSize={9} labelOn="side" title="Fixed computer" notes="none" />
        <path d="M-128,114 Q-64,136 -58,114" fill="none" stroke="#2f86ce" strokeWidth="2.4" strokeDasharray="6 5" className="flow" />
        <Txt x={-92} y={146} size={9.5} w={800} fill="#1f63a0">radio</Txt>
        <Link pts={[[58, 114], [128, 114]]} arrow="none" width={3} />
        <Txt x={92} y={134} size={9.5} w={800}>cable</Txt>
        {step >= 1 && step <= 5 && <Pill x={0} y={-145} text={layerJobs[step - 1]} size={9.5} tone="info" />}
        {step === 6 && <><Link pts={[[-185, -14], [185, -14]]} kind="flow" color="o" arrow="both" /><Pill x={0} y={-36} text="transport ↔ transport · app ↔ app (end-to-end)" size={9.5} tone="warn" /></>}
        {step === 0 && <Pill x={0} y={-145} text="end systems: 5 layers · intermediate: 3" size={10} tone="info" />}
      </g>
    )
  },
  Notes: N.refModelNotes,
  Extras: () => {
    const probs: [string, number][] = [
      ['Choosing a carrier frequency and modulating bits onto it', 0], ['Two laptops that cannot hear each other collide at the access point', 1],
      ['A phone keeps its IP address while changing networks', 2], ['TCP halves its window after a radio error, not congestion', 3],
      ['A video app lowers resolution when bandwidth drops', 4], ['Correcting a corrupted frame before passing it up', 1],
      ['Handover of a session to a new base station', 2], ['Finding a printer service in a hotel lobby', 4],
    ]
    const [i, setI] = useState(0)
    const [pick, setPick] = useState<number | null>(null)
    const [score, setScore] = useState(0)
    const p = probs[i % probs.length]
    return (
      <>
        <Section kind="formula" n="2" title="Layer by layer">
          <Table head={['Layer', 'Main job', 'Wireless / mobile issues', 'Course chapter']} rows={[
            ['Application', 'Services to the user', 'Service location, multimedia, adaptive apps, web on small devices', 'Ch 2'],
            ['Transport', 'End-to-end connection', 'QoS, flow & congestion control, TCP over lossy radio', 'Ch 6 (mobile transport)'],
            ['Network', 'Routing across networks', 'Addressing, routing, device location, handover', 'Ch 5, 6 (cellular, Mobile IP)'],
            ['Data link', 'Reliable link between neighbours', 'Medium access, multiplexing, error correction, synchronisation', 'Ch 3 (MAC), Ch 4 (WLAN/WPAN)'],
            ['Physical', 'Bits ↔ signals', 'Frequency selection, carrier, signal detection, modulation, encryption', 'Ch 3'],
          ]} />
          <Callout kind="exam">A favourite question: “Using the simplified reference model, explain the problems introduced by wireless transmission and mobility at each layer.” Give one task and one problem per layer, and mention that base stations implement only the lower three layers.</Callout>
        </Section>
        <Section kind="play" n="3" title="Which layer is it?">
          <Play title={`Problem ${(i % probs.length) + 1} of ${probs.length} · score ${score}`}>
            <p><strong>{p[0]}</strong></p>
            <div className="row" style={{ marginTop: 8 }}>
              {L5.map((l, k) => <button key={l.label} className={'btn-pop' + (pick === k ? '' : ' btn-pop--alt')} disabled={pick !== null} onClick={() => { setPick(k); if (k === p[1]) setScore((s) => s + 1) }}>{l.label}</button>)}
            </div>
            {pick !== null && <div className={'fb ' + (pick === p[1] ? 'ok' : 'no')}><strong>{pick === p[1] ? 'Correct.' : `It is the ${L5[p[1]].label} layer.`}</strong> {layerJobs[p[1]]}.</div>}
            {pick !== null && <button className="btn-pop" style={{ marginTop: 8 }} onClick={() => { setPick(null); setI((x) => x + 1) }}>Next →</button>}
          </Play>
        </Section>
        <Section kind="check" n="4" title="Check yourself">
          <MCQ id="ref-1" q="Which layers does a base station (intermediate system) need in Schiller’s model?" opts={['All five', 'Physical, data link, network', 'Transport and application only', 'Physical only']} answer={1} why="Intermediate systems relay packets: they need physical, data link and network layers. Transport and application exist only in the end systems." />
          <MCQ id="ref-2" q="‘Medium access, multiplexing of data streams, error correction and synchronisation’ are tasks of the…" opts={['Physical layer', 'Data link layer', 'Network layer', 'Transport layer']} answer={1} why="These are Schiller’s data link layer tasks; MAC is its lower sublayer." />
          <MCQ id="ref-3" q="Handover between networks and device location are problems of the…" opts={['Application layer', 'Transport layer', 'Network layer', 'Physical layer']} answer={2} why="Addressing, routing, device location and handover sit at the network layer (Mobile IP, cellular handover)." />
        </Section>
        <Takeaways items={['Five layers: physical, data link, network, transport, application.', 'End systems run all five; base stations/routers only the lower three; peers talk only to peers.', 'Physical: frequency, carrier, detection, modulation. Data link: medium access, error correction. Network: routing, location, handover. Transport: end-to-end, congestion. Application: adaptation, service location.']} />
      </>
    )
  },
}

/* =========================================================================
   Bearer, tele & supplementary services
   ========================================================================= */
const serviceTypes: LessonDef = {
  id: 'service-types', module: 'Services & applications', title: 'Bearer, tele and supplementary services', minutes: 11, level: 'Exam',
  lede: 'GSM, the reference system for this course, groups every service into three types. Bearer services carry bits, teleservices are complete end-to-end services, supplementary services modify the other two.',
  chips: [{ label: 'Type', icon: 'grid' }, { label: 'Layers', icon: 'bars' }, { label: 'Example', icon: 'phone' }],
  legend: [{ color: '#2f86ce', label: 'bearer (interfaces, layers 1–3)' }, { color: '#e8834d', label: 'teleservice (end-to-end, 1–7)' }],
  learn: ['Define bearer, tele and supplementary services', 'Tell transparent from non-transparent bearer services', 'Classify any service in one of the three types'],
  terms: [['TE', 'Terminal equipment: the device the user works with (a laptop, a fax).'], ['MT', 'Mobile termination: the radio part of the mobile station.'], ['RLP', 'Radio link protocol: GSM’s layer-2 ARQ used by non-transparent bearer services.'], ['FEC', 'Forward error correction: redundancy added so the receiver can fix bit errors without asking.']],
  steps: [
    { title: 'Three kinds of service', tag: 'idea', vals: ['3 types', '—', '—'],
      body: <><p>The services a network offers are classified as <Hl>bearer services</Hl>, <Hl>teleservices</Hl> and <Hl>supplementary services</Hl>.</p><p>The picture shows a mobile station (terminal TE + mobile termination MT), the GSM network, a transit network and the partner’s terminal.</p></>, changed: ['TE — MT — network — TE'] },
    { title: 'Bearer services', tag: 'technique', vals: ['Bearer', 'Layers 1–3', '9.6 kbit/s data'],
      body: <><p>A bearer service <strong>transfers data between user–network interfaces</strong>. It specifies only the <strong>lower three layers</strong>; the network does not care what the bits mean.</p><p>Examples: synchronous or asynchronous data at 2.4, 4.8 or 9.6 kbit/s; packet data.</p></>, changed: ['Bits between interfaces'] },
    { title: 'Transparent vs non-transparent', tag: 'technique', vals: ['Bearer', 'L1 only vs L1–L3', 'FEC vs ARQ'],
      body: <><p><strong>Transparent:</strong> uses only physical-layer functions with <strong>FEC</strong>. Constant delay and throughput, but residual errors remain.</p><p><strong>Non-transparent:</strong> adds layer 2–3 protocols, the <strong>radio link protocol (RLP)</strong> with retransmission (ARQ). Nearly error-free, but delay varies.</p></>, changed: ['Two flavours of bearer'] },
    { title: 'Teleservices', tag: 'technique', vals: ['Tele', 'Layers 1–7', 'Telephony, SMS'],
      body: <><p>A teleservice is a <strong>complete, end-to-end service</strong> including the terminal functions, so it spans <strong>all seven layers</strong>.</p><p>GSM: <strong>telephony</strong> (speech), <strong>emergency number 112</strong>, <strong>short message service</strong> (160 characters), fax group 3.</p></>, changed: ['Service between users'] },
    { title: 'Supplementary services', tag: 'technique', vals: ['Supplementary', 'on top of others', 'Call forwarding'],
      body: <><p>They <strong>cannot stand alone</strong>; they enhance or modify a bearer or teleservice.</p><p>Examples: <strong>caller ID</strong> (CLIP/CLIR), <strong>call forwarding</strong>, call waiting and hold, <strong>multiparty</strong> conference, closed user groups, call barring, advice of charge.</p></>, changed: ['Add-ons plug in'] },
    { title: 'How this links to voice/data/multimedia', tag: 'solution', vals: ['all', '—', '—'],
      body: <><p>The previous lesson grouped services by <em>traffic</em>: voice, data, multimedia. This lesson groups them by <em>what the network provides</em>.</p><p>Voice telephony is a teleservice; 9.6 kbit/s data is a bearer service; caller ID on that call is a supplementary service.</p></>, changed: ['Two ways to classify'] },
  ],
  scene: ({ step, t }) => {
    const xs = [-235, -150, -20, 110, 225]
    const names = ['TE', 'MT', 'GSM PLMN', 'Transit net', 'TE']
    const ics = ['laptop', 'phone', 'tower', 'globe', 'laptop']
    return (
      <g>
        <Tile x={-192} y={58} a={74} tone="slab" opacity={0.6} dashed />
        <Txt x={-192} y={104} size={9.5} w={800}>Mobile station</Txt>
        {xs.map((x, i) => <Node key={i} x={x} y={40} icon={ics[i]} tone={i === 2 ? 'teal' : i === 3 ? 'purple' : 'slab'} label={names[i]} a={24} h={12} />)}
        <Link pts={[[-212, 52], [-172, 52]]} arrow="none" width={2.4} />
        <path d="M-128,46 Q-85,20 -44,40" fill="none" stroke="#2f86ce" strokeWidth="2.4" strokeDasharray="6 5" className="flow" />
        <Link pts={[[4, 52], [86, 52]]} arrow="none" width={2.4} />
        <Link pts={[[134, 52], [201, 52]]} arrow="none" width={2.4} />
        {step >= 1 && step !== 4 && (
          <g>
            <path d="M-172,-6 L-172,-22 L110,-22 L110,-6" fill="none" stroke="#2f86ce" strokeWidth="2.6" />
            <Pill x={-30} y={-40} text={step === 2 ? 'bearer: transparent (FEC) or non-transparent (RLP/ARQ)' : 'bearer service · layers 1–3'} size={9.5} tone="info" />
          </g>
        )}
        {step >= 3 && step !== 4 && (
          <g>
            <path d="M-235,-56 L-235,-80 L225,-80 L225,-56" fill="none" stroke="#e8834d" strokeWidth="2.6" />
            <Pill x={0} y={-98} text="teleservice · end-to-end · layers 1–7" size={10} tone="warn" />
          </g>
        )}
        {step === 4 && (
          <g className="fade-in">
            {['CLIP', 'Forwarding', 'Waiting', 'Multiparty', 'Barring'].map((s, i) => (
              <g key={s} transform={`translate(0 ${Math.sin(t * 2 + i) * 2})`}><Pill x={-200 + i * 100} y={-60} text={s} size={10} tone="violet" /></g>
            ))}
            <Pill x={0} y={-110} text="supplementary: modify a bearer or teleservice" size={10.5} tone="good" />
          </g>
        )}
        {step === 0 && <Pill x={0} y={-80} text="bearer · tele · supplementary" size={12} tone="info" />}
        {step === 5 && <Phone x={0} y={140} scale={0.9} glow />}
      </g>
    )
  },
  Notes: N.serviceTypesNotes,
  Extras: () => {
    const items: [string, 0 | 1 | 2][] = [
      ['Speech telephony', 1], ['9.6 kbit/s asynchronous data', 0], ['Call forwarding when busy', 2], ['Short message service (SMS)', 1],
      ['Calling line identification (CLIP)', 2], ['Emergency call 112', 1], ['Transparent 4.8 kbit/s synchronous data', 0], ['Call waiting', 2],
      ['Fax group 3', 1], ['Closed user group', 2], ['Packet data transfer between interfaces', 0], ['Three-party conference', 2],
    ]
    const names = ['Bearer', 'Tele', 'Supplementary']
    const [i, setI] = useState(0)
    const [pick, setPick] = useState<number | null>(null)
    const [score, setScore] = useState(0)
    const it = items[i % items.length]
    return (
      <>
        <Section kind="formula" n="2" title="The three types side by side">
          <Table head={['', 'Bearer services', 'Teleservices', 'Supplementary services']} rows={[
            ['What', 'Transfer data between user–network interfaces', 'Complete end-to-end communication between users, including terminals', 'Enhance or modify a bearer or teleservice'],
            ['Layers', '1–3 only', '1–7', 'n/a (attach to the others)'],
            ['Stand alone?', 'Yes', 'Yes', 'No'],
            ['Examples', 'Sync/async data 2.4–9.6 kbit/s; packet data', 'Telephony, emergency 112, SMS, fax', 'CLIP/CLIR, call forwarding, waiting, hold, multiparty, barring, CUG'],
          ]} />
          <Tiles>
            <Card tone="b" title="Transparent bearer"><ul><li>Physical layer + FEC only</li><li>Constant delay and throughput</li><li>Residual bit errors remain</li></ul></Card>
            <Card tone="o" title="Non-transparent bearer"><ul><li>Adds layer 2/3: RLP with ARQ</li><li>Nearly error-free</li><li>Variable delay and throughput</li></ul></Card>
          </Tiles>
          <Callout kind="note" title="Another classification you may meet">ISDN-style networks also split services into <strong>interactive</strong> (conversational like a phone call, messaging like e-mail, retrieval like the web) and <strong>distribution</strong> (broadcast TV without user control; teletext with user control).</Callout>
        </Section>
        <Section kind="play" n="3" title="Sort the services">
          <Play title={`Service ${(i % items.length) + 1} of ${items.length} · score ${score}`}>
            <p><strong>{it[0]}</strong></p>
            <div className="row" style={{ marginTop: 8 }}>{names.map((n, k) => <button key={n} className={'btn-pop' + (pick === k ? '' : ' btn-pop--alt')} disabled={pick !== null} onClick={() => { setPick(k); if (k === it[1]) setScore((s) => s + 1) }}>{n}</button>)}</div>
            {pick !== null && <div className={'fb ' + (pick === it[1] ? 'ok' : 'no')}><strong>{pick === it[1] ? 'Correct.' : `It is a ${names[it[1]].toLowerCase()} service.`}</strong> {it[1] === 0 ? 'It only moves bits between interfaces (layers 1–3).' : it[1] === 1 ? 'It is a complete service between users, terminal included.' : 'It cannot exist alone; it modifies another service.'}</div>}
            {pick !== null && <button className="btn-pop" style={{ marginTop: 8 }} onClick={() => { setPick(null); setI((x) => x + 1) }}>Next →</button>}
          </Play>
        </Section>
        <Section kind="check" n="4" title="Exam practice">
          <MCQ id="st-1" tag="Exam question" q="A non-transparent bearer service differs from a transparent one because it…" opts={['Uses only FEC at the physical layer', 'Adds a layer-2 protocol (RLP) with retransmissions', 'Runs over a wired network', 'Carries voice only']} answer={1} why="Non-transparent bearers add RLP (ARQ) on top of FEC: nearly error-free but with variable delay. Transparent bearers use only FEC and keep the delay constant." />
          <MCQ id="st-2" tag="Exam question" q="SMS in GSM is a…" opts={['Bearer service', 'Teleservice', 'Supplementary service', 'Physical-layer function']} answer={1} why="SMS is a complete end-to-end service between users: a teleservice (it travels on signalling channels)." />
          <MCQ id="st-3" tag="Exam question" q="Which statement about supplementary services is true?" opts={['They specify layers 1–3', 'They can be offered on their own', 'They modify or enhance a bearer or teleservice', 'They are only used for data']} answer={2} why="Call forwarding, caller ID and multiparty only make sense on top of a call or data service." />
        </Section>
        <Takeaways items={['Bearer: bits between user–network interfaces, layers 1–3. Transparent = FEC, constant delay; non-transparent = RLP/ARQ, error-free, variable delay.', 'Teleservice: complete end-to-end service, layers 1–7: telephony, 112, SMS, fax.', 'Supplementary: modifies the others: CLIP/CLIR, forwarding, waiting, hold, multiparty, barring, closed user groups.']} />
      </>
    )
  },
}

/* =========================================================================
   Application scenarios & location-dependent services
   ========================================================================= */
const scen = [
  { label: 'Vehicles', icon: 'car' }, { label: 'Emergencies', icon: 'heart' }, { label: 'Business', icon: 'laptop' },
  { label: 'Replacing wires', icon: 'cable' }, { label: 'Infotainment', icon: 'play' }, { label: 'Location services', icon: 'pin' },
]
const locs = ['Follow-on', 'Location aware', 'Privacy', 'Information (push/pull)', 'Support']
const appScen: LessonDef = {
  id: 'app-scenarios', module: 'Services & applications', title: 'Textbook application scenarios & location-dependent services', minutes: 10, level: 'Core',
  lede: 'Schiller opens his book with six application areas and five kinds of location-dependent service. These are short, list-type exam answers worth knowing exactly.',
  chips: [{ label: 'Scenario', icon: 'grid' }, { label: 'Wireless tech', icon: 'wifi' }],
  legend: [{ color: '#2f8a43', label: 'current scenario' }],
  learn: ['List the six application areas with an example each', 'Define the five location-dependent services', 'Distinguish push from pull information services'],
  terms: [['Follow-on service', 'Your calls, e-mail and desktop follow you to wherever you are.'], ['Location-aware service', 'The device learns what services exist where it is (the hotel lobby printer).'], ['Push / pull', 'Push: the service sends unasked (an offer). Pull: you ask (nearest restaurant?).']],
  steps: [
    { title: 'Vehicles', tag: 'idea', vals: ['Vehicles', 'GSM/UMTS, DAB, GPS, car-to-car'],
      body: <><p>Cars receive news, music and traffic over digital broadcast, use cellular for voice and data, GPS for position, and <strong>ad hoc car-to-car links</strong> to warn following cars of an accident. Buses, trains and taxis transmit position and fleet data.</p></>, changed: ['Car with many radios'] },
    { title: 'Emergencies', tag: 'idea', vals: ['Emergencies', 'Cellular, ad hoc'],
      body: <><p>An ambulance sends vital patient data to the hospital before arrival. After an earthquake or flood, when wired infrastructure is destroyed, <strong>wireless ad hoc networks</strong> may be the only way to communicate.</p></>, changed: ['Ambulance → hospital'] },
    { title: 'Business', tag: 'idea', vals: ['Business', 'GSM, UMTS, WLAN'],
      body: <><p>A travelling salesperson needs the company database from anywhere: stock, customer records, orders. The office goes with the user, and the device keeps data <strong>synchronised</strong> whichever network is available.</p></>, changed: ['Office on the move'] },
    { title: 'Replacing wired networks', tag: 'idea', vals: ['Replacing wires', 'WLAN, sensors'],
      body: <><p>Remote sensors (weather stations, meters), temporary networks at trade shows, and <strong>historic buildings</strong> where drilling for cables is not allowed.</p></>, changed: ['No cable possible'] },
    { title: 'Infotainment and more', tag: 'idea', vals: ['Infotainment', 'WLAN, Bluetooth, cellular'],
      body: <><p>Outdoor internet access, a <strong>city or museum guide</strong> that shows information about where you are, and ad hoc multiplayer gaming.</p></>, changed: ['Travel guide on a phone'] },
    { title: 'Location-dependent services', tag: 'technique', vals: ['Location services', 'GPS, cell ID, Wi-Fi'],
      body: <><p>Five kinds: <strong>follow-on</strong> (calls/desktop follow you), <strong>location aware</strong> (find the printer here), <strong>privacy</strong> (who may know where you are), <strong>information</strong> (push offers, pull queries) and <strong>support</strong> (caches and state follow you through the network).</p></>, changed: ['Five location services'] },
  ],
  scene: ({ step, t }) => (
    <g>
      {step < 5 ? (
        <Hub centre="mobile & wireless" icon="phone" items={scen} active={step} t={t} rx={215} ry={118} />
      ) : (
        <g>
          <Tile x={0} y={40} a={150} tone="green" opacity={0.3} />
          <Ico name="pin" x={0} y={20} size={40} />
          <Rings x={0} y={40} t={t} maxR={120} color="#2f8a43" />
          {locs.map((l, i) => {
            const ang = -Math.PI / 2 + (i / locs.length) * Math.PI * 2
            return <Pill key={l} x={Math.cos(ang) * 210} y={30 + Math.sin(ang) * 112} text={l} size={10.5} tone="good" />
          })}
        </g>
      )}
    </g>
  ),
  Notes: N.appScenNotes,
  Extras: () => (
    <>
      <Section kind="worked" n="2" title="Location-dependent services">
        <Table head={['Service', 'Idea', 'Example']} rows={[
          ['Follow-on', 'Calls, e-mail and your working environment follow you', 'Same desktop and forwarded video call in any city'],
          ['Location aware', 'Learn what the current location offers', 'Printing to the hotel-lobby printer, not your office one'],
          ['Privacy', 'Control who learns your location, when', 'No video calls at dinner; the hotel must not sell your profile'],
          ['Information', 'Pull: you ask. Push: the service tells you', 'Pull: “nearest restaurant?” Push: “special offer around the corner”'],
          ['Support', 'Caches, state and intermediate results follow the device', 'On reconnect your data is already near you'],
        ]} />
        <Callout kind="trap">Do not confuse <strong>follow-on</strong> (things follow <em>you</em>) with <strong>location aware</strong> (you discover what is <em>here</em>). Privacy is listed as a service class because the first two immediately raise it.</Callout>
      </Section>
      <Section kind="check" n="3" title="Check yourself">
        <MCQ id="as-1" q="Your phone suggests the colour printer in the hotel meeting room. Which service class is this?" opts={['Follow-on', 'Location aware', 'Support', 'Privacy']} answer={1} why="You discover services available at your current location: a location-aware service." />
        <MCQ id="as-2" q="‘The restaurant around the corner has a special offer’ appears unasked. This is…" opts={['A pull information service', 'A push information service', 'A follow-on service', 'A bearer service']} answer={1} why="The service sends it without a request: push. Asking ‘where is the nearest restaurant?’ would be pull." />
        <MCQ id="as-3" q="Why are wireless ad hoc networks important in emergencies?" opts={['They are cheaper than GSM', 'They work when the wired infrastructure is destroyed', 'They need no batteries', 'They give the highest data rate']} answer={1} why="After earthquakes or floods, infrastructure may be gone; ad hoc networks need no fixed infrastructure." />
      </Section>
      <Takeaways items={['Six areas: vehicles, emergencies, business, replacement of wired networks, infotainment, location-dependent services.', 'Five location-dependent services: follow-on, location aware, privacy, information (push/pull), support.', 'Push = sent unasked; pull = requested by the user.']} />
    </>
  ),
}

export const A_EXTRA = { history, refModel }
export const F_EXTRA = { serviceTypes, appScen }
void Tower; void Hl; void Block
