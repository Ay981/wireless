import { useState } from 'react'
import { Block, Ico, Link, Phone, Pill, Rings, Tile, Tower, Txt, type LessonDef, type Tone } from '../ui/stage'
import { Callout, Hl, MCQ, Num, Play, Section, Table, Takeaways, Tile as Card, Tiles } from '../ui/kit'
import { Stack, Node, Flow, appear, pulse } from '../ui/scenes'
import * as N from '../notes/ch2'

const MOD = 'Mobile computing fundamentals'

/* =========================================================================
   2.1 Fundamentals: definition, components, characteristics
   ========================================================================= */
const chars = [
  { n: 'Portability', d: 'Small and light enough to carry and use while moving.', ic: 'walk' },
  { n: 'Connectivity', d: 'Stays connected with minimal lag or downtime, wherever it is.', ic: 'wifi' },
  { n: 'Social interactivity', d: 'Lets users collaborate and exchange data with other users.', ic: 'user' },
  { n: 'Individuality', d: 'Adapts to the individual: personal settings, context, location.', ic: 'heart' },
]
const fundamentals: LessonDef = {
  id: 'mc-fundamentals', module: MOD, title: 'What mobile computing is: three components, four characteristics', minutes: 11, level: 'Core',
  lede: 'Mobile computing is computing that keeps working while you move. It rests on three components and is recognised by four characteristics. Learn both lists exactly.',
  chips: [{ label: 'Component', icon: 'grid' }, { label: 'Characteristic', icon: 'check' }, { label: 'Example', icon: 'phone' }],
  legend: [{ color: '#2f86ce', label: 'communication' }, { color: '#e8834d', label: 'hardware' }, { color: '#7c63d0', label: 'software' }],
  learn: ['Define mobile computing (Kamal’s definition)', 'Name and explain the three components', 'Name and explain the four characteristics', 'Tell nomadic from truly mobile computing'],
  terms: [['Mobile computing', 'Computation on a mobile device with distributed servers that connect and synchronise through mobile communication protocols.'], ['Nomadic computing', 'Using computing at different places, but not while actually moving (laptop used in hotel A, then hotel B).'], ['Tethered', 'Tied to a fixed physical link such as a cable.']],
  steps: [
    { title: 'The definition', tag: 'idea', vals: ['—', '—', 'Phone ↔ server'],
      body: <><p><strong>Mobile computing</strong> is computation on a mobile device where a set of distributed computing systems or servers <Hl>participate, connect and synchronise</Hl> through mobile communication protocols (Raj Kamal).</p><p>Put simply: transmitting data, voice and video through a device that is <strong>not tethered</strong> to a fixed physical link, anytime and anywhere.</p></>, changed: ['Device + network + servers'] },
    { title: 'Component 1: mobile communication', tag: 'technique', vals: ['Communication', '—', 'Cellular, Wi-Fi, Bluetooth'],
      body: <><p>The <strong>infrastructure</strong> that keeps devices in touch: networks, protocols, services, bandwidth and portals. Cellular (2G–5G), Wi-Fi, Bluetooth, satellite.</p><p>Its design must make the communication <strong>reliable and seamless</strong> despite radio problems.</p></>, changed: ['Tower and radio links'] },
    { title: 'Component 2: mobile hardware', tag: 'technique', vals: ['Hardware', '—', 'Phone, laptop, watch'],
      body: <><p>The <strong>devices and their parts</strong> that sense, receive and send: smartphones, tablets, laptops, wearables, PDAs, sensors. Battery-powered, full- or half-duplex radios, small screens.</p></>, changed: ['The device itself'] },
    { title: 'Component 3: mobile software', tag: 'technique', vals: ['Software', '—', 'Android, iOS, apps'],
      body: <><p>The <strong>operating system and applications</strong> that run on the hardware and deal with the mobile environment: Android, iOS and their apps. Kamal calls it the <em>engine</em> of the device.</p></>, changed: ['OS and apps'] },
    { title: 'Four characteristics', tag: 'technique', vals: ['all 3', 'P · C · S · I', '—'],
      body: <><p>A mobile computing system shows <strong>portability</strong>, <strong>connectivity</strong>, <strong>social interactivity</strong> and <strong>individuality</strong>.</p><p>Memory trick: <Hl>P-C-S-I</Hl>, “Phones Connect Social Individuals”.</p></>, changed: ['Four characteristics'] },
    { title: 'Nomadic vs mobile', tag: 'solution', vals: ['all 3', 'P · C · S · I', 'Laptop vs phone in a taxi'],
      body: <><p><strong>Nomadic</strong>: you compute at different places, but not while moving (laptop used in the hotel, then at the airport).</p><p><strong>Mobile</strong>: you compute <em>while</em> moving, and the session survives (navigation in a taxi). Mobile computing needs handover; nomadic computing only needs re-connection.</p></>, changed: ['Two degrees of mobility'] },
  ],
  scene: ({ step, t, st }) => {
    const comps: [number, number, string, string, Tone][] = [[-160, 30, 'tower', 'Communication', 'blue'], [0, -70, 'phone', 'Hardware', 'orange'], [160, 30, 'grid', 'Software', 'purple']]
    return (
      <g>
        <Tile x={0} y={30} a={190} tone="slab" opacity={0.4} dashed />
        {comps.map(([x, y, ic, n, tone], i) => {
          const on = step === i + 1 || step >= 4 || step === 0
          return (
            <g key={n} opacity={on ? 1 : 0.35}>
              <Block x={x} y={y} a={36} h={22} tone={tone} icon={ic} iconSize={22} pulse={step === i + 1 ? pulse(t) : 0} />
              <Txt x={x} y={y + 58} size={11} w={800}>{n}</Txt>
            </g>
          )
        })}
        <Link pts={[[-124, 30], [-30, -50]]} kind={step >= 1 ? 'flow' : 'off'} arrow="none" color="o" />
        <Link pts={[[124, 30], [30, -50]]} kind={step >= 3 ? 'flow' : 'off'} arrow="none" color="o" />
        <Link pts={[[-120, 50], [120, 50]]} kind={step >= 1 ? 'flow' : 'off'} arrow="none" />
        {step === 1 && <Rings x={-160} y={20} t={t} maxR={80} />}
        {step === 0 && <Pill x={0} y={128} text="participate · connect · synchronise" size={11} tone="info" />}
        {step >= 4 && (
          <g opacity={appear(step, 4, st)}>
            {chars.map((c, i) => <Pill key={c.n} x={-195 + i * 130} y={130} text={c.n} icon={c.ic} size={9.5} tone="good" />)}
          </g>
        )}
        {step === 5 && (
          <g className="fade-in">
            <Ico name="car" x={-70 + ((t * 30) % 140)} y={-130} size={26} />
            <Pill x={150} y={-130} text="computing while moving" size={9.5} tone="warn" />
          </g>
        )}
      </g>
    )
  },
  Notes: N.fundamentalsNotes,
  Extras: () => {
    const items: [string, number][] = [['Android OS', 2], ['A 5G base station', 0], ['Lithium-ion battery', 1], ['A banking app', 2], ['Wi-Fi protocol (802.11)', 0], ['Touchscreen and accelerometer', 1], ['SMS centre in the operator network', 0], ['The phone’s GPS receiver chip', 1]]
    const names = ['Communication', 'Hardware', 'Software']
    const [i, setI] = useState(0)
    const [pick, setPick] = useState<number | null>(null)
    const it = items[i % items.length]
    return (
      <>
        <Section kind="formula" n="2" title="Components and characteristics">
          <Tiles>
            <Card tone="b" title="Mobile communication"><p>Infrastructure for seamless, reliable communication: networks, protocols, services, bandwidth, portals.</p></Card>
            <Card tone="o" title="Mobile hardware"><p>Mobile devices or device components that receive or access the service: phones, laptops, tablets, wearables.</p></Card>
            <Card tone="v" title="Mobile software"><p>The programs that run on the hardware: the mobile OS and the applications.</p></Card>
          </Tiles>
          <Table head={['Characteristic', 'Meaning']} rows={chars.map((c) => [c.n, c.d])} />
          <Callout kind="exam">Typical question: “Define mobile computing and explain its three main components.” Give the definition, then <em>communication, hardware, software</em>, each with one sentence and one example.</Callout>
        </Section>
        <Section kind="play" n="3" title="Which component?">
          <Play title={`Item ${(i % items.length) + 1} of ${items.length}`}>
            <p><strong>{it[0]}</strong></p>
            <div className="row" style={{ marginTop: 8 }}>{names.map((n, k) => <button key={n} className={'btn-pop' + (pick === k ? '' : ' btn-pop--alt')} disabled={pick !== null} onClick={() => setPick(k)}>{n}</button>)}</div>
            {pick !== null && <div className={'fb ' + (pick === it[1] ? 'ok' : 'no')}><strong>{pick === it[1] ? 'Correct.' : `It belongs to ${names[it[1]].toLowerCase()}.`}</strong></div>}
            {pick !== null && <button className="btn-pop" style={{ marginTop: 8 }} onClick={() => { setPick(null); setI((x) => x + 1) }}>Next →</button>}
          </Play>
        </Section>
        <Section kind="check" n="4" title="Check yourself">
          <MCQ id="mcf-1" q="Which list gives the three components of mobile computing?" opts={['Sender, channel, receiver', 'Mobile communication, mobile hardware, mobile software', 'Physical, data link, network', 'Portability, connectivity, individuality']} answer={1} why="Communication (infrastructure), hardware (devices) and software (OS and apps)." />
          <MCQ id="mcf-2" q="A laptop used in one hotel today and another hotel tomorrow, never while travelling, is an example of…" opts={['Truly mobile computing', 'Nomadic computing', 'Pervasive computing', 'Fixed wireless']} answer={1} why="Nomadic: computing at different locations but not on the move. No session has to survive movement." />
          <MCQ id="mcf-3" q="‘The device adapts to the user’s preferences and context’ describes…" opts={['Portability', 'Connectivity', 'Social interactivity', 'Individuality']} answer={3} why="Individuality: the system adapts to the individual user." />
        </Section>
        <Takeaways items={['Definition: computation on a mobile device with distributed servers that participate, connect and synchronise through mobile protocols.', 'Three components: mobile communication, mobile hardware, mobile software.', 'Four characteristics: portability, connectivity, social interactivity, individuality.', 'Nomadic = use at different places; mobile = use while moving.']} />
      </>
    )
  },
}

/* =========================================================================
   2.1 Architecture: tiers and middleware
   ========================================================================= */
const tiers = [
  { label: 'Tier 3 · Data', tone: 'green' as Tone, note: 'database, enterprise server' },
  { label: 'Tier 2 · Application', tone: 'blue' as Tone, note: 'business logic, sync, gateway' },
  { label: 'Tier 1 · Presentation', tone: 'orange' as Tone, note: 'UI on the device' },
]
const architecture: LessonDef = {
  id: 'mc-architecture', module: MOD, title: 'Mobile computing architecture: tiers, middleware and adaptation', minutes: 13, level: 'Core',
  lede: 'Mobile apps split their work across tiers so that the small, battery-powered device does only what it must. The middle tier, the middleware, is where the mobile magic happens.',
  chips: [{ label: 'Tier', icon: 'grid' }, { label: 'Runs on', icon: 'server' }, { label: 'Job', icon: 'bolt' }],
  legend: [{ color: '#e8834d', label: 'presentation' }, { color: '#2f86ce', label: 'application' }, { color: '#2f8a43', label: 'data' }],
  learn: ['Draw 2-tier and 3-tier client–server architectures', 'Say what each tier does and where it runs', 'Count tiers in an N-tier design', 'List what mobile middleware provides'],
  terms: [['Middleware', 'Software linking application components with network-distributed components: discovery, sync, adaptation, messaging.'], ['Hoarding', 'Pre-loading data onto the device before a disconnection so it can keep working offline.'], ['Synchronisation', 'Keeping the device’s local copy and the server copy consistent.'], ['Adapter', 'Software converting data from one format or protocol to another.']],
  steps: [
    { title: 'What the architecture must cover', tag: 'idea', vals: ['—', '—', 'Languages, OS, middleware'],
      body: <><p>Kamal lists the requirements for programming a mobile device: <strong>programming languages</strong> (Java/J2ME, Kotlin, Swift, C/C++), <strong>OS functions</strong> (scheduling, memory, communication interfaces, GUI libraries) and <strong>middleware</strong>.</p><p>The overall structure is client–server, split into tiers.</p></>, changed: ['Three requirements'] },
    { title: 'Two-tier client–server', tag: 'technique', vals: ['2 tiers', 'Device + server', 'Client talks to DB server'],
      body: <><p>The client (the mobile app) talks directly to a server holding the data. Simple, but the device does more work and every query crosses the slow radio link.</p><p><strong>Fat client</strong>: much logic on the device. <strong>Thin client</strong>: device mostly displays.</p></>, changed: ['Client ↔ server'] },
    { title: 'Tier 1: presentation', tag: 'technique', vals: ['Tier 1', 'Mobile device', 'UI, input, local cache'],
      body: <><p>The <strong>user interface</strong> on the device: screens, touch input, rendering, input validation, and a <strong>local copy</strong> of the data it needs (hoarded for offline work).</p></>, changed: ['UI on the device'] },
    { title: 'Tier 2: application', tag: 'technique', vals: ['Tier 2', 'App server / middleware', 'Business logic, sync'],
      body: <><p>The <strong>business logic</strong> and middleware: authentication, transactions, protocol conversion, compression and transcoding, a <strong>synchronisation server</strong>, push notification gateways.</p><p>It protects the device from slow, heavy database queries over the radio link.</p></>, changed: ['Logic and middleware'] },
    { title: 'Tier 3: data', tag: 'technique', vals: ['Tier 3', 'Enterprise server', 'Database'],
      body: <><p>The <strong>database</strong> and enterprise systems (Oracle, DB2, PostgreSQL). Only <strong>local copies</strong> of records live on devices; tier 2 synchronises them.</p></>, changed: ['Database at the back'] },
    { title: 'N-tier and middleware', tag: 'formula', vals: ['N tiers', '2 + in-between servers', 'Discovery, sync, adaptation'],
      body: <><p>With more in-between servers (presentation server, application server, multimedia server) you get an <strong>N-tier</strong> design: <Hl>tiers = 2 + number of in-between servers</Hl>.</p><p>Middleware provides <strong>service discovery</strong>, <strong>adaptation</strong> (adapters converting formats), <strong>caching and hoarding</strong>, <strong>synchronisation</strong> and messaging/RPC.</p></>, changed: ['Count the servers'] },
  ],
  scene: ({ step, t }) => {
    if (step <= 1) {
      return (
        <g>
          <Phone x={-150} y={70} scale={1.3} glow label="client (app)" />
          <Block x={150} y={20} a={44} h={40} tone={step === 1 ? 'green' : 'slab'} icon="db" label={step === 1 ? 'DB server' : 'server'} />
          {step === 1 && <Flow a={[-130, 30]} b={[100, 20]} t={t} label="queries over radio" both />}
          {step === 0 && <><Pill x={-150} y={-60} text="languages: Java, Kotlin, Swift" size={10} tone="info" /><Pill x={0} y={-110} text="OS functions" size={10} tone="info" /><Pill x={150} y={-60} text="middleware" size={10} tone="info" /></>}
          {step === 1 && <><Pill x={-150} y={-40} text="fat or thin client" size={10} tone="warn" /><Pill x={0} y={130} text="2-tier: every query crosses the slow link" size={10} tone="bad" /></>}
        </g>
      )
    }
    const act = step === 2 ? 2 : step === 3 ? 1 : step === 4 ? 0 : [0, 1, 2]
    return (
      <g>
        <Stack x={-50} y={118} layers={tiers} active={act} t={t} a={84} h={16} gap={100} labelSize={11} notes="right" />
        <Phone x={-230} y={120} scale={1.1} glow label="device" />
        <Link pts={[[-210, 100], [-150, 100]]} kind="flow" arrow="both" color="o" />
        {step === 5 && (
          <g className="fade-in">
            {['discovery', 'adaptation', 'sync', 'caching'].map((m, i) => <Pill key={m} x={200} y={-60 + i * 30} text={m} size={10} tone="violet" />)}
            <Pill x={0} y={-150} text="tiers = 2 + in-between servers" size={11} tone="warn" />
          </g>
        )}
      </g>
    )
  },
  Notes: N.architectureNotes,
  Extras: () => (
    <>
      <Section kind="formula" n="2" title="The three tiers">
        <Table head={['Tier', 'Where it runs', 'Responsibilities', 'Mobile-specific concern']} rows={[
          ['1 · Presentation', 'Mobile device (app, browser)', 'UI rendering, input, validation, local copy of data', 'Small screen, offline use, battery'],
          ['2 · Application', 'Application / middleware servers', 'Business logic, authentication, sync server, protocol conversion, compression, push', 'Shields the device from slow, heavy queries'],
          ['3 · Data', 'Enterprise / database servers', 'Database, transactions, master copy of records', 'Only local copies on devices; consistency'],
        ]} />
        <Tiles>
          <Card tone="o" title="Middleware services"><ul><li>Service discovery (Bluetooth SDP, nearby hotspot)</li><li>Adaptation and context awareness</li><li>Caching and hoarding</li><li>Synchronisation (one-to-one, one-to-many)</li><li>Messaging, RPC / RMI</li></ul></Card>
          <Card tone="b" title="Why three tiers for mobile?"><ul><li>The device stays light (thin client)</li><li>Less data crosses the radio link</li><li>Logic can change without updating every phone</li><li>The database is protected behind tier 2</li></ul></Card>
        </Tiles>
      </Section>
      <Section kind="check" n="3" title="Exercises">
        <Num id="arch-1" q="A design has a client device, a presentation server, an application server and a database server. How many tiers is it?" answer={4} abs={0} hint="Count in-between servers between the client and the database." solution={<>Two in-between servers (presentation, application). Tiers = 2 + 2 = <strong>4</strong>.</>} />
        <MCQ id="arch-2" q="Which tier holds the synchronisation server that keeps device copies consistent with the enterprise database?" opts={['Presentation tier', 'Application (middle) tier', 'Data tier', 'None: devices sync directly']} answer={1} why="The synchronisation-cum-application server sits in tier 2 and retrieves records from tier 3 using business logic." />
        <MCQ id="arch-3" q="Pre-loading the data a salesperson will need before a flight is called…" opts={['Hoarding', 'Handover', 'Roaming', 'Multiplexing']} answer={0} why="Hoarding fills the local cache before a planned disconnection." />
      </Section>
      <Takeaways items={['2-tier: client ↔ server. 3-tier: presentation (device) ↔ application/middleware ↔ data (database).', 'N-tier: tiers = 2 + number of in-between servers.', 'Middleware: discovery, adaptation, caching/hoarding, synchronisation, messaging.']} />
    </>
  ),
}

/* =========================================================================
   2.2 Mobile devices
   ========================================================================= */
const ladder: [string, string][] = [['Sensor', 'eye'], ['Embedded controller', 'bolt'], ['Pager', 'radio'], ['Mobile phone', 'phone'], ['PDA', 'book'], ['Pocket computer', 'grid'], ['Notebook / laptop', 'laptop']]
const devices: LessonDef = {
  id: 'mobile-devices', module: MOD, title: 'Mobile devices: from sensors to smartphones', minutes: 12, level: 'Core',
  lede: 'There is no sharp classification of mobile devices, but the textbook ladder (by increasing performance) and Kamal’s smart systems cover every exam example.',
  chips: [{ label: 'Device', icon: 'phone' }, { label: 'Performance', icon: 'bars' }, { label: 'Limitation', icon: 'battery' }],
  legend: [{ color: '#e8834d', label: 'current device' }],
  learn: ['Order Schiller’s device classes by performance', 'Describe smart systems: smartcards, labels, tokens, sensors, actuators', 'List the parts inside a smartphone', 'Explain the limitations of mobile devices'],
  terms: [['PDA', 'Personal digital assistant: pen-input pocket organiser with calendar, notes, mail.'], ['Smartcard', 'A card with an embedded chip; the SIM is one. Contact or contactless.'], ['RFID / smart label', 'A tiny tag with an antenna that returns an ID when a reader powers it by radio.'], ['SoC', 'System on chip: CPU, GPU, modem and more on one chip.']],
  steps: [
    { title: 'A ladder of performance', tag: 'idea', vals: ['7 classes', 'low → high', '—'],
      body: <><p>Schiller grades mobile and wireless devices by increasing CPU, memory, display and input: <strong>sensor → embedded controller → pager → mobile phone → PDA → pocket computer → notebook/laptop</strong>.</p><p>There is no sharp line; manufacturers keep inventing categories.</p></>, changed: ['Seven rungs'] },
    { title: 'Sensors & embedded controllers', tag: 'technique', vals: ['Sensor, controller', 'lowest', 'Battery, tiny CPU'],
      body: <><p>A <strong>sensor</strong> just transmits state (a door switch telling your phone not to ring). <strong>Embedded controllers</strong> sit in keyboards, headsets, washing machines, TVs. Schiller’s joke: a hair dryer that switches off when the phone rings.</p></>, changed: ['Simple devices that talk'] },
    { title: 'Pagers, phones, PDAs', tag: 'technique', vals: ['Pager → PDA', 'middle', 'Small display, input'],
      body: <><p><strong>Pager</strong>: receive-only short text. <strong>Mobile phone</strong>: voice + SMS, now with colour touch screens and browsers. <strong>PDA</strong>: calendar, notes, mail, pen input with handwriting recognition.</p></>, changed: ['From receive-only to organiser'] },
    { title: 'Pocket computers & laptops', tag: 'technique', vals: ['Pocket PC → laptop', 'highest', 'Battery life'],
      body: <><p><strong>Pocket computers</strong> add tiny keyboards and simple office software. <strong>Laptops</strong> run desktop software; the only differences are size, weight and battery. Today’s <strong>smartphones and tablets</strong> combine phone, PDA and pocket computer.</p></>, changed: ['Desktop power in a bag'] },
    { title: 'Smart systems (Kamal)', tag: 'technique', vals: ['Smart systems', '—', 'Cost, security'],
      body: <><p><strong>Smartcards</strong> (SIM, bank cards; contact or contactless), <strong>smart labels</strong> (RFID tags), <strong>smart tokens</strong> (USB keys), <strong>sensors and actuators</strong> (robots, cars), <strong>smart appliances</strong> and <strong>set-top boxes</strong>.</p></>, changed: ['Computing in cards and labels'] },
    { title: 'Inside a smartphone', tag: 'technique', vals: ['Smartphone', 'high', '—'],
      body: <><p>An <strong>SoC</strong> (ARM CPU, GPU, modem), RAM and flash storage, a touch display, a battery, <strong>radios</strong> (cellular, Wi-Fi, Bluetooth, NFC, GNSS) and <strong>sensors</strong> (accelerometer, gyroscope, magnetometer, proximity, light, camera, microphone).</p></>, changed: ['Many radios, many sensors'] },
    { title: 'Device limitations', tag: 'problem', vals: ['all', '—', 'Energy, memory, UI…'],
      body: <><p><strong>Energy</strong> is the big one: battery capacity grows slowly and radio transmission is costly. Also <strong>small memory</strong> (no hard disk), small screen and keyboard, limited <strong>range</strong> (low transmit power), patchy <strong>connectivity</strong>, easy <strong>theft or loss</strong>, and limited <strong>bandwidth</strong>.</p></>, changed: ['What holds devices back'] },
  ],
  scene: ({ step, t }) => {
    const hi = step === 1 ? [0, 1] : step === 2 ? [2, 3, 4] : step === 3 ? [5, 6] : step === 0 ? [0, 1, 2, 3, 4, 5, 6] : []
    if (step <= 3) return (
      <g>
        <Link pts={[[-260, 120], [262, -80]]} arrow="end" kind="off" />
        <Txt x={250} y={-92} size={10} w={800} anchor="end">performance →</Txt>
        {ladder.map(([n, ic], i) => {
          const x = -230 + i * 74, y = 104 - i * 26
          const on = hi.includes(i)
          return (
            <g key={n} opacity={on ? 1 : 0.35}>
              <Block x={x} y={y} a={22 + i * 2} h={8 + i * 5} tone={on ? 'orange' : 'slab'} icon={ic} iconSize={14 + i} pulse={on && step > 0 ? pulse(t) : 0} />
              <Txt x={x} y={y + 40 + i * 6} size={9} w={800}>{n}</Txt>
            </g>
          )
        })}
      </g>
    )
    if (step === 4) return (
      <g>
        {[['Smartcard', 'lock', -200, -40], ['Smart label (RFID)', 'box', -70, -90], ['Smart token', 'bolt', 70, -90], ['Sensor / actuator', 'eye', 200, -40], ['Smart appliance', 'home', -130, 70], ['Set-top box', 'film', 130, 70]].map(([n, ic, x, y]) => (
          <g key={n as string}><Node x={x as number} y={y as number} icon={ic as string} tone="teal" label={n as string} a={26} h={12} on t={t} /></g>
        ))}
        <Rings x={0} y={0} t={t} maxR={60} />
      </g>
    )
    if (step === 5) return (
      <g>
        <Phone x={0} y={60} scale={3.2} glow />
        {[['SoC (CPU, GPU, modem)', -190, -110], ['RAM + flash', -210, -40], ['touch display', -200, 30], ['battery', -170, 100], ['cellular · Wi-Fi · BT · NFC · GNSS', 170, -110], ['accelerometer · gyro · compass', 180, -40], ['camera · mic · proximity · light', 180, 30], ['speaker · vibration', 160, 100]].map(([n, x, y]) => (
          <g key={n as string}><Link pts={[[(x as number) > 0 ? 30 : -30, (y as number) / 2], [(x as number) > 0 ? (x as number) - 110 : (x as number) + 90, y as number]]} arrow="none" kind="dash" /><Pill x={x as number} y={y as number} text={n as string} size={9} tone="info" /></g>
        ))}
      </g>
    )
    return (
      <g>
        <Phone x={0} y={40} scale={2} />
        <Ico name="battery" x={0} y={-60} size={46} stroke="#c0392b" />
        {['energy', 'memory', 'small UI', 'range', 'connectivity', 'theft / loss', 'bandwidth'].map((n, i) => {
          const ang = -Math.PI / 2 + (i / 7) * Math.PI * 2
          return <Pill key={n} x={Math.cos(ang) * 210} y={20 + Math.sin(ang) * 110} text={n} size={10} tone="bad" />
        })}
      </g>
    )
  },
  Notes: N.devicesNotes,
  Extras: () => (
    <>
      <Section kind="worked" n="2" title="The device classes at a glance">
        <Table head={['Class', 'What it does', 'Example']} rows={[
          ['Sensor', 'Transmits state information, no user interaction', 'Door switch, temperature sensor'],
          ['Embedded controller', 'Simple controller inside an appliance', 'Keyboard, headset, washing machine, TV'],
          ['Pager', 'Receive-only short text messages', 'Hospital pager'],
          ['Mobile phone', 'Voice and messages; today browser and touchscreen', 'Feature phone'],
          ['PDA', 'Organiser: calendar, notes, mail; pen input', 'Palm, Pocket PC'],
          ['Pocket computer', 'Tiny keyboard, colour display, simple office apps', 'Handheld PC'],
          ['Notebook / laptop', 'Desktop performance on battery; tablet PCs', 'Laptop, tablet'],
          ['Smartphone / tablet / wearable', 'Combines all the above with many radios and sensors', 'Android, iPhone, smartwatch'],
        ]} />
        <Tiles>
          <Card tone="r" title="Quality and security of service"><ul><li>Accessibility (dead zones, shadowing)</li><li>Range (low transmit power)</li><li>Connectivity (errors, handovers)</li><li>Security (eavesdropping, theft)</li><li>Mobility (signalling overhead)</li></ul></Card>
          <Card tone="a" title="Energy"><ul><li>Battery capacity grows slowly</li><li>Transmit uses the most energy; sleep the least</li><li>Fixes: DVFS, sleep modes, offloading, ARM low-power cores</li></ul></Card>
          <Card tone="b" title="Hardware"><ul><li>Flash memory, no hard disk</li><li>Limited RAM and storage</li><li>Limited, shared bandwidth</li><li>Small screen and keyboard</li></ul></Card>
        </Tiles>
      </Section>
      <Section kind="check" n="3" title="Check yourself">
        <MCQ id="dev-1" q="Which device class can only receive short messages and cannot send?" opts={['PDA', 'Pager', 'Sensor', 'Pocket computer']} answer={1} why="A pager is a simple receiver with a tiny display." />
        <MCQ id="dev-2" q="A GSM SIM is an example of a…" opts={['Smart label', 'Smartcard', 'Set-top box', 'Actuator']} answer={1} why="The SIM is a smartcard: a chip with memory and processing that stores the subscriber identity and keys." />
        <MCQ id="dev-3" q="Which is the most critical limitation of mobile devices according to both Schiller and Kamal?" opts={['Screen colour depth', 'Energy (battery) supply', 'Number of buttons', 'Weight of the charger']} answer={1} why="More features and higher performance drain the battery faster, and wireless transmission itself consumes a lot of energy." />
      </Section>
      <Takeaways items={['Schiller’s ladder: sensor → embedded controller → pager → mobile phone → PDA → pocket computer → notebook/laptop.', 'Kamal’s smart systems: smartcards, smart labels (RFID), smart tokens, sensors & actuators, smart appliances, set-top boxes.', 'Limitations: energy first; then memory, small UI, range, connectivity, security/theft, bandwidth.']} />
    </>
  ),
}

/* =========================================================================
   2.2 Mobile operating systems
   ========================================================================= */
const android = [
  { label: 'Linux kernel', tone: 'slab' as Tone, note: 'drivers, power, Binder IPC, security' },
  { label: 'Hardware abstraction (HAL)', tone: 'teal' as Tone, note: 'camera, Bluetooth, sensors modules' },
  { label: 'Native libs + ART', tone: 'green' as Tone, note: 'SQLite, OpenGL, WebKit; Android Runtime' },
  { label: 'Java API framework', tone: 'blue' as Tone, note: 'activities, content providers, notifications' },
  { label: 'System & user apps', tone: 'orange' as Tone, note: 'phone, SMS, browser, your app' },
]
const ios = [
  { label: 'Core OS (XNU)', tone: 'slab' as Tone, note: 'kernel, drivers, security, power' },
  { label: 'Core Services', tone: 'teal' as Tone, note: 'networking, SQLite, iCloud, location' },
  { label: 'Media', tone: 'green' as Tone, note: 'graphics, audio, video' },
  { label: 'Cocoa Touch', tone: 'blue' as Tone, note: 'UIKit / SwiftUI, touch, notifications' },
]
const mobileOS: LessonDef = {
  id: 'mobile-os', module: MOD, title: 'Mobile operating systems: Android, iOS and the rest', minutes: 14, level: 'Core',
  lede: 'A mobile OS does what any OS does, plus four things a desktop OS barely worries about: battery, small memory without swap, always-on radios, and untrusted apps.',
  chips: [{ label: 'OS', icon: 'phone' }, { label: 'Layer', icon: 'grid' }, { label: 'Mobile concern', icon: 'battery' }],
  legend: [{ color: '#e3ae3c', label: 'active layer' }],
  learn: ['List the functions of a mobile OS', 'Draw the Android stack and the iOS layers', 'Compare Android and iOS', 'Name the older mobile OSs and their makers'],
  terms: [['ART', 'Android Runtime: compiles app bytecode (DEX) to native code ahead of time and just in time.'], ['XNU', 'The hybrid kernel of iOS and macOS (Mach + BSD).'], ['Sandbox', 'Each app runs isolated with its own identity and permissions.'], ['Low memory killer', 'Kills background apps when RAM is low, because phones do not swap to flash.']],
  steps: [
    { title: 'What a mobile OS does', tag: 'idea', vals: ['any', 'all', 'functions'],
      body: <><p>Kamal’s list: run applications <strong>without caring about the hardware</strong>, <strong>schedule</strong> multiple tasks, manage <strong>tasks and memory</strong>, provide <strong>communication interfaces</strong> (radios, USB), <strong>GUI libraries</strong> and <strong>middleware</strong>.</p></>, changed: ['Classic OS duties'] },
    { title: 'What makes it “mobile”', tag: 'problem', vals: ['any', 'all', 'battery, RAM, radio, security'],
      body: <><p><strong>Power management</strong> (sleep states, Doze), <strong>memory without swap</strong> (flash wears out, so background apps are killed), <strong>real-time radio</strong> handling, an <strong>app lifecycle</strong> (apps are paused and resumed), and a <strong>security sandbox</strong> with permissions.</p></>, changed: ['Four mobile pressures'] },
    { title: 'Android: kernel and HAL', tag: 'technique', vals: ['Android', 'kernel, HAL', 'drivers, power'],
      body: <><p>Google’s open-source OS. At the bottom a <strong>Linux kernel</strong> (drivers, power management, Binder IPC). Above it the <strong>hardware abstraction layer</strong> lets the framework use any vendor’s camera or sensors.</p></>, changed: ['Bottom of the stack'] },
    { title: 'Android: runtime, framework, apps', tag: 'technique', vals: ['Android', 'ART → apps', 'Kotlin / Java'],
      body: <><p><strong>Native libraries</strong> (SQLite, OpenGL, WebKit) and the <strong>Android Runtime (ART)</strong>, which compiles DEX bytecode to native code (it replaced the Dalvik VM). On top: the <strong>Java API framework</strong> and the <strong>apps</strong>, written in Kotlin or Java.</p></>, changed: ['Top of the stack'] },
    { title: 'iOS: four layers', tag: 'technique', vals: ['iOS', 'Core OS → Cocoa Touch', 'Swift / Obj-C'],
      body: <><p>Apple’s closed OS, iPhone only. <strong>Core OS</strong> (the XNU kernel), <strong>Core Services</strong>, <strong>Media</strong>, and <strong>Cocoa Touch</strong> (touch UI frameworks). Apps are written in Swift or Objective-C and compiled to native ARM code.</p></>, changed: ['iOS layered architecture'] },
    { title: 'The rest of the family', tag: 'technique', vals: ['others', '—', 'history'],
      body: <><p><strong>Symbian</strong> (Nokia; pre-emptive multitasking), <strong>Windows CE / Mobile / Phone</strong> (Microsoft), <strong>Palm OS</strong> (PDAs), <strong>BlackBerry OS</strong> (RIM), <strong>Linux-based</strong> (Maemo, MeeGo, Tizen, KaiOS) and Huawei’s <strong>HarmonyOS</strong>.</p></>, changed: ['Most are history now'] },
  ],
  scene: ({ step, t }) => {
    if (step <= 1) return (
      <g>
        <Phone x={0} y={70} scale={2.6} glow />
        {(step === 0 ? ['run apps on any hardware', 'scheduling', 'tasks & memory', 'communication interfaces', 'GUI libraries', 'middleware'] : ['power management', 'no swap: kill apps', 'radio in real time', 'app lifecycle', 'sandbox & permissions']).map((n, i, arr) => {
          const ang = -Math.PI / 2 + (i / arr.length) * Math.PI * 2
          return <Pill key={n} x={Math.cos(ang) * 205} y={10 + Math.sin(ang) * 115} text={n} size={10} tone={step === 0 ? 'info' : 'warn'} />
        })}
      </g>
    )
    if (step <= 3) return <g><Stack x={-80} y={122} layers={android} active={step === 2 ? [0, 1] : [2, 3, 4]} t={t} a={72} h={12} gap={54} labelSize={9.5} /><Pill x={-235} y={-140} text="Android" size={12} tone="good" /></g>
    if (step === 4) return <g><Stack x={-80} y={110} layers={ios} active={[0, 1, 2, 3]} t={t} a={72} h={12} gap={66} labelSize={10} notes="right" /><Pill x={-235} y={-140} text="iOS" size={12} tone="good" /></g>
    return (
      <g>
        {[['Symbian', 'Nokia'], ['Windows Mobile', 'Microsoft'], ['Palm OS', 'Palm'], ['BlackBerry OS', 'RIM'], ['Tizen / KaiOS', 'Linux-based'], ['HarmonyOS', 'Huawei']].map(([n, by], i) => {
          const x = -190 + (i % 3) * 190, y = -60 + Math.floor(i / 3) * 120
          return <Node key={n} x={x} y={y} icon="phone" tone={i === 5 ? 'teal' : 'slab'} label={n} sub={by} a={30} h={14} />
        })}
      </g>
    )
  },
  Notes: N.mobileOSNotes,
  Extras: () => (
    <>
      <Section kind="formula" n="2" title="Android vs iOS">
        <Table head={['', 'Android', 'iOS']} rows={[
          ['Maker / licence', 'Google; open source (AOSP)', 'Apple; closed source'],
          ['Kernel', 'Linux (monolithic)', 'XNU (hybrid Mach + BSD)'],
          ['Layers', 'Kernel → HAL → native libs + ART → Java API framework → apps', 'Core OS → Core Services → Media → Cocoa Touch'],
          ['App languages', 'Kotlin, Java (C/C++ via NDK)', 'Swift, Objective-C'],
          ['Execution', 'ART compiles DEX bytecode to native code', 'Compiled ahead of time to native ARM code'],
          ['Hardware', 'Thousands of devices from many makers', 'Apple devices only'],
          ['App distribution', 'Google Play and other stores, side-loading', 'App Store'],
          ['Memory pressure', 'Low memory killer ends background apps', 'Jetsam ends background apps'],
          ['Security', 'Each app its own Linux user ID, permissions', 'Sandbox containers, code signing, entitlements'],
        ]} />
        <Callout kind="idea" title="Why no swap file?">Desktop OSs page memory out to disk. Phones use flash storage, which wears out with many writes and costs energy, so a mobile OS <strong>kills background apps</strong> instead and restores their saved state when you return.</Callout>
      </Section>
      <Section kind="check" n="3" title="Check yourself">
        <MCQ id="os-1" q="Which layer sits directly on top of the Linux kernel in Android?" opts={['Java API framework', 'Hardware abstraction layer (HAL)', 'Cocoa Touch', 'System apps']} answer={1} why="Kernel → HAL → native libraries and ART → Java API framework → apps." />
        <MCQ id="os-2" q="Cocoa Touch is the top layer of…" opts={['Android', 'Symbian', 'iOS', 'Windows CE']} answer={2} why="iOS layers: Core OS, Core Services, Media, Cocoa Touch." />
        <MCQ id="os-3" q="What does a mobile OS usually do when RAM runs out?" opts={['Swap memory pages to flash', 'Kill background applications', 'Turn off the radio', 'Reboot']} answer={1} why="Flash wear and energy cost make swapping unattractive; the low-memory killer (Android) or Jetsam (iOS) ends background apps." />
        <MCQ id="os-4" q="Which OS was Nokia’s main smartphone platform in the 2000s?" opts={['Palm OS', 'Symbian', 'BlackBerry OS', 'Tizen']} answer={1} why="Symbian, a pre-emptive multitasking OS used by Nokia and Sony Ericsson." />
      </Section>
      <Takeaways items={['OS functions: hardware independence, scheduling, task and memory management, communication interfaces, GUI libraries, middleware.', 'Mobile pressures: power, memory without swap, radios, app lifecycle, sandboxing.', 'Android: Linux kernel → HAL → native libs + ART → Java API framework → apps. iOS: Core OS → Core Services → Media → Cocoa Touch.', 'Older OSs: Symbian, Windows CE/Mobile, Palm OS, BlackBerry OS; Linux-based Tizen and KaiOS; HarmonyOS.']} />
    </>
  ),
}

export const CH2A: LessonDef[] = [fundamentals, architecture, devices, mobileOS]
void Tower; void Hl
