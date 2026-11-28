import { Eq, Q } from './util'

export const servicesNotes = () => (
  <>
    <h3>Services shape the network</h3>
    <p>A mobile network is built to deliver <em>services</em>, not just bits. The lecture groups them into voice, data and multimedia, and for each asks three questions: how much <strong>delay</strong> can it tolerate, how much <strong>loss</strong>, and how much <strong>data rate</strong> does it need? The answers decide how the radio resources are shared and how the protocols behave.</p>
    <h3>Voice</h3>
    <p>Voice is real-time, two-way speech. If the delay is more than a few tens of milliseconds, people talk over each other, so the delay requirement is the tightest of all services. The data rate is low and steady (a speech codec produces roughly 8 to 32 kbps). A little loss is tolerable because codecs can conceal missing frames: a brief glitch is better than a delay. Voice was circuit-switched in 1G and 2G, with a dedicated channel or slot for the whole call, and later moved to packets as VoIP, VoLTE (over LTE) and VoNR (over 5G).</p>
    <h3>Data</h3>
    <p>Messages, files, web pages, email and sensor readings are data. Delay is more forgiving (hundreds of milliseconds for interactive use, seconds for background transfers) but the data must arrive <em>intact</em>, so lost packets are repaired by retransmission, as TCP does. Data is bursty: little for a while, then a sudden page load. This suits <strong>packet switching</strong>, introduced to mobile networks with GPRS, where many users share the same links and take capacity only when they have something to send. A bulk download wants as much data rate as the radio can give but tolerates delay.</p>
    <h3>Multimedia</h3>
    <p>Images, clips, music, video calls, streaming TV and gaming need higher throughput than voice or ordinary data. Live and real-time uses (a video call, live sport) need a delay bound and can conceal some loss; recorded streaming (YouTube, Netflix, lecture capture) uses a buffer of several seconds, so the rate can be smoothed and lost packets repaired before playout. Multimedia is typically packet switched.</p>
    <Q t="One-line summary">Voice: tight delay, low rate. Data: must arrive intact, bursty. Multimedia: high rate, with either a delay bound (live) or a buffer (on demand).</Q>
    <p>These requirements explain many design choices later in the course: why voice gets guaranteed time slots in GSM while data uses best-effort packets, why 4G puts everything on IP, and why 5G defines separate service classes for broadband (eMBB), low-latency control (URLLC) and massive IoT (mMTC).</p>
  </>
)

export const appsNotes = () => (
  <>
    <h3>Seven families of applications</h3>
    <p>Mobile computing is used in personal, social, business and industrial settings. The lecture groups the applications into seven families. For an exam, learn each family as a name, a short definition and two examples.</p>
    <ol>
      <li><strong>Personal communication.</strong> Voice calls and VoIP, SMS and instant messaging, video calling, and tethering (using a phone as a hotspot).</li>
      <li><strong>Information access.</strong> Web browsing, email, maps and navigation, university e-learning and lecture replay.</li>
      <li><strong>Commerce.</strong> Mobile banking and payments, digital wallets, tickets for transport and events, retail and shopping, and supply-chain tracking.</li>
      <li><strong>Media.</strong> Music and albums, mobile TV, on-demand video such as YouTube and Netflix, podcasts and media sharing.</li>
      <li><strong>Enterprise.</strong> Field staff reaching a company database through a two- or three-tier client–server architecture; remote access to company systems; productivity software such as email, CRM and ERP.</li>
      <li><strong>Embedded and sensing.</strong> Smart meters for electricity, gas and water; home security cameras and alarms; vehicle telematics; industrial automation and IoT sensors.</li>
      <li><strong>Short-range.</strong> Bluetooth headsets, printers and object exchange; file exchange; infrared (IrDA) line-of-sight links; wireless personal area networks (PANs).</li>
    </ol>
    <h3>Connecting applications to requirements</h3>
    <p>Each family makes different demands of the network. Personal communication wants low delay. Media wants high throughput. Embedded sensing wants very low power and support for huge numbers of devices at low data rates. Enterprise access wants security and reliability. Short-range links want low cost and low power over a few metres. Being able to say which requirement dominates for each family shows you understand the services lesson, not just a list of examples.</p>
  </>
)

export const diffNotes = () => (
  <>
    <h3>A first look at the difficulties</h3>
    <p>Wireless and mobile computing is harder than wired computing for four reasons that return throughout the course.</p>
    <p><strong>1. The radio channel is variable.</strong> Signal strength depends on where the user is, what is around, and how fast they are moving. Spectrum is scarce, shared and licensed. The tools for this are antennas, propagation analysis, modulation and multiple access (Chapter 3).</p>
    <p><strong>2. Mobility requires handoff.</strong> A moving user passes from cell to cell, and the network must keep the connection alive. At the network layer the device’s address and route may change. The tools are cellular handoff and Mobile IP (Chapters 5 and 6).</p>
    <p><strong>3. Devices are constrained.</strong> A handset has a small battery, a small, low-gain antenna, and a small processor, because it is designed to be carried. The tools are energy-aware design, the device software stack and mobile operating systems (Chapter 2).</p>
    <p><strong>4. The medium is open and the world heterogeneous.</strong> Anyone nearby can listen to or inject radio signals, so authentication and encryption are essential (Chapter 7). And the “cloud” services and applications are reached across networks with different standards, so interworking and protocols matter.</p>
    <h3>A map of technologies</h3>
    <ul>
      <li><strong>Cellular</strong> (GSM, UMTS, LTE, 5G): wide-area voice and data.</li>
      <li><strong>WLAN 802.11</strong> (Wi-Fi): local hotspots and campuses.</li>
      <li><strong>WiMAX</strong>: metropolitan broadband.</li>
      <li><strong>Bluetooth</strong>: wireless personal area networks.</li>
      <li><strong>ZigBee</strong>: low-power IoT and sensor networks.</li>
      <li><strong>IrDA</strong>: infrared line-of-sight links.</li>
      <li><strong>Mobile IP</strong>: mobility and roaming at the network layer.</li>
      <li><strong>Ad hoc / WSN</strong>: infrastructure-less and wireless sensor networks.</li>
    </ul>
    <Q>Read the course backwards: each chapter exists to answer a difficulty. When a technology feels abstract, ask which of the four difficulties it was invented to fix.</Q>
  </>
)

export const examQNotes = () => (
  <>
    <h3>How to use the ten questions</h3>
    <p>The lecture ends with the ten questions you are expected to be able to write in an exam. They cover every part of Chapter 1: definitions, the frequency–wavelength relation, antennas, path loss, propagation mechanisms, modulation rates, GSM numbers, cellular reuse, the wireless–mobile distinction, and 5G service classes.</p>
    <p>The best way to learn them is active: write your own answer first, then compare it with the model. Do not read the model first. When you are marked you will be judged on whether you showed the right <em>method</em>, so the model answers on this page show the structure examiners look for.</p>
    <h3>A marking-scheme mindset</h3>
    <ul>
      <li><strong>Definitions:</strong> one precise sentence each, plus an example. Keep medium (wireless) and endpoint (mobile) clearly separate.</li>
      <li><strong>Calculations:</strong> state the formula, substitute with units, give the final answer with units. For dB answers say whether it is a gain or a loss.</li>
      <li><strong>Explanations:</strong> give the reason, not just the result (for example the guard channel behind 124 vs 125).</li>
      <li><strong>Lists:</strong> use the exact names (eMBB, URLLC, mMTC).</li>
    </ul>
    <h3>Five habits that save marks</h3>
    <ol>
      <li>Convert units before substituting: cm to m, µW to mW.</li>
      <li>Use 10 log for power ratios and 20 log for distance ratios.</li>
      <li>Check direction: closer means more power, farther means less.</li>
      <li>Remember D/R first, then multiply by R for a distance.</li>
      <li>Write the final answer on its own line with its unit.</li>
    </ol>
  </>
)

export const drillNotes = () => (
  <>
    <h3>Why an unseen drill?</h3>
    <p>An exam rarely repeats the numbers from lectures. It repeats the <em>methods</em>. This drill uses six situations that are not in the slides but need only the formulas you already know. If you can solve them cold, you are ready for any variation.</p>
    <h3>The six methods</h3>
    <ul>
      <li><strong>P1, frequency to wavelength to antenna length.</strong> λ = c/f; then λ/2 and λ/4. At 3.5 GHz λ = 8.57 cm, λ/2 = 4.29 cm, λ/4 = 2.14 cm.</li>
      <li><strong>P2, power versus distance and dB.</strong> From 250 m to 1 km the distance is ×4, so the power is ÷16: 12 mW becomes 0.75 mW, a change of 10 log(1/16) = −12.04 dB.</li>
      <li><strong>P3, channel allocation.</strong> Total channels = 10 MHz / 200 kHz = 50; subtract the 2 guard channels: 48 traffic channels.</li>
      <li><strong>P4, reuse distance.</strong> D = R√(3N) = 1.2 × √12 = 4.157 km.</li>
      <li><strong>P5, QAM rates.</strong> 16-QAM has k = 4, so 80 ksym/s gives 320 kb/s. To reach 640 kb/s at the same symbol rate you need k = 8, which is 256-QAM.</li>
      <li><strong>P6, GSM frame.</strong> 8 × 577 µs = 4.616 ms; frames per second = 1/0.004616 ≈ 217.</li>
    </ul>
    <p>Try each problem before opening the solution. If you get one wrong, go back to the lesson on that method and redo the matching worked example.</p>
  </>
)

export const wrapNotes = () => (
  <>
    <h3>What Chapter 1 gave you</h3>
    <p>Chapter 1 is the foundation of the whole course. You learned what communication is and how a system is organised into five boxes; the difference between wireless (a medium) and mobile (an endpoint that moves); what a signal is and how amplitude, frequency and phase describe it; the guided and unguided media and the f = 300/λ formula; how the spectrum is divided and why spectrum is a regulated, shared resource; how antennas work and why their size follows wavelength; how radio waves propagate, with five behaviours and the 1/d² law; how decibels simplify path-loss arithmetic; how analog and digital modulation put information on a carrier; how multiple-access methods share the medium; how GSM and the cellular concept work, and how reuse distance follows from D = R√(3N); and how services and applications drive requirements.</p>
    <h3>What the lecturer asks you to do next</h3>
    <ul>
      <li><strong>Read</strong> the opening chapters of Raj Kamal, <em>Mobile Computing</em>, on mobile communication and mobile computing.</li>
      <li><strong>Rebuild from memory:</strong> the obstacle-versus-λ table, the GSM 900 band, D = R√(3N), and the 1G–5G ladder.</li>
      <li><strong>Prepare for the week-2 lab</strong> (WLAN design and configuration) by revising Ethernet switching and IP addressing from CoSc 3211.</li>
      <li><strong>Next lecture: Chapter 2.</strong> Fundamentals of mobile computing: devices, operating systems, issues and challenges, technologies and applications, client–server models, and the software stack.</li>
    </ul>
    <h3>How to revise efficiently</h3>
    <ol>
      <li>Do the final mixed quiz without notes; for each miss, re-read that lesson’s Notes section.</li>
      <li>Redo the fresh-number drills in the decibel, relative-power, GSM and reuse lessons until you are right three times in a row.</li>
      <li>Reproduce the formula checklist from memory on paper, then compare with the Formula sheet.</li>
      <li>Explain wireless versus mobile aloud, with the 2×2 of examples, as if teaching a friend.</li>
    </ol>
  </>
)
