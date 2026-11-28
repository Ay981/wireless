// Chapter 4 (IEEE 802.11) lessons. Written, but not linked into the site yet: the mid exam covers Chapters 1–3.
// To publish them, add a Chapter 4 entry to CHAPTERS and a module using CH4WLAN in src/lessons/index.ts.
import { useState } from 'react'
import { Block, Ico, Link, Phone, Pill, Rings, Tile, Txt, Building, type LessonDef, type Tone } from '../ui/stage'
import { Callout, Hl, MCQ, Num, Play, Readouts, Section, Seg, Table, Takeaways, Tile as Card, Tiles, T } from '../ui/kit'
import { Stack, Hub, Lanes, Node, Range, Fields, Flow, pulse } from '../ui/scenes'

const MOD = 'WLAN & IEEE 802.11'

/* =========================================================================
   4.1 WLAN overview
   ========================================================================= */
const goals = ['Global operation', 'Low power', 'Licence-free', 'Robust transmission', 'Spontaneous cooperation', 'Easy to use', 'Protect investment', 'Safety & security', 'Transparent to apps']
const wlanOverview: LessonDef = {
  id: 'wlan-overview', module: MOD, title: 'WLAN overview: advantages, disadvantages, design goals, IR vs radio', minutes: 13, level: 'Exam',
  lede: 'A wireless LAN replaces office cabling inside a building or campus and is run by its owner, not an operator. Schiller lists five advantages, four disadvantages and nine design goals: classic exam lists.',
  chips: [{ label: 'List', icon: 'grid' }, { label: 'Item', icon: 'check' }],
  legend: [{ color: '#2f8a43', label: 'advantage' }, { color: '#d9577a', label: 'disadvantage' }],
  learn: ['List five advantages and four disadvantages of WLANs', 'List the nine WLAN design goals', 'Compare infrared and radio transmission for WLANs'],
  terms: [['WLAN', 'Wireless local area network: building, campus or room scale, operated by the owner.'], ['IrDA', 'Infrared Data Association: line-of-sight infrared links, 115 kbit/s to 4 Mbit/s.'], ['War driving', 'Driving around looking for unsecured WLANs.']],
  steps: [
    { title: 'What a WLAN is', tag: 'idea', vals: ['WLAN', 'building / campus'],
      body: <><p>WLANs cover a <strong>building, a campus or a room</strong> and are operated by individuals or companies, not big network providers. Goals: <Hl>replace office cabling</Hl>, give tetherless internet access, and allow ad hoc communication in meetings.</p></>, changed: ['Room-to-campus scale'] },
    { title: 'Five advantages', tag: 'solution', vals: ['Advantages', 'flexibility, planning, design, robustness, cost'],
      body: <><p><strong>Flexibility</strong>: communicate anywhere in coverage; radio goes through walls. <strong>Planning</strong>: ad hoc networks need none. <strong>Design</strong>: small devices without cables; hidden in historic buildings. <strong>Robustness</strong>: survives disasters and pulled plugs. <strong>Cost</strong>: after the first access point, extra users cost nothing (lecture halls, airports); no plugs wear out.</p></>, changed: ['Why go wireless'] },
    { title: 'Four disadvantages', tag: 'problem', vals: ['Disadvantages', 'QoS, proprietary, restrictions, safety & security'],
      body: <><p><strong>Quality of service</strong>: lower bandwidth, higher error rates (10⁻⁴ vs 10⁻¹² for fibre), more delay. <strong>Proprietary solutions</strong>: vendor extensions only work with the same vendor. <strong>Restrictions</strong>: national regulations, low power, licence-free bands differ by country. <strong>Safety and security</strong>: interference with medical equipment, radiation limits, easy eavesdropping.</p></>, changed: ['What you give up'] },
    { title: 'Nine design goals', tag: 'technique', vals: ['Design goals', '9'],
      body: <><p>Global operation · low power · licence-free operation · robust transmission · simplified spontaneous cooperation · easy to use · protection of investment (interwork with wired LANs) · safety and security · transparency for applications.</p></>, changed: ['What a good WLAN must be'] },
    { title: 'Infrared vs radio', tag: 'technique', vals: ['IR vs radio', 'two technologies'],
      body: <><p><strong>Infrared</strong> (≈ 900 nm): cheap LEDs and photodiodes, no licence, easy shielding, no electrical interference; but low bandwidth (IrDA 115 kbit/s – 4 Mbit/s), blocked by walls, needs line of sight.</p><p><strong>Radio</strong> (e.g. 2.4 GHz ISM): covers larger areas, penetrates thin walls, no LOS needed, higher rates; but interference, regulated bands, shielding is hard. Radio won.</p></>, changed: ['Light vs radio waves'] },
  ],
  scene: ({ step, t }) => {
    if (step === 0) return (
      <g>
        <Building x={-60} y={-40} a={70} h={90} label="office / campus" />
        <Node x={-60} y={-60} icon="router" tone="green" a={20} h={10} on t={t} />
        <Rings x={-60} y={-40} t={t} maxR={150} />
        {[[90, 60], [150, 20], [120, 110]].map(([x, y], i) => <Phone key={i} x={x} y={y} scale={0.8} glow />)}
        <Pill x={130} y={-90} text="no cables, owner-operated" size={10.5} tone="info" />
      </g>
    )
    if (step === 1 || step === 2) {
      const items = step === 1 ? ['Flexibility', 'Planning', 'Design', 'Robustness', 'Cost'] : ['Quality of service', 'Proprietary solutions', 'Restrictions', 'Safety & security']
      return <Hub centre={step === 1 ? 'advantages' : 'disadvantages'} icon={step === 1 ? 'check' : 'x'} tone={step === 1 ? 'green' : 'rose'} items={items.map((label) => ({ label }))} active={items.map((_, i) => i)} t={t} rx={210} ry={112} />
    }
    if (step === 3) return <Hub centre="design goals" icon="grid" tone="yellow" items={goals.map((label) => ({ label }))} t={t} rx={225} ry={125} size={9.5} />
    return (
      <g>
        <g transform="translate(-140 0)">
          <Tile x={0} y={40} a={110} tone="slab" opacity={0.5} />
          <Node x={-55} y={30} icon="laptop" a={18} label="IR" />
          <Node x={55} y={30} icon="laptop" a={18} />
          <Link pts={[[-38, 22], [38, 22]]} kind="flow" arrow="both" color="o" />
          <path d="M0,-30 L0,100" stroke="#211e1b" strokeWidth="5" opacity={0.15} />
          <Pill x={0} y={-60} text="needs line of sight" size={9.5} tone="warn" />
        </g>
        <g transform="translate(140 0)">
          <Tile x={0} y={40} a={110} tone="green" opacity={0.3} />
          <Node x={-55} y={30} icon="laptop" a={18} label="radio" />
          <Node x={55} y={30} icon="laptop" a={18} />
          <path d="M0,-30 L0,100" stroke="#211e1b" strokeWidth="5" opacity={0.15} />
          <Rings x={-55} y={30} t={t} maxR={90} />
          <Pill x={0} y={-60} text="through thin walls" size={9.5} tone="good" />
        </g>
      </g>
    )
  },
  Extras: () => (
    <>
      <Section kind="formula" n="2" title="The lists">
        <Tiles>
          <Card tone="g" title="Advantages (5)"><ul><li>Flexibility</li><li>Planning (ad hoc needs none)</li><li>Design (small devices, hidden in walls)</li><li>Robustness (disasters, pulled plugs)</li><li>Cost (extra users free; no worn plugs)</li></ul></Card>
          <Card tone="r" title="Disadvantages (4)"><ul><li>Quality of service (rate, errors, delay)</li><li>Proprietary solutions</li><li>Restrictions (regulation, low power)</li><li>Safety and security</li></ul></Card>
          <Card tone="a" title="Design goals (9)"><ul>{goals.map((g) => <li key={g}>{g}</li>)}</ul></Card>
        </Tiles>
        <Table head={['', 'Infrared', 'Radio']} rows={[
          ['Senders / receivers', 'LEDs or laser diodes / photodiodes', 'Radio transceivers'],
          ['Licence', 'None', 'Only in licence-free bands (ISM)'],
          ['Shielding', 'Simple: a wall is enough', 'Hard'],
          ['Interference', 'None from electrical devices', 'Other senders, electrical devices'],
          ['Range / LOS', 'Short; needs LOS or diffuse light; blocked by walls', 'Larger; penetrates thin walls; no LOS needed'],
          ['Rate', 'IrDA 115 kbit/s, up to 4 Mbit/s', 'e.g. 54 Mbit/s (and far more today)'],
        ]} />
      </Section>
      <Section kind="check" n="3" title="Exam practice">
        <MCQ id="wo-1" tag="Exam question" q="Which is NOT one of Schiller’s WLAN advantages?" opts={['Flexibility', 'Robustness', 'Guaranteed quality of service', 'Cost']} answer={2} why="Quality of service is a disadvantage: lower bandwidth, higher error rate, more delay than wired LANs." />
        <MCQ id="wo-2" tag="Exam question" q="‘WLAN products should interwork with the existing wired LANs by simple bridging’ is the design goal of…" opts={['Global operation', 'Protection of investment', 'Easy to use', 'Low power']} answer={1} why="Protecting the money already invested in wired LANs." />
        <MCQ id="wo-3" tag="Exam question" q="The main reason radio beat infrared for WLANs is…" opts={['Radio is cheaper', 'Infrared is blocked by walls and needs line of sight', 'Infrared needs a licence', 'Radio has no interference']} answer={1} why="WLANs should cover a whole floor and work in a pocket; infrared is easily shielded." />
      </Section>
      <Takeaways items={['Advantages: flexibility, planning, design, robustness, cost.', 'Disadvantages: quality of service, proprietary solutions, restrictions, safety & security.', 'Nine design goals: global operation, low power, licence-free, robust transmission, spontaneous cooperation, easy use, protection of investment, safety & security, transparency for applications.', 'Infrared: cheap, unlicensed, LOS, low rate. Radio: wider coverage, through walls, interference and regulation.']} />
    </>
  ),
}

/* =========================================================================
   4.2 802.11 system architecture
   ========================================================================= */
const wlanArch: LessonDef = {
  id: 'wlan-architecture', module: MOD, title: 'IEEE 802.11 system architecture: STA, AP, BSS, ESS, DS, portal', minutes: 12, level: 'Exam',
  lede: 'Six terms describe every Wi-Fi network: stations, access points, basic service sets, the distribution system, the extended service set and the portal. Draw them once, use them forever.',
  chips: [{ label: 'Element', icon: 'grid' }, { label: 'Mode', icon: 'wifi' }],
  legend: [{ color: '#2f8a43', label: 'access point' }, { color: '#2f86ce', label: 'BSS coverage' }],
  learn: ['Define STA, AP, BSS, DS, ESS and portal', 'Draw an infrastructure ESS and an ad hoc IBSS', 'Explain SSID and BSSID'],
  terms: [['STA', 'Station: a terminal with access mechanisms to the wireless medium.'], ['BSS', 'Basic service set: stations using the same radio frequency (one AP’s cell).'], ['IBSS', 'Independent BSS: an ad hoc network without AP.'], ['ESSID / SSID', 'Network name shared by all BSSs of an ESS.'], ['BSSID', 'Identifier of a BSS: the AP’s MAC address (random in an IBSS).']],
  steps: [
    { title: 'Station (STA)', tag: 'technique', vals: ['STA', 'Infrastructure'],
      body: <><p>A <strong>station</strong> is a terminal with access mechanisms to the wireless medium and radio contact to the access point: a laptop, a phone.</p></>, changed: ['Stations'] },
    { title: 'Access point (AP) and BSS', tag: 'technique', vals: ['AP, BSS', 'Infrastructure'],
      body: <><p>An <strong>access point</strong> is a station integrated into the wireless LAN and the distribution system. The stations using the same radio frequency with one AP form a <strong>basic service set (BSS)</strong>.</p></>, changed: ['One AP, one BSS'] },
    { title: 'Distribution system (DS)', tag: 'technique', vals: ['DS', 'Infrastructure'],
      body: <><p>The <strong>distribution system</strong> interconnects several BSSs via their APs to form one logical network. The standard does not say what it is: usually switched Ethernet, sometimes wireless (WDS).</p></>, changed: ['APs joined by a backbone'] },
    { title: 'ESS and portal', tag: 'technique', vals: ['ESS, portal', 'Infrastructure'],
      body: <><p>The BSSs plus DS form an <strong>extended service set (ESS)</strong> with one name, the <strong>ESSID</strong> (what you see as the Wi-Fi name). A <strong>portal</strong> bridges the ESS to other (wired) networks such as 802.3 Ethernet.</p><p>Roaming between APs of an ESS is invisible to higher layers.</p></>, changed: ['One network name'] },
    { title: 'Ad hoc: the IBSS', tag: 'technique', vals: ['IBSS', 'Ad hoc'],
      body: <><p>Without an AP, stations form an <strong>independent BSS (IBSS)</strong>: they talk directly, only within the same IBSS. Several IBSSs can exist side by side on different frequencies.</p></>, changed: ['No AP at all'] },
    { title: 'Putting it together', tag: 'solution', vals: ['all', 'both'],
      body: <><p>Infrastructure mode: STA ↔ AP ↔ DS ↔ AP ↔ STA, and portal to the wired LAN. Ad hoc mode: STA ↔ STA in an IBSS. Most real networks are infrastructure; ad hoc is used for quick peer links (Wi-Fi Direct is a modern variant).</p></>, changed: ['Both modes'] },
  ],
  scene: ({ step, t }) => {
    if (step === 4) return (
      <g>
        <Range x={-120} y={30} r={130} color="#2f86ce" fill={0.06} />
        <Range x={130} y={30} r={110} color="#7c63d0" fill={0.06} />
        {[[-170, 20], [-90, 60], [-110, -10]].map(([x, y], i) => <Node key={i} x={x} y={y} icon="laptop" tone="blue" a={16} h={8} on={i === 0} t={t} />)}
        {[[100, 20], [170, 50]].map(([x, y], i) => <Node key={i} x={x} y={y} icon="phone" tone="purple" a={16} h={8} />)}
        <Link pts={[[-170, 14], [-90, 54]]} kind="flow" arrow="both" /><Link pts={[[-170, 14], [-110, -16]]} kind="flow" arrow="both" />
        <Link pts={[[100, 14], [170, 44]]} kind="flow" arrow="both" />
        <Pill x={-120} y={-90} text="IBSS 1" size={10.5} tone="info" /><Pill x={130} y={-70} text="IBSS 2" size={10.5} tone="violet" />
      </g>
    )
    const showAP = step >= 1, showDS = step >= 2, showESS = step >= 3
    return (
      <g>
        {showAP && <><Range x={-140} y={-30} r={115} color="#2f86ce" fill={0.06} /><Range x={140} y={-30} r={115} color="#2f86ce" fill={0.06} /></>}
        {[[-190, -40], [-110, 0], [110, 0], [190, -40]].map(([x, y], i) => <Node key={i} x={x} y={y} icon={i % 2 ? 'phone' : 'laptop'} tone="blue" label={step === 0 ? 'STA' : undefined} a={15} h={7} on={step === 0} t={t + i} />)}
        {showAP && [[-140, -50], [140, -50]].map(([x, y], i) => (
          <g key={i}><Node x={x} y={y} icon="router" tone="green" label={`AP ${i + 1}`} a={20} h={12} on={step === 1} t={t} /><Pill x={x} y={y - 60} text={`BSS ${i + 1}`} size={10} tone="info" /></g>
        ))}
        {showDS && <><path d="M-140,-20 L-140,80 L140,80 L140,-20" fill="none" stroke="#211e1b" strokeWidth="3" /><Pill x={0} y={80} text="distribution system (DS)" size={10.5} tone={step === 2 ? 'warn' : undefined} /></>}
        {showESS && <><Link pts={[[0, 92], [0, 122]]} arrow="none" width={3} /><Node x={0} y={124} icon="server" tone="purple" label="portal → 802.3 LAN" a={18} h={8} /><Pill x={0} y={-150} text="ESS · one ESSID (network name)" size={10.5} tone="good" /></>}
        {step === 5 && <Flow a={[-190, -46]} b={[190, -46]} t={t} label="STA → AP → DS → AP → STA" />}
      </g>
    )
  },
  Extras: () => (
    <>
      <Section kind="formula" n="2" title="The vocabulary">
        <Table head={['Term', 'Meaning']} rows={[
          ['Station (STA)', 'Terminal with access mechanisms to the wireless medium and radio contact to the AP'],
          ['Access point (AP)', 'Station integrated into the WLAN and the distribution system'],
          ['Basic service set (BSS)', 'Group of stations using the same radio frequency (with one AP)'],
          ['Distribution system (DS)', 'Interconnection network joining several BSSs into one logical network'],
          ['Extended service set (ESS)', 'Several BSSs + DS, identified by one ESSID'],
          ['Portal', 'Bridge from the ESS to other (wired) networks'],
          ['Independent BSS (IBSS)', 'Ad hoc network: stations only, no AP'],
        ]} />
        <Callout kind="exam">Draw two BSSs with an AP each, joined by a DS, with a portal to an 802.3 LAN, and label the ESS. Then draw an IBSS next to it. That one diagram answers most 802.11 architecture questions.</Callout>
      </Section>
      <Section kind="check" n="3" title="Check yourself">
        <MCQ id="wa-1" q="What forms an ESS?" opts={['One AP and its stations', 'Several BSSs connected by a distribution system', 'Stations without an AP', 'A portal and a router']} answer={1} why="ESS = several BSSs + DS, with one ESSID." />
        <MCQ id="wa-2" q="What connects an 802.11 network to a wired 802.3 LAN?" opts={['A station', 'The portal', 'The IBSS', 'The PLCP']} answer={1} why="The portal bridges to other networks." />
        <MCQ id="wa-3" q="An ad hoc 802.11 network is called…" opts={['An ESS', 'An IBSS', 'A DS', 'A piconet']} answer={1} why="Independent basic service set. (A piconet is Bluetooth’s ad hoc network.)" />
      </Section>
      <Takeaways items={['STA, AP, BSS (one AP’s stations), DS (joins APs), ESS (BSSs + DS, one ESSID), portal (to wired LANs).', 'Ad hoc mode: IBSS, stations only.']} />
    </>
  ),
}

/* =========================================================================
   4.2 Protocol architecture & physical layers
   ========================================================================= */
const stack802 = [
  { label: 'PMD', tone: 'orange' as Tone, note: 'modulation and coding' },
  { label: 'PLCP', tone: 'yellow' as Tone, note: 'clear channel assessment, PHY framing' },
  { label: 'MAC', tone: 'green' as Tone, note: 'medium access, fragmentation, encryption' },
  { label: 'LLC (802.2)', tone: 'blue' as Tone, note: 'common to all 802 LANs' },
]
const wlanPhy: LessonDef = {
  id: 'wlan-phy', module: MOD, title: '802.11 protocol architecture and the three original PHYs', minutes: 14, level: 'Core',
  lede: '802.11 only defines the physical and MAC layers, so IP runs over it exactly as over Ethernet. The original standard had three physical layers: frequency hopping, direct sequence and infrared.',
  chips: [{ label: 'Layer', icon: 'grid' }, { label: 'PHY', icon: 'radio' }, { label: 'Rate', icon: 'bars' }],
  legend: [{ color: '#e3ae3c', label: 'active layer' }],
  learn: ['Draw the 802.11 stack: LLC, MAC (+ management), PLCP, PMD (+ PHY management), station management', 'Describe the FHSS, DSSS and infrared PHYs', 'Read the FHSS and DSSS PLCP frame formats'],
  terms: [['PLCP', 'Physical layer convergence protocol: provides the clear channel assessment (carrier sense) signal and PHY framing.'], ['PMD', 'Physical medium dependent sublayer: modulation and coding.'], ['CCA', 'Clear channel assessment: the PHY’s “medium is idle” signal used by the MAC.'], ['Barker code', '11-chip sequence 10110111000 used for 802.11 DSSS spreading.']],
  steps: [
    { title: 'Only PHY and MAC', tag: 'idea', vals: ['802.11', 'PHY + MAC', '—'],
      body: <><p>Like every IEEE 802 LAN, 802.11 covers only the <strong>physical layer</strong> and the <strong>medium access control</strong> sublayer. Above it sits the common <strong>802.2 LLC</strong>, so a bridge can join 802.11 and 802.3 and IP does not notice.</p></>, changed: ['Same LLC as Ethernet'] },
    { title: 'PHY: PLCP and PMD', tag: 'technique', vals: ['PHY', 'PLCP + PMD', '—'],
      body: <><p><strong>PLCP</strong> (physical layer convergence protocol) provides the <strong>clear channel assessment (CCA)</strong> signal, the carrier sense, and adds a PHY header. <strong>PMD</strong> (physical medium dependent) does modulation and coding.</p><p><strong>PHY management</strong> selects the channel and keeps the PHY MIB.</p></>, changed: ['Two PHY sublayers'] },
    { title: 'MAC and station management', tag: 'technique', vals: ['MAC', 'access, fragmentation, encryption', '—'],
      body: <><p>The <strong>MAC</strong> handles access mechanisms, fragmentation and encryption. <strong>MAC management</strong> handles synchronisation, roaming, power management and the MAC MIB. <strong>Station management</strong> coordinates all management functions.</p></>, changed: ['Management planes'] },
    { title: 'FHSS PHY', tag: 'technique', vals: ['FHSS', '2.4 GHz, 79 channels × 1 MHz', '1–2 Mbit/s'],
      body: <><p><strong>79 hopping channels</strong> of 1 MHz in North America and Europe (23 in Japan), pseudo-random hopping patterns separate networks. <strong>GFSK</strong>: 2-level for 1 Mbit/s (mandatory), 4-level for 2 Mbit/s (optional).</p><p>PLCP: 80-bit sync, 16-bit SFD, 12-bit length, 4-bit signalling, 16-bit HEC, always sent at 1 Mbit/s.</p></>, changed: ['Hopping PHY'] },
    { title: 'DSSS PHY', tag: 'technique', vals: ['DSSS', '2.4 GHz, Barker 11 chips', '1–2 Mbit/s'],
      body: <><p>Spreading with the <strong>11-chip Barker sequence</strong>: 1 Msymbol/s → <strong>11 Mchip/s</strong>. <strong>DBPSK</strong> for 1 Mbit/s, <strong>DQPSK</strong> for 2 Mbit/s. Robust against interference and multipath, but more complex than FHSS. Max power 1 W (US), 100 mW EIRP (Europe), 10 mW/MHz (Japan).</p><p>PLCP: 128-bit sync, 16-bit SFD, signal, service, length, HEC. 802.11b later added 5.5 and 11 Mbit/s with CCK.</p></>, changed: ['Direct-sequence PHY'] },
    { title: 'Infrared PHY', tag: 'technique', vals: ['IR', '850–950 nm, diffuse', '1–2 Mbit/s'],
      body: <><p>Near-visible light at <strong>850–950 nm</strong>, <strong>diffuse</strong> (no line of sight needed), about <strong>10 m</strong>, only indoors. Frequency reuse is trivial: a wall shields it. No products ever shipped.</p></>, changed: ['Light PHY'] },
  ],
  scene: ({ step, t }) => {
    if (step <= 2) {
      const act = step === 0 ? [2, 3] : step === 1 ? [0, 1] : [2]
      return (
        <g>
          <Stack x={-60} y={100} layers={stack802} active={act} t={t} a={88} h={16} gap={54} labelSize={11.5} notes="right" />
          {step >= 1 && <g opacity={step === 1 ? 1 : 0.4}><Block x={-240} y={60} a={34} h={30} tone="slab" label="PHY mgmt" labelSize={9} /></g>}
          {step >= 2 && <g><Block x={-240} y={-50} a={34} h={30} tone="teal" label="MAC mgmt" labelSize={9} pulse={pulse(t)} /><Block x={225} y={-120} a={40} h={14} tone="purple" label="station mgmt" labelSize={9} /></g>}
        </g>
      )
    }
    if (step === 3) return (
      <g>
        <Fields x={-230} y={-60} scale={1.1} fields={[{ label: 'sync', w: 80, sub: '80' }, { label: 'SFD', w: 40, sub: '16' }, { label: 'PLW', w: 34, sub: '12' }, { label: 'PSF', w: 26, sub: '4' }, { label: 'HEC', w: 40, sub: '16' }, { label: 'payload', w: 130, sub: 'variable' }]} active={Math.floor(t) % 6} t={t} title="FHSS PLCP frame (bits)" />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-230 + ((i * 2 + Math.floor(t * 2)) % 9) * 50} y={40 + i * 16} width={44} height={12} rx={3} fill="#a9c5e8" stroke="#211e1b" />)}
        <Txt x={0} y={140} size={10} w={800}>79 channels × 1 MHz, GFSK, pseudo-random hopping</Txt>
      </g>
    )
    if (step === 4) return (
      <g>
        <Fields x={-260} y={-60} fields={[{ label: 'sync', w: 120, sub: '128' }, { label: 'SFD', w: 40, sub: '16' }, { label: 'signal', w: 40, sub: '8' }, { label: 'service', w: 44, sub: '8' }, { label: 'length', w: 46, sub: '16' }, { label: 'HEC', w: 40, sub: '16' }, { label: 'payload', w: 150, sub: 'variable' }]} active={Math.floor(t) % 7} t={t} title="DSSS PLCP frame (bits)" />
        {'10110111000'.split('').map((c, i) => <g key={i}><rect x={-190 + i * 34} y={50} width={30} height={30} rx={4} fill={c === '1' ? '#fcdb9c' : '#f7f0e7'} stroke="#211e1b" strokeWidth="1.3" /><Txt x={-175 + i * 34} y={70} size={12} w={800}>{c}</Txt></g>)}
        <Txt x={0} y={110} size={10.5} w={800}>Barker code: 11 chips per symbol → 11 Mchip/s</Txt>
      </g>
    )
    return (
      <g>
        <Tile x={0} y={40} a={150} tone="slab" opacity={0.5} />
        <Node x={-80} y={30} icon="laptop" a={18} /><Node x={80} y={30} icon="laptop" a={18} />
        <Ico name="bolt" x={0} y={-80} size={22} />
        <Link pts={[[-70, 20], [0, -60], [70, 20]]} kind="flow" arrow="end" color="o" />
        <Pill x={0} y={-110} text="diffuse IR off the ceiling · 850–950 nm · ~10 m" size={10} tone="info" />
      </g>
    )
  },
  Extras: () => (
    <>
      <Section kind="formula" n="2" title="The three original PHYs">
        <Table head={['', 'FHSS', 'DSSS', 'Infrared']} rows={[
          ['Band', '2.4 GHz ISM', '2.4 GHz ISM', '850–950 nm light'],
          ['Technique', '79 × 1 MHz hopping channels (23 in Japan)', '11-chip Barker sequence, 11 Mchip/s', 'Diffuse light, no LOS needed'],
          ['Modulation', 'GFSK 2-level (1 Mbit/s), 4-level (2 Mbit/s)', 'DBPSK (1 Mbit/s), DQPSK (2 Mbit/s)', 'Pulse position modulation'],
          ['PLCP preamble/header', '80 sync + 16 SFD + 12 PLW + 4 PSF + 16 HEC', '128 sync + 16 SFD + 8 signal + 8 service + 16 length + 16 HEC', '—'],
          ['Notes', 'Cheap; networks separated by hopping pattern', 'Robust; later 802.11b to 11 Mbit/s (CCK)', '~10 m indoors; never commercial'],
        ]} />
        <Callout kind="idea">All three PHYs offer the MAC the same thing: a <strong>clear channel assessment</strong> signal and 1 or 2 Mbit/s. That is what lets one MAC run over different physical layers.</Callout>
      </Section>
      <Section kind="check" n="3" title="Exercises">
        <Num id="phy-1" q="The DSSS PLCP preamble + header is 192 bits sent at 1 Mbit/s. How many µs does it take?" answer={192} abs={0} unit="µs" solution={<>128 + 16 + 8 + 8 + 16 + 16 = 192 bits at 1 bit/µs = <strong>192 µs</strong> of overhead per frame, whatever the payload rate.</>} />
        <MCQ id="phy-2" q="Which sublayer provides the clear channel assessment (carrier sense) signal?" opts={['LLC', 'MAC', 'PLCP', 'PMD']} answer={2} why="PLCP; PMD only handles modulation and coding." />
        <MCQ id="phy-3" q="802.11 DSSS uses which modulation for 2 Mbit/s?" opts={['GFSK', 'DBPSK', 'DQPSK', '64-QAM']} answer={2} why="DBPSK for 1 Mbit/s, DQPSK for 2 Mbit/s." />
      </Section>
      <Takeaways items={['802.11 = PHY + MAC under the common 802.2 LLC.', 'PHY = PLCP (CCA, framing) + PMD (modulation, coding) + PHY management; MAC + MAC management; station management.', 'FHSS: 79 × 1 MHz, GFSK. DSSS: Barker 11 chips, DBPSK/DQPSK. IR: 850–950 nm diffuse, 10 m. All 1–2 Mbit/s.']} />
    </>
  ),
}

/* =========================================================================
   4.2 DCF with CSMA/CA
   ========================================================================= */
interface Ev { lane: number; t0: number; t1: number; kind: 'difs' | 'bo' | 'data' | 'coll' | 'ack' | 'sifs'; label?: string }
function simulateDcf(backoffs: number[]) {
  const DIFS = 2.5, DATA = 6, SIFS = 0.5, ACK = 1.2
  let t = 0
  const ev: Ev[] = []
  const rem = [...backoffs]
  const done = backoffs.map(() => false)
  const retries = backoffs.map(() => 0)
  let guard = 0
  while (done.some((d) => !d) && guard++ < 10) {
    const act = rem.map((_, i) => i).filter((i) => !done[i])
    act.forEach((i) => ev.push({ lane: i, t0: t, t1: t + DIFS, kind: 'difs' }))
    t += DIFS
    const m = Math.min(...act.map((i) => rem[i]))
    act.forEach((i) => { if (m > 0) ev.push({ lane: i, t0: t, t1: t + m, kind: 'bo', label: String(rem[i]) }) })
    t += m
    const win = act.filter((i) => rem[i] === m)
    act.forEach((i) => { rem[i] -= m })
    if (win.length === 1) {
      const w = win[0]
      ev.push({ lane: w, t0: t, t1: t + DATA, kind: 'data', label: 'DATA' })
      ev.push({ lane: 3, t0: t + DATA + SIFS, t1: t + DATA + SIFS + ACK, kind: 'ack', label: 'ACK' })
      t += DATA + SIFS + ACK
      done[w] = true
    } else {
      win.forEach((w) => { ev.push({ lane: w, t0: t, t1: t + DATA, kind: 'coll', label: '✗' }); retries[w]++; rem[w] = [3, 6, 2, 5][(w + retries[w]) % 4] + retries[w] * 2 })
      t += DATA + SIFS + ACK
    }
  }
  return { ev, tEnd: t }
}
const COLORS: Record<Ev['kind'], string> = { difs: '#ece2d5', bo: '#fcdb9c', data: '#a9c5e8', coll: '#f2b8c5', ack: '#c3e1b2', sifs: '#fff' }
function DcfTimeline({ ev, tEnd, lanes }: { ev: Ev[]; tEnd: number; lanes: string[] }) {
  const W = 560, X = (t: number) => 70 + (t / tEnd) * (W - 80)
  return (
    <svg viewBox={`0 0 ${W} ${lanes.length * 40 + 30}`} style={{ width: '100%', marginTop: 8 }} role="img" aria-label="CSMA/CA timeline">
      {lanes.map((l, i) => <g key={l}><text x={62} y={i * 40 + 26} textAnchor="end" fontSize="11" fontWeight={800} fill="var(--ink)">{l}</text><line x1={70} x2={W} y1={i * 40 + 22} y2={i * 40 + 22} stroke="var(--line-strong)" /></g>)}
      {ev.map((e, i) => <g key={i}><rect x={X(e.t0)} y={e.lane * 40 + 10} width={Math.max(2, X(e.t1) - X(e.t0))} height={24} rx={3} fill={COLORS[e.kind]} stroke="#211e1b" strokeWidth="1" />{e.label && X(e.t1) - X(e.t0) > 12 && <text x={(X(e.t0) + X(e.t1)) / 2} y={e.lane * 40 + 26} textAnchor="middle" fontSize="9.5" fontWeight={800}>{e.label}</text>}</g>)}
      <text x={W - 4} y={lanes.length * 40 + 22} textAnchor="end" fontSize="10" fill="var(--muted)">t → (beige = DIFS, yellow = backoff slots, blue = data, pink = collision, green = ACK)</text>
    </svg>
  )
}
const csmaCa: LessonDef = {
  id: 'csma-ca', module: MOD, title: '802.11 MAC: DCF with CSMA/CA, inter-frame spaces and backoff', minutes: 16, level: 'Exam',
  lede: 'The mandatory 802.11 access method: listen, wait an inter-frame space, count down a random backoff, send, and wait for an ACK. Priorities come from the length of the wait.',
  chips: [{ label: 'Phase', icon: 'clock' }, { label: 'Wait', icon: 'bars' }, { label: 'Who sends', icon: 'laptop' }],
  legend: [{ color: '#ece2d5', label: 'DIFS' }, { color: '#fcdb9c', label: 'backoff' }, { color: '#a9c5e8', label: 'data' }, { color: '#c3e1b2', label: 'ACK' }],
  learn: ['Order SIFS < PIFS < DIFS and say what each is for', 'Run CSMA/CA: DIFS, random backoff, freezing, residual backoff', 'Explain the contention window and its doubling', 'Explain the unicast data–SIFS–ACK exchange'],
  formulas: [{ label: 'Inter-frame spaces', tex: '\\text{PIFS} = \\text{SIFS} + 1\\,\\text{slot},\\quad \\text{DIFS} = \\text{SIFS} + 2\\,\\text{slots}' }, { label: 'DSSS values', tex: '\\text{SIFS}=10\\,\\mu s,\\ \\text{slot}=20\\,\\mu s \\Rightarrow \\text{PIFS}=30\\,\\mu s,\\ \\text{DIFS}=50\\,\\mu s' }, { label: 'Backoff', tex: '\\text{backoff} = \\text{random}(0,\\,CW)\\times\\text{slot},\\ CW: 7\\to15\\to\\dots\\to255' }],
  terms: [['DCF / DFWMAC', 'Distributed coordination function (distributed foundation wireless MAC): the CSMA/CA access method.'], ['SIFS', 'Short inter-frame space: highest priority (ACK, CTS, poll responses).'], ['PIFS', 'PCF inter-frame space: medium priority (the access point polling).'], ['DIFS', 'DCF inter-frame space: lowest priority (ordinary data).'], ['Contention window (CW)', 'Range from which the random backoff is drawn; doubles after each collision.']],
  steps: [
    { title: 'Three access methods', tag: 'idea', vals: ['DFWMAC', '—', '—'],
      body: <><p>802.11 defines: the mandatory <strong>CSMA/CA</strong>, an optional <strong>RTS/CTS</strong> extension against hidden terminals (together: <strong>DCF</strong>, distributed coordination function), and the optional, contention-free <strong>PCF</strong> (point coordination function) with polling.</p><p>DCF offers asynchronous, best-effort service; PCF adds time-bounded service.</p></>, changed: ['DCF and PCF'] },
    { title: 'Priorities by waiting time', tag: 'formula', vals: ['IFS', 'SIFS < PIFS < DIFS', '—'],
      body: <><p>After the medium becomes idle, everyone must wait an <strong>inter-frame space</strong>. Shorter wait = higher priority. <strong>SIFS</strong> (10 µs DSSS) for ACKs, CTS, poll responses. <strong>PIFS</strong> = SIFS + 1 slot for the AP’s polling. <strong>DIFS</strong> = SIFS + 2 slots for normal data.</p></>, changed: ['Short waits win'] },
    { title: 'Idle long enough? Send', tag: 'technique', vals: ['CSMA/CA', 'DIFS', 'first station'],
      body: <><p>If the medium has been idle for at least <strong>DIFS</strong>, a station may send <strong>at once</strong>: short delay under light load.</p></>, changed: ['Direct access'] },
    { title: 'Busy? Back off', tag: 'technique', vals: ['CSMA/CA', 'DIFS + backoff', 'smallest backoff'],
      body: <><p>If the medium was busy, all waiting stations wait DIFS and then each counts down a <strong>random backoff</strong> (slots from the contention window). The first to reach zero sends. The others sense the busy medium and <strong>freeze</strong> their counters.</p></>, changed: ['Random countdown'] },
    { title: 'Residual backoff = fairness', tag: 'technique', vals: ['CSMA/CA', 'residual backoff', 'fairness'],
      body: <><p>Frozen stations do not pick a new number next time; they <strong>continue with the residual backoff</strong>. The longer a station has waited, the sooner it gets in: a kind of fairness.</p></>, changed: ['Leftover counters carry over'] },
    { title: 'Collisions and the contention window', tag: 'problem', vals: ['CW', '7 → 15 → … → 255', 'retry'],
      body: <><p>Two stations with the same backoff collide. With no ACK they retransmit with a new random backoff from a <strong>doubled contention window</strong>: CW<sub>min</sub> = 7, then 15, 31, 63, 127, CW<sub>max</sub> = 255 (Schiller’s example; 802.11b uses 31…1023). Small CW = short delay but more collisions; large CW = fewer collisions but more delay.</p></>, changed: ['Window doubles under load'] },
    { title: 'Unicast: DATA, SIFS, ACK', tag: 'solution', vals: ['Unicast', 'SIFS', 'receiver ACKs'],
      body: <><p>The receiver answers every correct unicast frame with an <strong>ACK after SIFS</strong>. Because SIFS &lt; DIFS, nobody can grab the medium in between. No ACK → the sender retransmits (competing again; limited number of retries).</p><p>Broadcasts are not acknowledged.</p></>, changed: ['Link-level reliability'] },
  ],
  scene: ({ step, t }) => {
    if (step === 0) return <Hub centre="802.11 MAC" icon="wifi" tone="green" items={[{ label: 'CSMA/CA (mandatory)' }, { label: 'RTS/CTS (optional)' }, { label: 'PCF polling (optional)' }]} active={step === 0 ? undefined : 0} t={t} rx={190} ry={100} />
    if (step === 1) return (
      <g>
        <Lanes lanes={[{ label: 'SIFS', bars: [{ t0: 0, t1: 1, color: '#c3e1b2', label: 'SIFS' }] }, { label: 'PIFS', bars: [{ t0: 0, t1: 2, color: '#fcdb9c', label: 'PIFS' }] }, { label: 'DIFS', bars: [{ t0: 0, t1: 3, color: '#ece2d5', label: 'DIFS' }] }]} tMax={6} cursor={6} y0={-80} laneH={55} marks={[{ t: 0, label: 'medium idle' }]} />
        <Pill x={0} y={110} text="ACK / CTS  <  AP polling  <  data" size={11} tone="warn" />
      </g>
    )
    const cur = (t * 4) % 34
    if (step === 2) return <Lanes lanes={[{ label: 'medium', bars: [{ t0: 0, t1: 5, color: '#ece2d5', label: 'idle ≥ DIFS' }] }, { label: 'STA 1', bars: [{ t0: 5, t1: 14, color: '#a9c5e8', label: 'DATA' }] }, { label: 'STA 2', bars: [{ t0: 15, t1: 17, color: '#c3e1b2', label: 'ACK' }] }]} tMax={20} cursor={(t * 4) % 24} y0={-70} laneH={55} />
    const sim = simulateDcf(step >= 5 ? [2, 2, 5] : [3, 5, 7])
    return (
      <g>
        <Lanes lanes={['STA 1', 'STA 2', 'STA 3', 'receiver'].map((l, i) => ({ label: l, bars: sim.ev.filter((e) => e.lane === i).map((e) => ({ t0: e.t0, t1: e.t1, color: COLORS[e.kind], label: e.label })) }))} tMax={sim.tEnd} cursor={Math.min(sim.tEnd, cur * sim.tEnd / 30)} y0={-100} laneH={46} barH={22} />
        <Pill x={0} y={110} text={step === 3 ? 'smallest backoff sends; others freeze' : step === 4 ? 'frozen counters continue next round' : step === 5 ? 'equal backoffs → collision → bigger CW' : 'receiver ACKs after SIFS'} size={10.5} tone="warn" />
      </g>
    )
  },
  Extras: () => {
    const [b, setB] = useState([3, 5, 7])
    const sim = simulateDcf(b)
    return (
      <>
        <Section kind="play" n="2" title="CSMA/CA simulator">
          <Play title="Pick each station’s backoff (in slots), then read the timeline">
            <div className="row">{b.map((v, i) => <div key={i} className="row"><span>STA {i + 1}</span><Seg value={v} onChange={(x) => setB((arr) => arr.map((y, j) => (j === i ? x : y)))} options={[1, 2, 3, 4, 5, 6, 7].map((n) => ({ v: n, label: String(n) }))} /></div>)}</div>
            <DcfTimeline ev={sim.ev} tEnd={sim.tEnd} lanes={['STA 1', 'STA 2', 'STA 3', 'receiver']} />
            <div className="fb">Order of successful transmissions: {sim.ev.filter((e) => e.kind === 'data').map((e) => `STA ${e.lane + 1}`).join(' → ')}. {sim.ev.some((e) => e.kind === 'coll') ? 'Equal backoffs collided; those stations drew new backoffs from a doubled window.' : 'No collisions: all backoffs were different.'} Note how losers keep their residual backoff.</div>
          </Play>
        </Section>
        <Section kind="check" n="3" title="Exercises">
          <Num id="ca-1" q="An 802.11 DSSS PHY has SIFS = 10 µs and a slot time of 20 µs. What is DIFS (µs)?" answer={50} abs={0} unit="µs" solution={<><T m="\text{DIFS} = \text{SIFS} + 2\times\text{slot} = 10 + 40 = 50\,\mu s" /></>} />
          <Num id="ca-2" q="Same PHY: what is PIFS (µs)?" answer={30} abs={0} unit="µs" solution={<><T m="\text{PIFS} = 10 + 20 = 30\,\mu s" /></>} />
          <Num id="ca-3" q="After 3 collisions in a row, starting from CW = 7 and doubling (2·(CW+1) − 1) each time, what is CW?" answer={63} abs={0} solution={<>7 → 15 → 31 → <strong>63</strong>.</>} />
          <MCQ id="ca-4" q="Why does the receiver wait only SIFS before sending the ACK?" opts={['To save energy', 'SIFS is shorter than DIFS, so no other station can take the medium before the ACK', 'Because ACKs are broadcast', 'To synchronise clocks']} answer={1} why="Shortest wait = highest priority: the ACK always wins." />
          <MCQ id="ca-5" q="A station loses the backoff contest. What does it do in the next contention round?" opts={['Draws a new random backoff', 'Continues with its residual backoff', 'Waits for a poll', 'Doubles its window']} answer={1} why="It froze its counter and continues where it stopped; this gives some fairness." />
        </Section>
        <Takeaways items={['DCF = CSMA/CA (+ optional RTS/CTS); PCF = optional polling.', 'SIFS < PIFS (= SIFS + 1 slot) < DIFS (= SIFS + 2 slots); DSSS: 10, 30, 50 µs.', 'Idle ≥ DIFS → send; else DIFS + random backoff; freeze when busy; continue with residual backoff.', 'Collision → new backoff from a doubled CW (7 … 255). Unicast: DATA → SIFS → ACK.']} />
      </>
    )
  },
}

/* =========================================================================
   4.2 RTS/CTS, NAV, fragmentation, PCF
   ========================================================================= */
const rtsCts: LessonDef = {
  id: 'rts-cts', module: MOD, title: 'Hidden terminals in 802.11: RTS/CTS, the NAV, fragmentation and PCF', minutes: 15, level: 'Exam',
  lede: '802.11 borrows MACA’s RTS/CTS handshake: duration fields set every listener’s network allocation vector. For time-bounded traffic, the access point can instead poll stations in a contention-free period.',
  chips: [{ label: 'Frame', icon: 'box' }, { label: 'Wait', icon: 'clock' }, { label: 'NAV', icon: 'lock' }],
  legend: [{ color: '#fcdb9c', label: 'RTS / CTS' }, { color: '#a9c5e8', label: 'data' }, { color: '#e6dbf4', label: 'NAV (deferral)' }],
  learn: ['Walk through DIFS – RTS – SIFS – CTS – SIFS – DATA – SIFS – ACK', 'Explain how the NAV implements virtual carrier sense', 'Compute RTS and CTS duration values', 'Explain fragmentation bursts and the PCF superframe'],
  formulas: [{ label: 'RTS duration field', tex: 'D_{RTS} = T_{CTS} + T_{DATA} + T_{ACK} + 3\\,\\text{SIFS}' }, { label: 'CTS duration field', tex: 'D_{CTS} = D_{RTS} - T_{CTS} - \\text{SIFS}' }],
  terms: [['NAV', 'Network allocation vector: a timer set from overheard duration fields; while it runs the station treats the medium as busy (virtual carrier sense).'], ['RTS threshold', 'Frame size above which RTS/CTS is used.'], ['Point coordinator', 'Function in the AP that polls stations during PCF.'], ['Superframe', 'PCF period: a contention-free period followed by a contention period.']],
  steps: [
    { title: 'The handshake', tag: 'technique', vals: ['RTS', 'DIFS + backoff', 'sender reserves'],
      body: <><p>After DIFS (plus backoff), the sender transmits a short <strong>RTS</strong> with the receiver’s address and a <strong>duration</strong> covering the whole exchange.</p><p>Every station that hears it sets its <strong>NAV</strong> and defers.</p></>, changed: ['RTS reserves the medium'] },
    { title: 'CTS from the receiver', tag: 'technique', vals: ['CTS', 'SIFS', 'hidden stations reserve too'],
      body: <><p>After SIFS the receiver answers <strong>CTS</strong> with a duration value. Stations near the <em>receiver</em>, including <strong>hidden terminals</strong> that never heard the RTS, now set their NAV too.</p></>, changed: ['Both neighbourhoods are quiet'] },
    { title: 'DATA and ACK', tag: 'solution', vals: ['DATA, ACK', 'SIFS', 'NAVs expire'],
      body: <><p>After SIFS the sender sends DATA; after SIFS the receiver sends ACK. Then the NAVs expire and normal contention resumes. Collisions can only happen to the short RTS.</p><p>RTS/CTS costs overhead, so it is used only for frames above the <strong>RTS threshold</strong>.</p></>, changed: ['Collision-free data'] },
    { title: 'Fragmentation', tag: 'technique', vals: ['frag1, frag2…', 'SIFS between', 'error-prone links'],
      body: <><p>Long frames are more likely to be hit by errors, so 802.11 can <strong>fragment</strong> them. Fragments and their ACKs follow each other separated by SIFS; each fragment’s duration field extends the reservation to the next fragment and its ACK.</p></>, changed: ['Short pieces, one burst'] },
    { title: 'PCF: polling', tag: 'technique', vals: ['PCF', 'PIFS', 'time-bounded service'],
      body: <><p>The <strong>point coordinator</strong> in the AP splits time into <strong>superframes</strong>: a <strong>contention-free period</strong>, then a contention period with DCF. It waits only <strong>PIFS</strong> (shorter than DIFS), so it always gets the medium first, then polls: D1 → U1 → D2 → U2 … each after SIFS.</p></>, changed: ['The AP takes control'] },
    { title: 'End of the contention-free period', tag: 'solution', vals: ['CF-End', 'contention period', 'only infrastructure'],
      body: <><p>A <strong>CF-End</strong> frame ends the contention-free period and DCF takes over. PCF needs an AP, so ad hoc networks get only best effort. If stations have nothing to send, polling wastes capacity (Schiller: 75 bytes of overhead for 48-byte voice payloads).</p></>, changed: ['Back to CSMA/CA'] },
  ],
  scene: ({ step, t }) => {
    const cur = (t * 5) % 40
    if (step <= 2) {
      const lanes = [
        { label: 'sender', bars: [{ t0: 0, t1: 3, color: '#ece2d5', label: 'DIFS' }, { t0: 3, t1: 5, color: '#fcdb9c', label: 'RTS' }, { t0: 9, t1: 20, color: '#a9c5e8', label: 'DATA' }] },
        { label: 'receiver', bars: [{ t0: 6, t1: 8, color: '#fcdb9c', label: 'CTS' }, { t0: 21, t1: 23, color: '#c3e1b2', label: 'ACK' }] },
        { label: 'near sender', bars: [{ t0: 5, t1: 23, color: '#e6dbf4', label: 'NAV (RTS)' }] },
        { label: 'hidden (near rcvr)', bars: [{ t0: 8, t1: 23, color: '#e6dbf4', label: 'NAV (CTS)' }] },
      ]
      const lim = step === 0 ? 5.5 : step === 1 ? 8.5 : 26
      return <Lanes lanes={lanes} tMax={26} cursor={Math.min(lim, cur)} y0={-100} laneH={50} barH={24} />
    }
    if (step === 3) return <Lanes lanes={[{ label: 'sender', bars: [{ t0: 0, t1: 2, color: '#fcdb9c', label: 'RTS' }, { t0: 5, t1: 10, color: '#a9c5e8', label: 'frag1' }, { t0: 13, t1: 18, color: '#a9c5e8', label: 'frag2' }] }, { label: 'receiver', bars: [{ t0: 2.5, t1: 4.5, color: '#fcdb9c', label: 'CTS' }, { t0: 10.5, t1: 12.5, color: '#c3e1b2', label: 'ACK1' }, { t0: 18.5, t1: 20.5, color: '#c3e1b2', label: 'ACK2' }] }, { label: 'others', bars: [{ t0: 2, t1: 12.5, color: '#e6dbf4', label: 'NAV (RTS / frag1)' }, { t0: 12.5, t1: 20.5, color: '#d9cbef', label: 'NAV (ACK1 / frag2)' }] }]} tMax={22} cursor={Math.min(22, cur)} y0={-80} laneH={55} />
    const lanesP = [
      { label: 'AP (PC)', bars: [{ t0: 0, t1: 1.5, color: '#fcdb9c', label: 'PIFS' }, { t0: 1.5, t1: 4.5, color: '#a9c5e8', label: 'D1' }, { t0: 8, t1: 11, color: '#a9c5e8', label: 'D2' }, { t0: 14.5, t1: 16, color: '#f2b8c5', label: 'CF-End' }] },
      { label: 'stations', bars: [{ t0: 5, t1: 7.5, color: '#c3e1b2', label: 'U1' }, { t0: 11.5, t1: 14, color: '#c3e1b2', label: 'U2' }] },
      { label: 'others', bars: [{ t0: 0, t1: 16, color: '#e6dbf4', label: 'NAV: contention-free period' }, { t0: 16, t1: 24, color: '#ece2d5', label: 'contention period (DCF)' }] },
    ]
    return <Lanes lanes={lanesP} tMax={24} cursor={step === 4 ? Math.min(14, cur) : Math.min(24, cur)} y0={-80} laneH={55} />
  },
  Extras: () => (
    <>
      <Section kind="check" n="2" title="Exercises">
        <Num id="rc-1" q="CTS = 44 µs, DATA = 1000 µs, ACK = 44 µs, SIFS = 10 µs. What value (µs) does the RTS duration field carry?" answer={1118} abs={0} unit="µs" hint="CTS + DATA + ACK + 3 SIFS." solution={<><T m="44 + 1000 + 44 + 3\times10 = 1118\,\mu s" /></>} />
        <Num id="rc-2" q="And the CTS duration field (µs)?" answer={1064} abs={0} unit="µs" solution={<><T m="1118 - 44 - 10 = 1064\,\mu s" /> (what remains after the CTS itself and one SIFS).</>} />
        <MCQ id="rc-3" q="A hidden terminal near the receiver did not hear the RTS. How does it learn to stay quiet?" opts={['From the beacon', 'From the CTS duration field, which sets its NAV', 'From the ACK', 'It does not; collisions happen']} answer={1} why="The CTS is sent by the receiver, so its neighbours (including hidden ones) set their NAV." />
        <MCQ id="rc-4" q="Why can the point coordinator always start the contention-free period before DCF stations?" opts={['It sends with more power', 'It waits only PIFS, which is shorter than DIFS', 'It uses a different channel', 'Stations are asleep']} answer={1} why="PIFS < DIFS gives the AP priority over normal data." />
      </Section>
      <Section kind="formula" n="3" title="DCF vs PCF">
        <Table head={['', 'DCF (CSMA/CA, + RTS/CTS)', 'PCF (polling)']} rows={[
          ['Control', 'Distributed: every station decides', 'Centralised: point coordinator in the AP'],
          ['Mandatory?', 'Yes (RTS/CTS optional)', 'No (optional)'],
          ['Network type', 'Ad hoc and infrastructure', 'Infrastructure only'],
          ['Service', 'Asynchronous, best effort', 'Time-bounded + asynchronous'],
          ['Wait', 'DIFS + backoff', 'PIFS'],
          ['Collisions', 'Possible (only RTS with RTS/CTS)', 'None in the contention-free period'],
        ]} />
      </Section>
      <Takeaways items={['RTS/CTS: DIFS – RTS – SIFS – CTS – SIFS – DATA – SIFS – ACK; neighbours set their NAV from the duration fields (virtual carrier sense).', 'RTS duration = CTS + DATA + ACK + 3 SIFS; CTS duration = RTS duration − CTS − SIFS. Used above the RTS threshold.', 'Fragments and ACKs follow each other after SIFS.', 'PCF: superframe = contention-free period (AP polls after PIFS, ends with CF-End) + contention period (DCF); infrastructure only.']} />
    </>
  ),
}

/* =========================================================================
   4.2 MAC frame and addressing
   ========================================================================= */
const macFields = [
  { label: 'Frame ctrl', w: 52, sub: '2' }, { label: 'Dur/ID', w: 40, sub: '2' }, { label: 'Addr 1', w: 52, sub: '6' }, { label: 'Addr 2', w: 52, sub: '6' }, { label: 'Addr 3', w: 52, sub: '6' },
  { label: 'Seq', w: 34, sub: '2' }, { label: 'Addr 4', w: 52, sub: '6' }, { label: 'Data', w: 104, sub: '0–2312' }, { label: 'CRC', w: 40, sub: '4' },
]
const dsRows: [string, string, string, string, string, string][] = [
  ['0', '0', 'DA', 'SA', 'BSSID', '—'], ['0', '1', 'DA', 'BSSID', 'SA', '—'], ['1', '0', 'BSSID', 'SA', 'DA', '—'], ['1', '1', 'RA', 'TA', 'DA', 'SA'],
]
const dsNames = ['Ad hoc (IBSS)', 'From the AP to a station', 'From a station to the AP', 'AP to AP over a wireless DS']
const wlanFrame: LessonDef = {
  id: 'wlan-frame', module: MOD, title: 'The 802.11 MAC frame and its four addresses', minutes: 13, level: 'Exam',
  lede: 'An 802.11 data frame carries up to four MAC addresses. Two bits, To DS and From DS, tell you what each address means. This table is a favourite exam question.',
  chips: [{ label: 'Field', icon: 'box' }, { label: 'Size', icon: 'bars' }, { label: 'Purpose', icon: 'check' }],
  legend: [{ color: '#fcdb9c', label: 'current field' }],
  learn: ['Draw the MAC frame with field sizes', 'List the frame-control bits and the three frame types', 'Fill in the address table for the four To DS / From DS cases', 'Describe the ACK, RTS and CTS control frames'],
  terms: [['DA / SA', 'Destination / source address: the logical end points.'], ['RA / TA', 'Receiver / transmitter address: the physical radio hop (APs in a wireless DS).'], ['BSSID', 'MAC address of the AP (identifies the BSS).'], ['Sequence control', 'Number used to filter duplicate frames after a lost ACK.']],
  steps: [
    { title: 'The frame', tag: 'idea', vals: ['MAC frame', 'max 2346 bytes', '—'],
      body: <><p>Frame control (2) · Duration/ID (2) · Address 1–3 (6 each) · Sequence control (2) · Address 4 (6) · Data (0–2312) · CRC (4) bytes.</p></>, changed: ['Nine fields'] },
    { title: 'Frame control', tag: 'technique', vals: ['Frame ctrl', '2 bytes', 'type, flags'],
      body: <><p>Protocol version (2 bits) · <strong>Type</strong> (2): management 00, control 01, data 10 · Subtype (4): e.g. beacon 1000, RTS 1011, CTS 1100 · <strong>To DS, From DS</strong> · More fragments · Retry · Power management · More data · WEP (protected) · Order.</p></>, changed: ['Sixteen bits of control'] },
    { title: 'Duration/ID and sequence', tag: 'technique', vals: ['Dur, Seq', '2 + 2 bytes', 'NAV, duplicates'],
      body: <><p><strong>Duration</strong> (&lt; 32,768): how long the medium will be occupied, in µs: this sets the <strong>NAV</strong>. <strong>Sequence control</strong> filters duplicates when an ACK was lost and the frame was resent.</p></>, changed: ['Timing and duplicates'] },
    { title: 'Address 1 and 2', tag: 'technique', vals: ['Addr 1, 2', '6 + 6 bytes', 'receiver, transmitter'],
      body: <><p>Every station filters on <strong>Address 1</strong>: the <strong>physical receiver</strong>. <strong>Address 2</strong> is the <strong>physical transmitter</strong>, which also receives the ACK.</p><p>Addresses 3 and 4 carry the logical end points when frames cross an AP.</p></>, changed: ['Who is on this radio hop'] },
    { title: 'To DS / From DS table', tag: 'formula', vals: ['DS bits', '4 cases', 'meaning of addresses'],
      body: <><p><strong>00</strong> ad hoc: DA, SA, BSSID. <strong>01</strong> from AP: DA, BSSID, SA. <strong>10</strong> to AP: BSSID, SA, DA. <strong>11</strong> within the DS: RA, TA, DA, SA.</p></>, changed: ['The address table'] },
    { title: 'Control frames', tag: 'technique', vals: ['ACK, RTS, CTS', '14 / 20 / 14 bytes', 'short'],
      body: <><p><strong>ACK</strong>: frame control, duration, receiver address, CRC (14 bytes). <strong>RTS</strong>: + transmitter address (20 bytes). <strong>CTS</strong>: like ACK (14 bytes). The ACK and CTS receiver address is copied from Address 2 of the frame they answer.</p></>, changed: ['Tiny frames'] },
  ],
  scene: ({ step, t }) => {
    const act = step === 0 ? undefined : step === 1 ? [0] : step === 2 ? [1, 5] : step === 3 ? [2, 3] : step === 4 ? [2, 3, 4, 6] : []
    if (step === 5) return (
      <g>
        <Fields x={-200} y={-90} fields={[{ label: 'FC', w: 40, sub: '2' }, { label: 'Dur', w: 40, sub: '2' }, { label: 'RA', w: 70, sub: '6' }, { label: 'CRC', w: 40, sub: '4' }]} title="ACK / CTS (14 bytes)" />
        <Fields x={-200} y={10} fields={[{ label: 'FC', w: 40, sub: '2' }, { label: 'Dur', w: 40, sub: '2' }, { label: 'RA', w: 70, sub: '6' }, { label: 'TA', w: 70, sub: '6' }, { label: 'CRC', w: 40, sub: '4' }]} title="RTS (20 bytes)" />
      </g>
    )
    return (
      <g>
        <Fields x={-268} y={-60} fields={macFields} active={act} t={t} title="bytes" />
        {step === 1 && <Fields x={-268} y={40} scale={0.92} fields={['ver', 'type', 'subtype', 'ToDS', 'FrDS', 'MF', 'Retry', 'PM', 'MD', 'WEP', 'Order'].map((l, i) => ({ label: l, w: i === 2 ? 70 : i < 2 ? 50 : 42, sub: i === 2 ? '4' : i < 2 ? '2' : '1' }))} active={[3, 4]} t={t} title="frame control (bits)" />}
        {step === 4 && (
          <g transform="translate(-230 30)">
            {['To', 'From', 'Addr 1', 'Addr 2', 'Addr 3', 'Addr 4'].map((h, i) => <text key={h} x={i * 76 + 30} y={0} textAnchor="middle" fontSize="10.5" fontWeight={800}>{h}</text>)}
            {dsRows.map((r, k) => {
              const on = Math.floor(t * 0.5) % 4 === k
              return <g key={k} opacity={on ? 1 : 0.55}>{r.map((c, i) => <text key={i} x={i * 76 + 30} y={22 + k * 22} textAnchor="middle" fontSize="11" fontWeight={on ? 800 : 600}>{c}</text>)}{on && <text x={470} y={22 + k * 22} fontSize="10" fontWeight={800} fill="#b8602f">{dsNames[k]}</text>}</g>
            })}
          </g>
        )}
        {step === 3 && <><Node x={-150} y={80} icon="laptop" label="Address 2: transmitter" a={18} /><Node x={150} y={80} icon="router" tone="green" label="Address 1: receiver" a={18} /><Flow a={[-130, 72]} b={[130, 72]} t={t} /></>}
      </g>
    )
  },
  Extras: () => {
    const [k, setK] = useState(2)
    const r = dsRows[k]
    return (
      <>
        <Section kind="play" n="2" title="Address explorer">
          <Play title="Choose the To DS / From DS bits">
            <Seg value={k} onChange={setK} options={dsRows.map((x, i) => ({ v: i, label: `To ${x[0]} · From ${x[1]}` }))} />
            <p style={{ marginTop: 8 }}><strong>{dsNames[k]}</strong></p>
            <Table head={['Address 1', 'Address 2', 'Address 3', 'Address 4']} rows={[[r[2], r[3], r[4], r[5]]]} />
            <div className="fb">{[
              'Two stations talk directly. Address 3 identifies the IBSS (random BSSID).',
              'The AP forwards to the station: the AP (BSSID) is the transmitter; the original source goes in Address 3.',
              'The station sends to its AP (BSSID = physical receiver); the final destination goes in Address 3.',
              'Over a wireless distribution system both radio-hop addresses (RA, TA) are APs, so DA and SA need Addresses 3 and 4.',
            ][k]}</div>
          </Play>
        </Section>
        <Section kind="formula" n="3" title="The full table">
          <Table head={['To DS', 'From DS', 'Address 1', 'Address 2', 'Address 3', 'Address 4', 'Case']} rows={dsRows.map((x, i) => [...x, dsNames[i]])} />
          <Callout kind="trap">Address 1 is always the <strong>physical receiver</strong> and Address 2 the <strong>physical transmitter</strong>. In the “to AP” case Address 1 is the AP (BSSID), not the final destination.</Callout>
        </Section>
        <Section kind="check" n="4" title="Check yourself">
          <MCQ id="fr-1" q="A laptop sends a frame to a server on the wired LAN via its AP. To DS = 1, From DS = 0. What is in Address 3?" opts={['BSSID', 'Source address', 'Destination address (the server)', 'Unused']} answer={2} why="Case 10: Address 1 = BSSID, Address 2 = SA, Address 3 = DA." />
          <MCQ id="fr-2" q="What is the maximum size of the data field?" opts={['1500 bytes', '2312 bytes', '4095 bytes', '64 kB']} answer={1} why="0–2312 bytes." />
          <MCQ id="fr-3" q="Frame type 01 is…" opts={['Management', 'Control', 'Data', 'Reserved']} answer={1} why="00 management, 01 control (RTS, CTS, ACK), 10 data, 11 reserved." />
        </Section>
        <Takeaways items={['FC 2 · Dur/ID 2 · A1 6 · A2 6 · A3 6 · Seq 2 · A4 6 · Data 0–2312 · CRC 4 (bytes).', 'Types: 00 management, 01 control, 10 data. Flags: To DS, From DS, More frag, Retry, Power mgmt, More data, WEP, Order.', '00: DA, SA, BSSID. 01: DA, BSSID, SA. 10: BSSID, SA, DA. 11: RA, TA, DA, SA.', 'ACK and CTS: 14 bytes; RTS: 20 bytes.']} />
      </>
    )
  },
}

/* =========================================================================
   4.2 MAC management
   ========================================================================= */
const wlanMgmt: LessonDef = {
  id: 'wlan-management', module: MOD, title: 'MAC management: synchronisation, power saving and roaming', minutes: 14, level: 'Exam',
  lede: 'Beyond sending frames, the MAC must keep clocks aligned, let stations sleep without missing data, and move stations between access points. Beacons, TIMs and association do the work.',
  chips: [{ label: 'Function', icon: 'grid' }, { label: 'Mechanism', icon: 'bolt' }],
  legend: [{ color: '#fcdb9c', label: 'beacon' }, { color: '#c3e1b2', label: 'awake' }],
  learn: ['List the four MAC management functions', 'Explain TSF synchronisation with beacons (infrastructure and ad hoc)', 'Explain power saving with TIM, DTIM, PS-Poll and ATIM', 'Walk through roaming: scanning, association, DS update'],
  terms: [['TSF', 'Timing synchronisation function: keeps all clocks in a BSS aligned.'], ['TIM', 'Traffic indication map: list in each beacon of sleeping stations with buffered unicast frames.'], ['DTIM', 'Delivery TIM: announces buffered broadcast/multicast frames, sent every n-th beacon.'], ['ATIM', 'Ad hoc TIM: announcements in the ATIM window of an IBSS.'], ['PS-Poll', 'Frame a woken station sends to fetch a buffered frame.']],
  steps: [
    { title: 'Four functions', tag: 'idea', vals: ['MAC mgmt', '4'],
      body: <><p><strong>Synchronisation</strong> (find a LAN, align clocks, beacons), <strong>power management</strong> (sleep without losing frames), <strong>roaming</strong> (association, scanning, changing APs) and the <strong>MIB</strong> (all parameters, readable via SNMP).</p></>, changed: ['Four groups'] },
    { title: 'Synchronisation: beacons', tag: 'technique', vals: ['TSF', 'beacon with timestamp'],
      body: <><p>Every node has a clock; the <strong>TSF</strong> keeps them aligned. In infrastructure mode the AP sends a <strong>beacon</strong> with a <strong>timestamp</strong> at (roughly) each beacon interval; stations set their clocks. If the medium is busy, the beacon is delayed, but the interval stays fixed.</p><p>In ad hoc mode every station tries to send the beacon after a random delay; the others then suppress theirs.</p></>, changed: ['Clocks aligned by beacons'] },
    { title: 'Power saving (infrastructure)', tag: 'technique', vals: ['Power mgmt', 'TIM, DTIM, PS-Poll'],
      body: <><p>Idea: switch the transceiver off when not needed. The AP <strong>buffers</strong> frames for sleeping stations and lists them in the <strong>TIM</strong> of every beacon. Stations wake for beacons; if listed, they send a <strong>PS-Poll</strong> and get the frame. Broadcast/multicast is announced in the <strong>DTIM</strong>, every n-th beacon.</p></>, changed: ['Sleep, wake, poll'] },
    { title: 'Power saving (ad hoc)', tag: 'technique', vals: ['Power mgmt', 'ATIM window'],
      body: <><p>No AP buffers for others, so senders announce buffered frames during an <strong>ATIM window</strong> after each beacon. Stations that receive an ATIM stay awake; the rest sleep. More complex, and it scales badly with many stations.</p></>, changed: ['Announce during the window'] },
    { title: 'Roaming: scan', tag: 'technique', vals: ['Roaming', 'passive / active scanning'],
      body: <><p>An AP covers 10–20 m indoors, so moving users must change APs. When the link gets poor, the station <strong>scans</strong>: <strong>passive</strong> (listen for beacons) or <strong>active</strong> (send a probe request on each channel, wait for probe responses).</p></>, changed: ['Find a better AP'] },
    { title: 'Roaming: (re)associate', tag: 'solution', vals: ['Roaming', 'association request / response'],
      body: <><p>The station picks the best AP (e.g. signal strength) and sends an <strong>(re)association request</strong>; the AP answers with an <strong>association response</strong>. The new AP tells the <strong>DS</strong>, which updates its location database and may inform the old AP.</p></>, changed: ['Switch and update the DS'] },
  ],
  scene: ({ step, t }) => {
    const cur = (t * 4) % 30
    if (step === 0) return <Hub centre="MAC management" icon="grid" tone="teal" items={[{ label: 'Synchronisation' }, { label: 'Power management' }, { label: 'Roaming' }, { label: 'MIB (SNMP)' }]} t={t} rx={190} ry={100} />
    if (step === 1) return <Lanes lanes={[{ label: 'AP', bars: [{ t0: 0, t1: 1.5, color: '#fcdb9c', label: 'B' }, { t0: 8, t1: 9.5, color: '#fcdb9c', label: 'B' }, { t0: 17.5, t1: 19, color: '#fcdb9c', label: 'B' }] }, { label: 'medium', bars: [{ t0: 3, t1: 7, color: '#ece2d5', label: 'busy' }, { t0: 15, t1: 17.5, color: '#ece2d5', label: 'busy' }] }]} tMax={24} cursor={Math.min(24, cur)} y0={-60} laneH={60} marks={[{ t: 0, label: 'interval' }, { t: 8, label: 'interval' }, { t: 16, label: 'interval' }]} />
    if (step === 2) return <Lanes lanes={[{ label: 'AP', bars: [{ t0: 0, t1: 1.5, color: '#fcdb9c', label: 'TIM' }, { t0: 8, t1: 9.5, color: '#f9c697', label: 'DTIM' }, { t0: 10, t1: 12, color: '#a9c5e8', label: 'bcast' }, { t0: 16, t1: 17.5, color: '#fcdb9c', label: 'TIM' }, { t0: 19, t1: 21, color: '#a9c5e8', label: 'data' }] }, { label: 'station', bars: [{ t0: 0, t1: 2, color: '#c3e1b2', label: 'awake' }, { t0: 7.8, t1: 12.2, color: '#c3e1b2', label: 'awake' }, { t0: 15.8, t1: 21.5, color: '#c3e1b2', label: 'awake' }, { t0: 17.8, t1: 18.8, color: '#e6dbf4', label: 'PS-Poll' }] }]} tMax={24} cursor={Math.min(24, cur)} y0={-60} laneH={60} />
    if (step === 3) return <Lanes lanes={[{ label: 'station 1', bars: [{ t0: 0, t1: 1.5, color: '#fcdb9c', label: 'B' }, { t0: 2, t1: 3, color: '#e6dbf4', label: 'ATIM' }, { t0: 7, t1: 10, color: '#a9c5e8', label: 'data' }] }, { label: 'station 2', bars: [{ t0: 0, t1: 6, color: '#c3e1b2', label: 'ATIM window' }, { t0: 3.5, t1: 4.5, color: '#f9c697', label: 'ack' }, { t0: 10.5, t1: 11.5, color: '#f9c697', label: 'ack' }] }]} tMax={14} cursor={Math.min(14, cur / 2)} y0={-60} laneH={60} />
    const ph = Math.floor((t * 0.6) % 4)
    return (
      <g>
        <Range x={-150} y={30} r={130} color="#2f86ce" fill={0.05} /><Range x={150} y={30} r={130} color="#2f8a43" fill={0.05} />
        <Node x={-150} y={10} icon="router" label="AP1 (old)" a={20} h={12} />
        <Node x={150} y={10} icon="router" tone="green" label="AP2 (new)" a={20} h={12} on={ph >= 2} t={t} />
        <Phone x={step === 4 ? -20 + Math.sin(t) * 10 : 30} y={60} glow scale={0.9} />
        {step === 4 && <><Link pts={[[-10, 30], [130, 0]]} kind="flow" arrow="end" color="o" /><Pill x={60} y={-50} text={ph % 2 ? 'probe request → probe response' : 'listen for beacons (passive)'} size={10} tone="info" /></>}
        {step === 5 && <><Link pts={[[40, 30], [130, 0]]} kind="flow" arrow="both" color="g" /><Pill x={90} y={-50} text="association request / response" size={10} tone="good" /><path d="M-150,40 L-150,120 L150,120 L150,40" fill="none" stroke="#211e1b" strokeWidth="2.5" /><Pill x={0} y={120} text="DS updates location database" size={10} tone="warn" /></>}
      </g>
    )
  },
  Extras: () => (
    <>
      <Section kind="formula" n="2" title="Summary">
        <Table head={['Function', 'Infrastructure', 'Ad hoc']} rows={[
          ['Synchronisation (TSF)', 'AP sends beacons with timestamp at the beacon interval (delayed if busy)', 'Every station contends to send the beacon after a random delay; others suppress theirs'],
          ['Power management', 'AP buffers; TIM in beacons; PS-Poll; DTIM for broadcast/multicast', 'Senders announce in the ATIM window; receivers stay awake'],
          ['Roaming', 'Scan (passive/active) → (re)association request/response → DS updated', 'Not applicable (no APs)'],
          ['MIB', 'Parameters of stations and APs, accessible via SNMP', 'Same'],
        ]} />
        <Callout kind="idea" title="The trade-off">A shorter TIM interval means shorter delay but less power saved; a longer one saves power but adds delay. Receivers draw up to ~100 mA, so sleeping matters.</Callout>
      </Section>
      <Section kind="check" n="3" title="Check yourself">
        <MCQ id="mm-1" q="How does a sleeping station learn that the AP has a unicast frame for it?" opts={['The AP pages it', 'Its address is in the TIM of a beacon', 'It receives an ATIM', 'It cannot; frames are lost']} answer={1} why="The TIM lists stations with buffered unicast frames; the station then sends a PS-Poll." />
        <MCQ id="mm-2" q="Active scanning means…" opts={['Listening for beacons', 'Sending probe requests on each channel and waiting for probe responses', 'Sending an association request to every AP', 'Measuring the CRC']} answer={1} why="Passive = listen to beacons; active = probe." />
        <MCQ id="mm-3" q="Broadcast and multicast frames for power-saving stations are announced in the…" opts={['TIM', 'DTIM', 'ATIM', 'NAV']} answer={1} why="Delivery TIM, sent every n-th beacon." />
      </Section>
      <Takeaways items={['MAC management: synchronisation, power management, roaming, MIB.', 'TSF + beacons with timestamps align clocks.', 'Power save: AP buffers; TIM (unicast), DTIM (broadcast); PS-Poll. Ad hoc: ATIM window.', 'Roaming: scan (passive beacons / active probes) → association request/response → DS updates its database.']} />
    </>
  ),
}

/* =========================================================================
   4.2 The 802.11 family
   ========================================================================= */
const stds: [string, string, string, string, string, string][] = [
  ['802.11', '1997', '—', '2.4 GHz (+ IR)', '2 Mbit/s', 'FHSS / DSSS / IR'],
  ['802.11b', '1999', '(Wi-Fi 1)', '2.4 GHz', '11 Mbit/s', 'DSSS + CCK'],
  ['802.11a', '1999', '(Wi-Fi 2)', '5 GHz', '54 Mbit/s', 'OFDM'],
  ['802.11g', '2003', '(Wi-Fi 3)', '2.4 GHz', '54 Mbit/s', 'OFDM, b-compatible'],
  ['802.11n', '2009', 'Wi-Fi 4', '2.4 / 5 GHz', '600 Mbit/s', 'MIMO-OFDM, 40 MHz, 4 streams'],
  ['802.11ac', '2013', 'Wi-Fi 5', '5 GHz', '≈ 6.9 Gbit/s', '80/160 MHz, 256-QAM, DL MU-MIMO'],
  ['802.11ax', '2019–21', 'Wi-Fi 6 / 6E', '2.4 / 5 / 6 GHz', '≈ 9.6 Gbit/s', 'OFDMA, 1024-QAM, UL/DL MU-MIMO, TWT'],
  ['802.11be', '2024', 'Wi-Fi 7', '2.4 / 5 / 6 GHz', '≈ 46 Gbit/s', '320 MHz, 4096-QAM, multi-link'],
]
const wlanStds: LessonDef = {
  id: 'wlan-standards', module: MOD, title: 'The 802.11 family: a, b, g, n, ac, ax, be and the supplements', minutes: 12, level: 'Exam',
  lede: 'Twenty-five years of letters. Learn the main PHY amendments with year, band, top rate and technique, plus the supplements every exam mentions: e, i, h, f, p, s.',
  chips: [{ label: 'Standard', icon: 'book' }, { label: 'Band', icon: 'radio' }, { label: 'Max rate', icon: 'bars' }],
  legend: [{ color: '#2f86ce', label: '2.4 GHz' }, { color: '#2f8a43', label: '5 / 6 GHz' }],
  learn: ['Recite 802.11, a, b, g, n, ac, ax, be with year, band, rate, technique', 'Explain the three non-overlapping 2.4 GHz channels', 'Name the supplements e (QoS), i (security), h, f, p, s, ad, ah'],
  terms: [['MIMO', 'Multiple-input multiple-output: several antennas send parallel spatial streams.'], ['CCK', 'Complementary code keying: 802.11b’s coding for 5.5 and 11 Mbit/s.'], ['Wi-Fi Alliance', 'Industry body that certifies interoperability and invented the Wi-Fi 4/5/6/7 names.']],
  steps: [
    { title: 'The original and 802.11b', tag: 'technique', vals: ['802.11, 11b', '2.4 GHz', '2 → 11 Mbit/s'],
      body: <><p><strong>802.11 (1997)</strong>: 1–2 Mbit/s, FHSS/DSSS/IR. <strong>802.11b (1999)</strong>: DSSS with <strong>CCK</strong>, 5.5 and 11 Mbit/s at 2.4 GHz; backward compatible with DSSS 1–2 Mbit/s. The standard that made Wi-Fi popular.</p></>, changed: ['2.4 GHz DSSS'] },
    { title: '802.11a and g: OFDM', tag: 'technique', vals: ['11a, 11g', '5 GHz / 2.4 GHz', '54 Mbit/s'],
      body: <><p><strong>802.11a (1999)</strong>: 5 GHz, <strong>OFDM</strong>, 6–54 Mbit/s, same PHY as HiperLAN2. <strong>802.11g (2003)</strong>: the same OFDM at <strong>2.4 GHz</strong>, backward compatible with 802.11b.</p></>, changed: ['OFDM arrives'] },
    { title: '802.11n: MIMO', tag: 'technique', vals: ['11n · Wi-Fi 4', '2.4 / 5 GHz', '600 Mbit/s'],
      body: <><p><strong>802.11n (2009)</strong>: <strong>MIMO</strong> with up to 4 spatial streams, 40 MHz channels, frame aggregation: up to 600 Mbit/s.</p></>, changed: ['Several antennas'] },
    { title: '802.11ac and ax', tag: 'technique', vals: ['11ac, 11ax', '5 / 6 GHz', 'Gbit/s'],
      body: <><p><strong>802.11ac (Wi-Fi 5, 2013)</strong>: 5 GHz only, 80/160 MHz, 256-QAM, downlink multi-user MIMO. <strong>802.11ax (Wi-Fi 6/6E)</strong>: <strong>OFDMA</strong>, 1024-QAM, uplink and downlink MU-MIMO, target wake time; built for crowded places; 6E adds 6 GHz.</p></>, changed: ['Gigabit Wi-Fi'] },
    { title: '802.11be and the rest', tag: 'technique', vals: ['11be · Wi-Fi 7', '2.4 / 5 / 6 GHz', '≈ 46 Gbit/s'],
      body: <><p><strong>802.11be (Wi-Fi 7)</strong>: 320 MHz channels, 4096-QAM, <strong>multi-link operation</strong>. Others: <strong>802.11ad/ay</strong> at 60 GHz (WiGig), <strong>802.11ah</strong> (HaLow, sub-1 GHz IoT), <strong>802.11p</strong> (vehicles, 5.9 GHz).</p></>, changed: ['The newest letters'] },
    { title: 'Supplements', tag: 'technique', vals: ['e, i, h, f, s, r', 'MAC / management', '—'],
      body: <><p><strong>802.11e</strong>: QoS (EDCA priorities, HCCA). <strong>802.11i</strong>: security (WPA2, AES-CCMP), replacing WEP. <strong>802.11h</strong>: DFS and transmit power control at 5 GHz (Europe). <strong>802.11f</strong>: inter-AP protocol. <strong>802.11s</strong>: mesh. <strong>802.11r</strong>: fast roaming. <strong>802.11d</strong>: country rules.</p></>, changed: ['Not about speed'] },
    { title: 'Channels at 2.4 GHz', tag: 'formula', vals: ['channels', '5 MHz apart, 22 MHz wide', '1, 6, 11'],
      body: <><p>2.4 GHz channels are only <strong>5 MHz apart</strong> but a DSSS signal is about <strong>22 MHz wide</strong>, so neighbours overlap. Only <Hl>three non-overlapping channels</Hl> exist: <strong>1, 6, 11</strong>. Plan neighbouring APs on these.</p></>, changed: ['Overlapping channels'] },
  ],
  scene: ({ step, t }) => {
    if (step === 6) {
      return (
        <g>
          {Array.from({ length: 13 }).map((_, i) => {
            const c = i + 1, x = -240 + i * 37
            const on = [1, 6, 11].includes(c)
            return <g key={c}><path d={`M${x - 55},90 Q${x},${on ? -40 : 10} ${x + 55},90`} fill={on ? '#a9c5e8' : 'none'} fillOpacity={on ? 0.55 : 0} stroke={on ? '#1f63a0' : '#a69d91'} strokeWidth={on ? 2.4 : 1.2} opacity={on ? 1 : 0.6} /><Txt x={x} y={110} size={10} w={on ? 800 : 600}>{c}</Txt></g>
          })}
          <Pill x={0} y={-100} text="1 · 6 · 11 do not overlap" size={11} tone="good" />
          <Txt x={0} y={135} size={10} w={800}>2.4 GHz channel number (5 MHz spacing, ~22 MHz wide)</Txt>
        </g>
      )
    }
    if (step === 5) return <Hub centre="supplements" icon="book" tone="purple" items={[{ label: 'e · QoS' }, { label: 'i · security' }, { label: 'h · DFS/TPC' }, { label: 'f · inter-AP' }, { label: 's · mesh' }, { label: 'r · fast roaming' }, { label: 'd · countries' }]} t={t} rx={210} ry={112} />
    const act = [[0, 1], [2, 3], [4], [5, 6], [7]][step]
    return (
      <g>
        <Link pts={[[-265, 120], [265, -110]]} arrow="end" kind="off" />
        {stds.map((s, i) => {
          const x = -235 + i * 67, y = 102 - i * 27
          const on = act.includes(i)
          return (
            <g key={s[0]} opacity={on ? 1 : 0.35}>
              <Block x={x} y={y} a={24} h={8 + i * 5} tone={s[3].startsWith('2.4 GHz') && !s[3].includes('/') ? 'blue' : s[3].includes('/') ? 'teal' : 'green'} pulse={on ? pulse(t) : 0} />
              <Txt x={x} y={y + 4} size={9} w={800}>{s[0].replace('802.', '')}</Txt>
              {on && <Txt x={x} y={y + 40 + i * 5} size={8.5} w={700}>{s[4]}</Txt>}
            </g>
          )
        })}
        <Pill x={-140} y={-110} text={act.map((i) => `${stds[i][0]} (${stds[i][1]}): ${stds[i][5]}`).join(' · ')} size={9.5} tone="warn" />
      </g>
    )
  },
  Extras: () => {
    const [sel, setSel] = useState<number[]>([1, 6, 11])
    const overlap = sel.some((a, i) => sel.some((b, j) => i < j && Math.abs(a - b) < 5))
    return (
      <>
        <Section kind="formula" n="2" title="The main PHY amendments">
          <Table head={['Standard', 'Year', 'Name', 'Band', 'Max rate', 'Technique']} rows={stds} />
          <Table head={['Supplement', 'Adds']} rows={[
            ['802.11e', 'Quality of service: EDCA (prioritised contention), HCCA'], ['802.11i', 'Security: WPA2, AES-CCMP, 802.1X; replaces WEP'], ['802.11h', 'Dynamic frequency selection + transmit power control at 5 GHz (Europe)'],
            ['802.11f', 'Inter-access point protocol (IAPP) for roaming'], ['802.11s', 'Mesh networking'], ['802.11r', 'Fast BSS transition (roaming)'], ['802.11ad / ay', '60 GHz multi-gigabit (WiGig)'], ['802.11ah', 'HaLow: sub-1 GHz, long-range IoT'], ['802.11p', 'Vehicular communication at 5.9 GHz'],
          ]} />
        </Section>
        <Section kind="play" n="3" title="Channel planner (2.4 GHz)">
          <Play title="Pick channels for three neighbouring access points">
            {[0, 1, 2].map((k) => <div key={k} className="row" style={{ marginTop: 6 }}><span>AP {k + 1}</span><Seg value={sel[k]} onChange={(v) => setSel((s) => s.map((x, j) => (j === k ? v : x)))} options={Array.from({ length: 13 }).map((_, i) => ({ v: i + 1, label: String(i + 1) }))} /></div>)}
            <Readouts items={[['Channels', sel.join(', ')], ['Overlap?', overlap ? 'yes' : 'no']]} />
            <div className={'fb ' + (overlap ? 'no' : 'ok')}>{overlap ? 'Some channels are less than 5 apart, so their ~22 MHz signals overlap and interfere.' : 'All channels are at least 5 apart: no overlap. The classic plan is 1, 6, 11.'}</div>
          </Play>
        </Section>
        <Section kind="check" n="4" title="Check yourself">
          <MCQ id="std-1" q="Which standard first brought OFDM to the 2.4 GHz band while staying compatible with 802.11b?" opts={['802.11a', '802.11g', '802.11n', '802.11e']} answer={1} why="802.11g (2003): OFDM, 54 Mbit/s at 2.4 GHz." />
          <MCQ id="std-2" q="Which amendment adds QoS to the 802.11 MAC?" opts={['802.11i', '802.11e', '802.11h', '802.11b']} answer={1} why="802.11e: EDCA and HCCA." />
          <MCQ id="std-3" q="Wi-Fi 6 is…" opts={['802.11n', '802.11ac', '802.11ax', '802.11be']} answer={2} why="Wi-Fi 4 = n, 5 = ac, 6 = ax, 7 = be." />
        </Section>
        <Takeaways items={['802.11 (1997, 2 Mbit/s) → b (1999, 11 Mbit/s, 2.4 GHz) → a (1999, 54, 5 GHz OFDM) → g (2003, 54, 2.4 GHz OFDM) → n (Wi-Fi 4, MIMO, 600 Mbit/s) → ac (Wi-Fi 5) → ax (Wi-Fi 6, OFDMA) → be (Wi-Fi 7).', 'Supplements: e QoS, i security (WPA2), h DFS/TPC, f IAPP, s mesh, r fast roaming, p vehicles.', '2.4 GHz: 5 MHz spacing, ~22 MHz wide → non-overlapping channels 1, 6, 11.']} />
      </>
    )
  },
}

export const CH4WLAN: LessonDef[] = [wlanOverview, wlanArch, wlanPhy, csmaCa, rtsCts, wlanFrame, wlanMgmt, wlanStds]
void Hl; void Rings; void Building
