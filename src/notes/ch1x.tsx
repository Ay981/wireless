import { Q } from './util'

export const historyNotes = () => (
  <>
    <h3>Why history belongs in this course</h3>
    <p>Each wireless system we study was a response to the limits of the one before. Knowing the order of events lets you explain design choices instead of memorising them: GSM went digital because Europe had too many incompatible analog systems, and Wi-Fi lives in the ISM band because nobody wanted to apply for a licence to network an office.</p>
    <h3>Before radio: wireless with light</h3>
    <p>The first wireless systems used light. Polybius describes smoke signals in Greece around 150 BC; in Han-dynasty China messages travelled along chains of signal towers. Mirrors flashed light on and off (an early “amplitude modulation”), and flags encoded words. In 1794 Claude Chappe built the <strong>optical telegraph</strong>, a network of towers with movable semaphore arms read by telescope. Navies still use flag codes when every other system fails.</p>
    <h3>Theory, proof and the first radio</h3>
    <p>In 1831 <strong>Michael Faraday</strong> demonstrated electromagnetic induction. In 1864 <strong>James Clerk Maxwell</strong> unified electricity and magnetism in four equations that predicted waves travelling at the speed of light. In 1886 <strong>Heinrich Hertz</strong> generated and detected those waves, proving the theory; the unit of frequency is named after him. Nikola Tesla soon extended the distance.</p>
    <p><strong>Guglielmo Marconi</strong> turned the physics into a product. He demonstrated wireless telegraphy in <strong>1895</strong> using long waves and very high power (more than 200 kW), made the first <strong>transatlantic</strong> transmission in <strong>1901</strong>, and opened commercial transatlantic links in 1907 with up to thirty 100-metre antennas on each side. Around the same time the first World Administrative Radio Conference coordinated frequency use worldwide: regulation is as old as radio itself.</p>
    <h3>Broadcasting and the first mobile phones</h3>
    <p>Reginald Fessenden broadcast voice and music in 1906. Wireless voice crossed the US in 1915, the first commercial radio station (KDKA, Pittsburgh) opened in 1920, and a train telephone ran between Hamburg and Berlin in 1926. Edwin Armstrong introduced <strong>frequency modulation</strong> in 1933, which is far less sensitive to noise than AM.</p>
    <p>Car radiotelephones followed (the US in 1946, Germany’s A-Netz in 1958 and B-Netz in 1972). They were heavy, built into cars and had few customers. The first <strong>cellular</strong> systems, the first generation (1G), were analog: the Nordic <strong>NMT</strong> at 450 MHz (agreed in 1979) and the US <strong>AMPS</strong> at 850 MHz (1983). By the early 1980s Europe had a handful of incompatible analog standards, so a phone stopped working at the border.</p>
    <h3>The digital decade</h3>
    <p>In 1982 the European conference of postal and telecommunications administrations (CEPT) set up the <strong>Groupe Spéciale Mobile</strong> with four goals: new spectrum at 900 MHz, roaming throughout Europe, fully digital, voice and data. GSM was standardised in 1991 (over 5,000 pages, 124 full-duplex channels, SMS of 160 characters, encryption, 9.6 kbit/s data) and launched in 1992; the name became <em>Global System for Mobile communications</em>. Cordless phones went digital with DECT (1991). The first wireless LAN standard, <strong>IEEE 802.11</strong>, appeared in 1997 at 2 Mbit/s in the 2.4 GHz ISM band. 1998 brought Iridium satellite phones and the choice of UMTS for IMT-2000; 1999 brought <strong>802.11b and Bluetooth</strong>; 2000 brought GPRS packet data and 802.11a at 54 Mbit/s.</p>
    <h3>Mobile broadband</h3>
    <p>Third-generation service started in Japan in 2001 (FOMA). The first commercial <strong>LTE</strong> (4G) networks opened in 2009 and the first commercial <strong>5G</strong> networks in 2019. In parallel, Wi-Fi grew from 2 Mbit/s to multi-gigabit rates with 802.11n, ac, ax and be.</p>
    <Q>A one-line summary for the exam: Maxwell predicted, Hertz proved, Marconi commercialised; 1G analog (NMT, AMPS) → 2G digital (GSM) → 3G → 4G → 5G; WLAN from 1997, Bluetooth from 1999.</Q>
  </>
)

export const refModelNotes = () => (
  <>
    <h3>Why a reference model?</h3>
    <p>A reference model splits communication into layers, each offering a service to the layer above and using the service of the layer below. Schiller uses a five-layer model (the Internet model: physical, data link, network, transport, application) and asks, for each layer: <em>what changes when the link is wireless and the user is mobile?</em> The answers form a list of problems, and most of the course is the list of solutions.</p>
    <h3>The scenario</h3>
    <p>A portable device (Schiller draws a PDA; today it would be a phone) communicates over radio with a <strong>base station</strong>. The base station consists of a radio transceiver and an <strong>interworking unit</strong> that joins the wireless link to the fixed network. The fixed network carries the data to a conventional computer. The PDA and the computer are <strong>end systems</strong> and run all five layers. The base station is an <strong>intermediate system</strong>; it needs only the network, data link and physical layers. Because peers communicate only with peers (transport with transport, network with network), the applications never notice the intermediate system.</p>
    <h3>The layers in a wireless and mobile world</h3>
    <p><strong>Physical layer.</strong> Converts a stream of bits into signals at the sender and back at the receiver. For wireless this means <strong>frequency selection</strong>, <strong>generation of the carrier frequency</strong>, <strong>signal detection</strong> (despite heavy interference), <strong>modulation</strong> of data onto the carrier, and, depending on the scheme, encryption. Chapter 3 of our course covers it.</p>
    <p><strong>Data link layer.</strong> Accessing the medium, multiplexing different data streams, correcting transmission errors and synchronisation (detecting where a frame begins). It provides a reliable point-to-point connection between two devices, or point-to-multipoint between one sender and several receivers. Wireless makes medium access hard (hidden and exposed terminals) and errors frequent, which is why wireless MAC protocols and link-level retransmission exist.</p>
    <p><strong>Network layer.</strong> Routes packets through the network, or sets up a connection across many intermediate systems. Mobility raises four topics: <strong>addressing</strong> (an IP address normally says where you are), <strong>routing</strong>, <strong>device location</strong> and <strong>handover</strong> between networks. Mobile IP and cellular location management are the solutions.</p>
    <p><strong>Transport layer.</strong> Establishes an end-to-end connection and handles quality of service, flow control and congestion control. TCP was designed for wired networks, where lost packets almost always mean congestion. Over radio, packets are lost to errors and handovers too, and TCP wrongly slows down. Mobile TCP variants address this.</p>
    <p><strong>Application layer.</strong> Service location (finding a printer here), support for multimedia, <strong>adaptive applications</strong> that cope with large variations in bandwidth and delay, and web access from small devices. Video needs high data rate; interactive games need low latency and low jitter.</p>
    <Q>How to answer “explain the reference model for mobile communication”: draw the three systems (mobile end system, base station with three layers, fixed end system), then give one task and one wireless/mobile problem per layer.</Q>
  </>
)

export const serviceTypesNotes = () => (
  <>
    <h3>Where the classification comes from</h3>
    <p>The GSM specifications, which build on ISDN, group every service a mobile network offers into three types. The classification is not GSM-specific; it describes how any telecommunication network can be thought of, and later systems still use it.</p>
    <h3>The reference configuration</h3>
    <p>A mobile station is made of <strong>terminal equipment (TE)</strong>, the device the user works with (a laptop, a fax machine, the phone’s user interface), and a <strong>mobile termination (MT)</strong>, the radio part that talks to the network. Data flows TE → MT → the mobile network (PLMN) → possibly a transit network (such as the fixed telephone network) → the destination network → the partner’s TE. Between these elements sit standard interfaces; the services are defined relative to them.</p>
    <h3>Bearer services</h3>
    <p>A bearer service <strong>transfers data between user–network interfaces</strong>. It is defined only by the lower three layers (physical, data link, network) and does not care what the data means. GSM originally offered synchronous and asynchronous data at 2.4, 4.8 and 9.6 kbit/s, and later packet data.</p>
    <p>Bearer services come in two flavours. <strong>Transparent</strong> bearer services use only physical-layer functions, protected by <strong>forward error correction (FEC)</strong>. Because nothing is retransmitted, delay and throughput stay constant (as long as no handover happens), but errors that FEC cannot fix reach the user. <strong>Non-transparent</strong> bearer services add layer 2 and 3 protocols, in GSM the <strong>radio link protocol (RLP)</strong>, which detects errors and retransmits (ARQ). The result is almost error-free, but delay and throughput now vary with the radio conditions.</p>
    <Q>A quick way to remember it: transparent = “the network is a clear pipe, what goes in comes out, errors included”. Non-transparent = “the network checks and repairs the data, so you cannot see exactly when it will arrive”.</Q>
    <h3>Teleservices</h3>
    <p>Teleservices are <strong>complete, end-to-end services</strong> between users, including the terminal functions, so they involve all layers 1–7. GSM’s teleservices are dominated by voice: <strong>telephony</strong> with high-quality digital speech, the <strong>emergency number 112</strong> (free, highest priority, routed to the nearest emergency centre), the <strong>short message service</strong> (up to 160 characters, carried on signalling channels so messages can arrive during a call) and <strong>fax group 3</strong>. Later additions include enhanced and multimedia messaging.</p>
    <h3>Supplementary services</h3>
    <p>Supplementary services <strong>cannot stand alone</strong>. They enhance or modify a bearer service or teleservice. Typical examples: user identification (calling line identification presentation, CLIP, and restriction, CLIR), call redirection and <strong>call forwarding</strong> (unconditional, when busy, no reply, not reachable), <strong>call waiting</strong> and call hold, <strong>multiparty</strong> conferencing, <strong>closed user groups</strong> (a company’s private group), call barring, and advice of charge.</p>
    <h3>Two classifications, both correct</h3>
    <p>The introductory lecture classifies services by traffic type: voice, data, multimedia, with their different needs for delay, loss and rate. The bearer/tele/supplementary split classifies them by <em>what the network provides</em>. A video call can be described in both ways: it is a multimedia service (traffic), delivered as a teleservice, perhaps with call waiting as a supplementary service.</p>
  </>
)

export const appScenNotes = () => (
  <>
    <h3>Six application areas</h3>
    <p>Schiller’s first chapter motivates the whole field with six areas. For each, be ready to say what the user needs and which wireless technologies supply it.</p>
    <p><strong>Vehicles.</strong> Tomorrow’s cars (Schiller wrote this in 2003; it is today’s reality) receive music, news and traffic information by digital broadcast, use cellular networks for voice and data, know their position by GPS, and talk to each other in <strong>ad hoc car-to-car networks</strong> so that an accident ahead can be signalled to the cars behind before drivers see it. Buses, trucks, taxis and trains send position and status to their operators.</p>
    <p><strong>Emergencies.</strong> An ambulance can send vital information about a patient to the hospital, so doctors are ready when it arrives. After earthquakes, fires or floods the wired infrastructure may be destroyed; decentralised wireless ad hoc networks are then the only working communication.</p>
    <p><strong>Business.</strong> A travelling salesperson needs instant access to the company’s database: stock, prices, customer history. A modern laptop or phone keeps the user connected over WLAN, cellular or satellite and synchronises data whichever is available. The office moves with the person.</p>
    <p><strong>Replacement of wired networks.</strong> Wireless replaces cables where they are impossible or uneconomic: remote sensors such as weather stations or meters, temporary networks at trade shows, and <strong>historic buildings</strong> where drilling for cables is not allowed.</p>
    <p><strong>Infotainment and more.</strong> Internet access outdoors, a city or museum guide that shows information about the building in front of you, and ad hoc multiplayer games.</p>
    <p><strong>Location-dependent services.</strong> Many mechanisms try to <em>hide</em> mobility from applications (Mobile IP keeps the same IP address). But sometimes the application should <em>know</em> the location.</p>
    <h3>Five location-dependent services</h3>
    <ol>
      <li><strong>Follow-on services.</strong> Forwarding calls to your current location is the classic example. With mobile computing the idea extends to your whole working environment: e-mail, desktop and video calls follow you anywhere.</li>
      <li><strong>Location-aware services.</strong> The device learns what the current location offers. Printing from a hotel lobby should go to the lobby printer, not your office printer; the hotel can announce its printers and charge you for the job.</li>
      <li><strong>Privacy.</strong> The two classes above raise the question of who may know where you are, and when. You may want important e-mail forwarded but not video calls at dinner, and you do not want a hotel selling profiles of its guests.</li>
      <li><strong>Information services.</strong> You can <strong>pull</strong> information (“where is the nearest restaurant?”) or a service can <strong>push</strong> it to you (“the restaurant around the corner has a special offer”).</li>
      <li><strong>Support services.</strong> Caches, intermediate results and state information can follow the mobile device through the fixed network, so that everything is ready when it reconnects. This reduces delay and traffic, and helps devices too small to cache everything locally.</li>
    </ol>
    <Q>Push vs pull is a common short question. Pull: the user requests. Push: the service sends without a request.</Q>
  </>
)
