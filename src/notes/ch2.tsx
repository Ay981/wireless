import { Q } from './util'

export const fundamentalsNotes = () => (
  <>
    <h3>A definition you can write in the exam</h3>
    <p>Raj Kamal defines <strong>mobile computing</strong> as the process of computation on a mobile device where a set of distributed computing systems or service-provider servers participate, connect and synchronise through mobile communication protocols. A shorter, common version: mobile computing is a technology that allows transmission of data, voice and video via a computer or any other wireless-enabled device <em>without having to be connected to a fixed physical link</em>. It is also used as an umbrella term for accessing network services <strong>anyplace, anytime, anywhere</strong>.</p>
    <p>Notice the three words in Kamal’s definition: servers <em>participate</em> (the work is distributed), devices <em>connect</em> (over wireless links) and data is <em>synchronised</em> (the device holds copies of data whose master is elsewhere). Those three words foreshadow the architecture lesson.</p>
    <h3>The three components</h3>
    <p><strong>1. Mobile communication.</strong> The infrastructure that lets devices communicate reliably and seamlessly: the networks (cellular, Wi-Fi, Bluetooth, satellite), the protocols, the services, the bandwidth and the portals. It has to hide, as far as possible, the fading, interference and handovers of the radio link.</p>
    <p><strong>2. Mobile hardware.</strong> The mobile devices or device components that receive or access the service: smartphones, tablets, laptops, PDAs, wearables and sensors. They are battery-powered, have small screens and input, and contain radios operating in full- or half-duplex.</p>
    <p><strong>3. Mobile software.</strong> The programs that run on the mobile hardware: the mobile operating system (Android, iOS) and the applications. The software must cope with the characteristics of the mobile environment: disconnections, varying bandwidth, limited energy and location changes.</p>
    <h3>The four characteristics</h3>
    <ul>
      <li><strong>Portability</strong>: the device is small and light enough to be carried and used while the user moves.</li>
      <li><strong>Connectivity</strong>: it stays connected to the network with minimal lag or downtime as it moves, using whichever network is available.</li>
      <li><strong>Social interactivity</strong>: it supports sharing and collaboration between users.</li>
      <li><strong>Individuality</strong>: it adapts to the individual user (personal settings, context, location).</li>
    </ul>
    <Q t="Memory trick">P-C-S-I: “Phones Connect Social Individuals”.</Q>
    <h3>Nomadic and mobile computing</h3>
    <p>Not every use of a laptop away from the office is mobile computing in the strict sense. <strong>Nomadic computing</strong> means working at different locations but not while moving between them: the laptop is used in one hotel, closed, carried, and opened again in another. Each session starts fresh, so the only problem is reconnecting. <strong>Mobile computing</strong> in the strict sense means the session continues <em>while</em> the user moves, for example navigation or a video call in a moving car. That requires handover, roaming and location management. Compare this with the wireless-vs-mobile grid from Chapter 1: a nomadic laptop plugged into wall sockets is “mobile and wired”.</p>
    <h3>Advantages often listed</h3>
    <p>Location flexibility (work from anywhere), time saved, higher productivity (field staff do not travel back to the office), easier research and data collection in the field, entertainment, and streamlined business processes such as paperless orders and instant updates.</p>
  </>
)

export const architectureNotes = () => (
  <>
    <h3>What the architecture has to provide</h3>
    <p>Kamal describes mobile computing architecture as the architectural requirements for programming a mobile device. They fall into three groups. <strong>Programming languages</strong>: Java has been dominant (J2ME for small devices, Java Card for smartcards, J2EE on servers), with C/C++ for systems code, and today Kotlin, Swift and Dart (Flutter). <strong>Functions of the OS</strong>: run applications without regard to the hardware, schedule multiple tasks, manage tasks and memory, provide communication interfaces and configurable GUI libraries. <strong>Middleware</strong>: software components that link the application components with network-distributed components, such as discovering nearby Bluetooth devices or a hotspot, or retrieving data from a network database.</p>
    <h3>Client–server in two tiers</h3>
    <p>In a <strong>two-tier</strong> architecture the mobile client talks directly to a server that holds the data. It is simple, but every query and its result cross the slow, unreliable radio link, and the device must do the work of formatting requests and processing results. A <em>fat client</em> keeps much of the logic on the device; a <em>thin client</em> mostly displays what the server sends.</p>
    <h3>Three tiers</h3>
    <p>In a <strong>three-tier</strong> architecture the application interface, the functional logic and the database are kept in three different layers.</p>
    <ul>
      <li><strong>Tier 1, presentation (client).</strong> Runs on the device: the user interface, input handling and validation, and <em>local copies</em> of the data the user needs. Data can be <strong>hoarded</strong> here before a planned disconnection.</li>
      <li><strong>Tier 2, application (middleware).</strong> Runs on application servers: the business logic, authentication and transactions, a <strong>synchronisation server</strong> that keeps the local copies on many devices consistent with the database, protocol conversion, compression and transcoding for small screens, and push-notification gateways.</li>
      <li><strong>Tier 3, data (enterprise).</strong> The enterprise database servers (Oracle, IBM DB2, XML stores). Only local copies of the database exist on mobile devices; the master copy lives here.</li>
    </ul>
    <p>Why this suits mobile devices: the device stays light and saves energy, less data crosses the radio link, business rules can change without updating every phone, and the database is never exposed directly to the radio side.</p>
    <h3>N tiers</h3>
    <p>With more servers in between (a presentation server, an application server, a multimedia server), the architecture becomes <strong>N-tier</strong>. Kamal’s counting rule: the number of tiers equals <strong>2 plus the number of in-between servers</strong> between the database and the client device. The servers connect to each other with RPC, Java RMI, JNDI or HTTP/HTTPS.</p>
    <h3>Middleware services</h3>
    <ul>
      <li><strong>Service discovery</strong>: find services in range (Bluetooth SDP, UPnP).</li>
      <li><strong>Adaptation and context awareness</strong>: adjust data fidelity and caching to bandwidth and battery. <strong>Adapters</strong> convert data from one format or protocol to another, for example from the synchronisation server’s format to the device database’s format.</li>
      <li><strong>Caching and hoarding</strong> for offline operation.</li>
      <li><strong>Synchronisation</strong>: one-to-one (phone with a PC) or one-to-many (server with many devices).</li>
      <li><strong>Messaging and remote calls</strong>: message queues, RPC, RMI.</li>
    </ul>
    <Q>If asked to “explain the three-tier architecture of a mobile computing system”, draw the device, the middle tier with business logic and synchronisation, and the database, then say what flows between them and why the middle tier helps a mobile device.</Q>
  </>
)

export const devicesNotes = () => (
  <>
    <h3>No sharp classification</h3>
    <p>Schiller stresses that there is no precise classification of mobile devices by size, shape, weight or computing power, and that companies keep inventing new categories. He gives a ladder ordered by increasing performance (CPU, memory, display, input).</p>
    <ol>
      <li><strong>Sensor</strong>: transmits state information with no user interaction. Example: a switch on the office door tells your phone not to accept calls when the door is closed.</li>
      <li><strong>Embedded controllers</strong>: the simple controllers inside keyboards, mice, headsets, washing machines, coffee machines and TV sets. If they can talk to the phone, the hair dryer can switch off when the phone rings.</li>
      <li><strong>Pager</strong>: a very simple receiver with a tiny display that shows short text messages and cannot send. SMS has made it nearly redundant except for emergency services.</li>
      <li><strong>Mobile phone</strong>: originally voice and short messages with a monochrome text display; increasingly colour, touch screen and browser.</li>
      <li><strong>Personal digital assistant (PDA)</strong>: calendar, notepad, mail; pen input with handwriting recognition.</li>
      <li><strong>Pocket computer</strong>: tiny keyboards, colour displays, simple versions of desktop programs.</li>
      <li><strong>Notebook/laptop</strong>: desktop performance and software; differs only in size, weight and battery operation. Touch-operated versions are tablet PCs.</li>
    </ol>
    <p>Today’s smartphones and tablets merged the phone, PDA and pocket computer, and wearables (smartwatches, fitness bands) and IoT devices extend the ladder downwards again.</p>
    <h3>Kamal’s smart systems</h3>
    <ul>
      <li><strong>Smartcards</strong>: cards with an embedded microcontroller and memory; contact (chip pads) or contactless (radio). The GSM SIM and chip bank cards are smartcards.</li>
      <li><strong>Smart labels</strong>: RFID tags with an antenna and a chip that answer a reader; used for inventory and supply chains.</li>
      <li><strong>Smart tokens</strong>: small authentication devices such as USB security keys.</li>
      <li><strong>Sensors and actuators</strong>: sense the environment and act on it; used in robots and cars.</li>
      <li><strong>Smart appliances</strong> and <strong>set-top boxes</strong>: networked home devices.</li>
    </ul>
    <h3>Inside a smartphone</h3>
    <p>A system-on-chip with ARM CPU cores, GPU and the cellular modem; RAM and flash storage (no hard disk); a touch display; a battery; several radios (cellular, Wi-Fi, Bluetooth, NFC, GNSS receiver); and many sensors (accelerometer, gyroscope, magnetometer, proximity and light sensors, cameras, microphones).</p>
    <h3>Limitations of mobile devices</h3>
    <p>Kamal groups them into three. <strong>Quality and security of service</strong>: accessibility (dead zones and shadowing), range (transmit power limited to a fraction of a watt), connectivity (errors, variable latency, disconnections during handovers), security (eavesdropping, theft) and mobility (signalling for location updates and handoff). <strong>Energy constraints</strong>: battery energy density grows only a few per cent a year while processors demand more; transmitting costs the most energy, receiving less, sleeping least, so OSs use dynamic voltage and frequency scaling, deep-sleep modes and offloading to the cloud. <strong>Hardware limitations</strong>: flash memory instead of disks, limited RAM, and limited shared bandwidth. Schiller adds small keyboards and displays that make input and graphics hard.</p>
    <Q>The energy problem is the one both textbooks put first: more features and more performance drain the battery faster, and wireless transmission itself consumes a lot of energy.</Q>
  </>
)

export const mobileOSNotes = () => (
  <>
    <h3>Functions of a mobile operating system</h3>
    <p>An OS lets the user run applications without considering the hardware details. On a mobile device Kamal lists its functions as: scheduling multiple tasks; management of tasks and memory; interfaces for communication (radios, USB, serial); configurable GUI libraries; and middleware components such as service discovery.</p>
    <h3>What is different on a phone</h3>
    <ul>
      <li><strong>Power management.</strong> The OS puts the CPU and radios into sleep states, scales voltage and frequency, batches background work and network access (Android’s Doze and App Standby).</li>
      <li><strong>Memory without swap.</strong> Desktop OSs page memory out to disk. Phones use flash, which wears out with many writes and costs energy, so the OS ends background apps instead: the <strong>low memory killer</strong> on Android, <strong>Jetsam</strong> on iOS. Apps save their state so they can be restored.</li>
      <li><strong>Radios in real time.</strong> The modem must meet tight timing on the air interface; it usually runs its own real-time OS beside the main one.</li>
      <li><strong>Application lifecycle.</strong> Apps are created, paused, resumed and destroyed by the OS according to what is on screen.</li>
      <li><strong>Security.</strong> Each app runs in a sandbox with its own identity; access to the camera, location or contacts requires permission.</li>
    </ul>
    <h3>Android</h3>
    <p>Developed by Google and released as open source (the Android Open Source Project). Its architecture from bottom to top:</p>
    <ol>
      <li><strong>Linux kernel</strong>: drivers, power management, process and memory management, the Binder IPC mechanism, security.</li>
      <li><strong>Hardware abstraction layer (HAL)</strong>: standard interfaces so the framework can use any manufacturer’s camera, Bluetooth or sensors.</li>
      <li><strong>Native C/C++ libraries</strong> (SQLite, OpenGL ES, WebKit, media) and the <strong>Android Runtime (ART)</strong>. Apps are compiled to DEX bytecode; ART compiles it to native code ahead of time and just in time. ART replaced the older Dalvik virtual machine.</li>
      <li><strong>Java API framework</strong>: activity manager, content providers, notification manager, view system, location and telephony managers.</li>
      <li><strong>System and user apps</strong>: phone, SMS, browser, and the apps you install, written in Kotlin or Java.</li>
    </ol>
    <h3>iOS</h3>
    <p>Apple’s closed-source OS for the iPhone, built on the <strong>XNU</strong> hybrid kernel (Mach microkernel plus BSD). Its layers from bottom to top: <strong>Core OS</strong> (kernel, drivers, security, power), <strong>Core Services</strong> (networking, SQLite, location, iCloud), <strong>Media</strong> (graphics, audio, video) and <strong>Cocoa Touch</strong> (UIKit/SwiftUI, multi-touch, notifications). Apps are written in Swift or Objective-C and compiled ahead of time to native ARM code; they run in sandbox containers and all code must be signed.</p>
    <h3>Other mobile operating systems</h3>
    <ul>
      <li><strong>Symbian OS</strong>: pre-emptive multitasking OS used by Nokia and Sony Ericsson; dominant in the 2000s.</li>
      <li><strong>Windows CE / Windows Mobile / Windows Phone</strong>: Microsoft’s modular real-time OS family for Pocket PCs and phones.</li>
      <li><strong>Palm OS</strong>: simple, memory-efficient OS for Palm PDAs.</li>
      <li><strong>BlackBerry OS</strong>: Research In Motion’s OS, famous for push e-mail.</li>
      <li><strong>Linux for mobile devices</strong>: Maemo, MeeGo, Tizen (Samsung watches and TVs), KaiOS (smart feature phones).</li>
      <li><strong>HarmonyOS</strong>: Huawei’s OS for phones and IoT devices.</li>
    </ul>
    <Q>For an Android-vs-iOS question, compare: openness and licence, kernel, layers, app language, execution model, hardware range and app distribution.</Q>
  </>
)

export const challengesNotes = () => (
  <>
    <h3>Three sources of difficulty</h3>
    <p>Forman and Zahorjan’s classic paper “The challenges of mobile computing” groups the problems by their source. The grouping is easy to remember and makes a good structure for any essay question on this topic. Kamal and Schiller list the same issues under headings such as limitations of mobile computing and limitations of mobile devices.</p>
    <h3>1. Wireless communication</h3>
    <ul>
      <li><strong>Disconnection.</strong> Coverage holes, shadowing behind buildings, handovers and switched-off radios interrupt the link. Software must survive it rather than crash.</li>
      <li><strong>Low bandwidth.</strong> Wireless links offer much less than wired ones and the capacity of a cell is shared.</li>
      <li><strong>High bandwidth variability.</strong> The rate can change by orders of magnitude as the user moves from Wi-Fi to 4G to 2G, or deeper into a building.</li>
      <li><strong>High error rates and variable latency</strong> from fading and interference.</li>
      <li><strong>Heterogeneous networks.</strong> The device moves between networks with different rates, costs and protocols.</li>
      <li><strong>Security risks.</strong> Anyone in range can listen to or inject radio signals.</li>
    </ul>
    <h3>2. Mobility</h3>
    <ul>
      <li><strong>Address migration.</strong> An IP address encodes the network a device is attached to. When the device moves, either its address changes (and connections break) or the network must hide the move: this is the job of Mobile IP.</li>
      <li><strong>Location-dependent information.</strong> The right printer, time zone, nearby services and local rules depend on where the user is.</li>
      <li><strong>Migrating locality.</strong> The “nearest” server or cache changes as the user moves, so data placement must follow.</li>
      <li><strong>Handover and location management.</strong> Keeping sessions alive across cells and finding the user for incoming calls.</li>
    </ul>
    <h3>3. Portability</h3>
    <ul>
      <li><strong>Low power.</strong> Batteries are the heaviest part of a device and improve slowly. Every transmission and every CPU cycle costs energy.</li>
      <li><strong>Risks to data.</strong> Portable devices are dropped, lost and stolen; the data on them must be protected and backed up.</li>
      <li><strong>Small user interface.</strong> Small screens and keyboards limit what can be shown and typed.</li>
      <li><strong>Small storage capacity.</strong> Less memory and storage than a desktop, so caching must be selective.</li>
    </ul>
    <h3>Techniques that answer them</h3>
    <p><strong>Disconnected operation</strong>, made famous by the Coda file system, has three states. In <strong>hoarding</strong> the client, still connected, fills its cache with the files the user is likely to need. In <strong>emulation</strong>, while disconnected, the client acts as the server for the cached files and logs every update. In <strong>reintegration</strong>, after reconnection, the logged updates are sent back and conflicts are resolved.</p>
    <p>Other techniques: <strong>caching and prefetching</strong> and <strong>compression</strong> for low bandwidth; <strong>adaptive applications</strong> that change fidelity (lower video resolution) when bandwidth drops; <strong>FEC and link-level retransmission</strong> for errors; <strong>encryption and authentication</strong> for security; <strong>Mobile IP</strong> for address migration; <strong>location management</strong> and edge servers for migrating locality; <strong>sleep modes, dynamic voltage and frequency scaling, batching and computation offloading</strong> for energy; <strong>device encryption and remote wipe</strong> for theft.</p>
    <Q>Communication asymmetry is a related issue: the downlink usually has much more bandwidth than the uplink, and transmitting costs the device far more energy than receiving. Good mobile protocols therefore let the server do the heavy work and keep the device’s transmissions short.</Q>
  </>
)

export const technologiesNotes = () => (
  <>
    <h3>A ladder of radios</h3>
    <p>Mobile computing uses many wireless technologies at once. The simplest way to remember them is by range, from centimetres to the whole planet. Range trades off against data rate, power consumption and cost.</p>
    <ul>
      <li><strong>NFC and RFID.</strong> Near field communication works at 13.56 MHz over a few centimetres by magnetic coupling; the short range is a security feature for payments, tickets and access cards. RFID tags are read by a reader that powers them by radio.</li>
      <li><strong>IrDA.</strong> Infrared links of about a metre, line of sight, 115 kbit/s to 4 Mbit/s; once common on phones and PDAs, today mostly remote controls.</li>
      <li><strong>Bluetooth and Bluetooth Low Energy.</strong> 2.4 GHz frequency hopping, about 10 m (up to 100 m for class-1 devices); headsets, keyboards, wearables. BLE is optimised for coin-cell devices.</li>
      <li><strong>ZigBee.</strong> IEEE 802.15.4 radios at 20–250 kbit/s with mesh networking, for sensors, smart homes and metering with years of battery life.</li>
      <li><strong>Wi-Fi.</strong> IEEE 802.11 wireless LANs in the licence-free 2.4, 5 and 6 GHz bands, from 11 Mbit/s (802.11b) to multi-gigabit rates (802.11ax/be).</li>
      <li><strong>WiMAX.</strong> IEEE 802.16 metropolitan broadband over several kilometres.</li>
      <li><strong>Cellular networks.</strong> GSM (2G: digital voice, SMS, 9.6 kbit/s circuit data) → GPRS (2.5G: packet data) → EDGE (2.75G: 8-PSK, up to about 384 kbit/s) → UMTS/HSPA (3G) → LTE (4G: OFDMA, MIMO, all-IP) → 5G NR (eMBB, URLLC, mMTC).</li>
      <li><strong>Satellite and positioning.</strong> Satellite phones and broadband cover ships, aircraft and remote areas. GNSS (GPS, Galileo, GLONASS, BeiDou) computes position from the signals of at least four satellites; assisted GPS, cell-ID and Wi-Fi positioning help where the sky is blocked.</li>
    </ul>
    <h3>Service and software technologies</h3>
    <p>On top of the radios run the service technologies of the mobile networks: <strong>SMS</strong> and <strong>MMS</strong> messaging; <strong>USSD</strong>, session-based menus over GSM signalling (the basis of many mobile-money services because it works on any phone without a data plan); and <strong>WAP</strong>, the early mobile-web stack. Software technologies include the mobile operating systems and their SDKs, <strong>J2ME</strong> (historic Java for feature phones), cross-platform frameworks, the mobile web, push notification services, and <strong>cloud and edge computing</strong>, which let a small device offload heavy work.</p>
    <Q>For a “which technology would you choose?” question, reason from the requirements: range, data rate, power, cost, and whether the users have smartphones and data plans.</Q>
  </>
)

export const applicationsNotes = () => (
  <>
    <h3>Applications by sector</h3>
    <p><strong>M-commerce and mobile banking.</strong> Buying, selling and paying with a mobile device: mobile wallets and transfers (telebirr and CBE Birr in Ethiopia, M-Pesa in Kenya), bill payment, airtime top-up, transport and event tickets, QR and NFC payments, stock trading. Kamal’s <strong>mobile cheque</strong>: photograph a cheque, the app reads it and deposits the money without visiting a branch. The key challenges are security and reaching users with basic phones, which is why USSD menus remain important.</p>
    <p><strong>M-health.</strong> Bluetooth-connected glucose meters and ECG monitors stream data to a phone and on to clinicians; SMS reminders improve medication and vaccination schedules; health workers send images to specialists (telemedicine).</p>
    <p><strong>M-learning.</strong> Learning platforms, lecture replay, offline study apps (like this site) and messaging groups for classes.</p>
    <p><strong>Location-based services.</strong> Maps and navigation, ride-hailing dispatch, “find the nearest pharmacy”, geofenced offers and the location-dependent services from Chapter 1.</p>
    <p><strong>Transport and logistics.</strong> Fleet tracking and vehicle telematics; supply-chain management with RFID tags and handheld scanners connected wirelessly to inventory databases (Kamal).</p>
    <p><strong>Emergency and public safety.</strong> Ambulances sending patient data ahead, emergency calls with caller location, ad hoc networks after disasters.</p>
    <p><strong>Enterprise and field work.</strong> Sales staff and technicians reach ERP and CRM systems through a three-tier client–server architecture, with data hoarded for offline work and synchronised later.</p>
    <p><strong>Entertainment and social.</strong> Music and video streaming, mobile games, social networks and messaging.</p>
    <p><strong>Agriculture and government.</strong> Price and weather alerts by SMS for farmers; e-government services, digital identity and online payments of taxes and utilities.</p>
    <h3>Tracing one application through the architecture</h3>
    <p>A USSD money transfer shows the three tiers clearly. The user dials a short code on any phone (tier 1, presentation). The request travels over GSM signalling channels to a USSD gateway and the mobile-money platform (tier 2), which shows the menus, checks the PIN and applies the business rules. The platform debits and credits the accounts in its database (tier 3), and an SMS receipt returns to both parties.</p>
    <Q>When you list applications in an exam, add the enabling technology and the main challenge for each. That turns a list into an explanation.</Q>
  </>
)
