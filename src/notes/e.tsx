import { Eq, Q } from './util'

export const accessNotes = () => (
  <>
    <h3>The sharing problem</h3>
    <p>A radio channel is a shared resource. If two nearby phones transmit on the same frequency at the same time, the receiver hears a mixture and cannot recover either. A cellular network has to serve thousands of users in the same area, so it must have a rule for who may use which part of the resource. These rules are called <strong>multiple-access schemes</strong>.</p>
    <p>A helpful picture is a two-dimensional grid: time along one axis and frequency along the other. Each user is given some tiles of this grid. The schemes differ in how the tiles are shaped.</p>
    <h3>The five schemes</h3>
    <p><strong>FDMA (frequency division).</strong> The band is divided into frequency channels and each user is given a whole channel for the whole call. The tiles are long horizontal stripes. Guard bands are left between channels so neighbouring users do not overlap. First-generation analog systems (AMPS, NMT, TACS) worked this way.</p>
    <p><strong>TDMA (time division).</strong> Users share the same frequency but take turns. Time is divided into repeating frames, each split into slots, and a user transmits only in its own slot. The tiles are tall vertical stripes. Guard times between slots prevent overlap, and the system needs precise synchronisation. GSM divides each carrier into 8 slots.</p>
    <p><strong>CDMA (code division).</strong> Everyone transmits at the same time over the same wide band. Each user’s data is multiplied by its own fast <strong>spreading code</strong> (a sequence of +1 and −1 values called chips). At the receiver, multiplying by the same code again recovers that user’s data, while the other users’ signals, which use different, orthogonal codes, average out to nearly zero. The tiles all overlap; the separation is by code.</p>
    <Q t="A tiny CDMA example">Let user A have code (+ + + +) and user B code (+ − + −). If A sends the bit +1 and B sends −1, A transmits the chips (+1, +1, +1, +1) and B transmits (−1, +1, −1, +1). The air carries their sum, (0, 2, 0, 2). A multiplies the sum chip by chip with its own code and averages: (0 + 2 + 0 + 2) / 4 = +1, which is A’s bit. B does the same with its code (+ − + −): (0 − 2 + 0 − 2) / 4 = −1, which is B’s bit. Each receiver recovers its own bit although both signals overlapped completely in time and frequency. The interactive demo above lets you try all four combinations.</Q>
    <p><strong>OFDMA (orthogonal frequency division).</strong> The band is split into many narrow, closely spaced <strong>sub-carriers</strong> whose spacing is chosen so that they do not interfere (they are orthogonal). A scheduler gives each user a set of sub-carriers and time slots, and can change the allocation every millisecond to favour users with good channels. The tiles form a fine mosaic. OFDMA is used by LTE (4G), 5G NR and Wi-Fi 6.</p>
    <p><strong>SDMA (space division).</strong> The same time and frequency are reused in different places or directions: sectorised antennas, narrow beams from beamforming or MIMO, and of course the cells of a cellular network themselves.</p>
    <h3>Which system uses what</h3>
    <ul>
      <li>1G: FDMA.</li>
      <li>2G GSM: FDMA + TDMA. IS-95: CDMA.</li>
      <li>3G: CDMA (WCDMA, CDMA2000).</li>
      <li>4G LTE and 5G NR: OFDMA (SC-FDMA on the LTE uplink), with MIMO beams (SDMA).</li>
    </ul>
    <p>The lecture’s overview slide lists the five schemes; the detailed arithmetic it develops is for GSM’s FDMA + TDMA, which the next two lessons cover.</p>
  </>
)

export const gsmNotes = () => (
  <>
    <h3>Why study GSM?</h3>
    <p>GSM (Global System for Mobile communications) is the 2G digital cellular standard that made mobile phones universal. The lecture uses GSM 900 as its worked example because it combines FDMA, TDMA, a specific modulation and a frequency-reuse pattern in one concrete system.</p>
    <h3>Frequencies</h3>
    <p>GSM 900 is a <strong>duplex</strong> system: the phone and the base station transmit on different frequencies so both can talk at once. The <strong>uplink</strong> (mobile to base station) uses 890–915 MHz. The <strong>downlink</strong> (base station to mobile) uses 935–960 MHz. Each band is 25 MHz wide, and the two are 45 MHz apart. At these frequencies the wavelength is about 33 cm.</p>
    <h3>Carriers</h3>
    <p>The bands are cut into carriers 200 kHz wide. That gives 124 usable carriers in each direction, paired as 124 duplex channels. Using 124 of them occupies 124 × 200 kHz = 24.8 MHz of the 25 MHz.</p>
    <h3>Time slots</h3>
    <p>Each 200 kHz carrier is shared by 8 users using TDMA. One TDMA frame contains 8 slots; each slot lasts 577 µs, so a frame lasts 8 × 577 µs = 4.616 ms (quoted as 4.615 ms). In a call, the phone transmits only in its own slot once per frame. This is why it is called <em>time</em> division.</p>
    <h3>Modulation and rates</h3>
    <p>GSM uses GMSK (Gaussian minimum shift keying), a form of FSK in which a Gaussian filter smooths the phase transitions. It carries 1 bit per symbol at 270.833 ksym/s. After channel coding, a full-rate voice user receives 22.8 kbps raw per slot; the maximum data rate per slot is 14.4 kbps. A constant envelope lets handset power amplifiers run efficiently, and the narrow spectrum fits the 200 kHz spacing.</p>
    <h3>Reuse</h3>
    <p>The typical GSM reuse pattern in the lecture card is u = 4: the available carriers are split into four groups and each cell uses one group. Larger patterns such as 7 are also used where interference is a concern. The cellular lesson explains how the reuse distance follows from the cluster size.</p>
    <Q t="Learn it as a story">A mobile sends in a 577 µs burst on one of 124 channels between 890 and 915 MHz; the base station answers 45 MHz higher, between 935 and 960 MHz. Seven other users share the same carrier in the other slots.</Q>
  </>
)

export const gsmArithNotes = () => (
  <>
    <h3>Turning the card into numbers</h3>
    <p>Exam questions on GSM are short chains of arithmetic. Each step is just division or multiplication on the numbers from the card.</p>
    <p><strong>Uplink band width.</strong> 915 − 890 = 25 MHz.</p>
    <p><strong>Number of 200 kHz channels in 25 MHz.</strong> 25 MHz / 200 kHz = (25 × 10⁶) / (200 × 10³) = 125. GSM keeps one of these as a guard at the band edge, leaving <strong>124 usable channels</strong>.</p>
    <p><strong>Spectrum used by 124 channels.</strong> 124 × 200 kHz = 24.8 MHz out of the 25 MHz.</p>
    <p><strong>Frame length.</strong> A frame has 8 slots of 577 µs: 8 × 577 = 4616 µs = 4.616 ms.</p>
    <p><strong>Frames per second.</strong> The number of frames in one second is the reciprocal of the frame duration: 1 / 0.004616 s = 216.6, so about 217 frames per second. A full-rate user transmits once per frame, so 217 bursts per second.</p>
    <p><strong>Duty cycle.</strong> A user transmits in 1 slot out of 8, so the fraction of time the phone’s transmitter is on is 1/8 = 0.125 = 12.5 %. This is also good for the battery.</p>
    <h3>Why 124 and not 125?</h3>
    <p>This is a classic question. Dividing 25 MHz by 200 kHz gives exactly 125 channel slots, but GSM uses 124 traffic channels. One channel is kept as a guard to protect against interference from neighbouring bands. The textbook therefore quotes 124 duplex pairs, i.e. 124 channels in each direction.</p>
    <Q t="General recipe">Channels = bandwidth ÷ channel spacing (then subtract any guard channels). Frame length = slots × slot duration. Frames per second = 1 ÷ frame length. Duty cycle = slots used ÷ slots per frame.</Q>
    <h3>A second example</h3>
    <p>An operator has 10 MHz, uses 200 kHz channels and reserves two as guard. Total channels = 10 MHz / 200 kHz = 50. Traffic channels = 50 − 2 = 48.</p>
  </>
)

export const familyNotes = () => (
  <>
    <h3>From the idea to a product line</h3>
    <p>The access schemes become real systems with specific channel widths, modulations and data rates. Reading the table as a story: the world began with FDMA/TDMA (GSM), added packet data (GPRS), raised the bits per symbol (EDGE), and then moved to CDMA for 3G.</p>
    <h3>The GSM family (2G and 2.5G)</h3>
    <p><strong>GSM</strong> uses 200 kHz carriers with 8 TDMA slots and GMSK. A voice user gets 9.6 to 14.4 kbps of data. <strong>GPRS</strong> (General Packet Radio Service) adds packet-switched data on top of GSM by allocating unused time slots to data users, even bundling several slots to one user. The radio layer is unchanged, so rates are modest, around 40 to 50 kbps in practice. <strong>EDGE</strong> keeps the same 200 kHz carrier and the same symbol rate but replaces GMSK by <strong>8-PSK</strong>, which carries 3 bits per symbol. That gives up to 48 kbps per slot raw, and with several slots and coding about 384 kbps. It is the best demonstration of the formula R_b = R_s × k.</p>
    <h3>The CDMA family</h3>
    <p><strong>cdmaOne (IS-95)</strong>, introduced by Qualcomm in 1995, uses a 1.2288 MHz channel and a chip rate of 1.2288 Mcps with direct-sequence spreading (DSSS). Many users share each carrier, and the frequency-reuse factor is close to 1. Voice rates are 9.6 to 14.4 kbps. <strong>CDMA2000 1x</strong> evolved from IS-95 and is backward compatible; typical rates are 50 to 150 kbps in the IMT-2000 band near 2 GHz. <strong>WCDMA (UMTS)</strong> is the wideband 3G system: 5 MHz channel, 3.84 Mcps, 10 ms frames each with 15 slots, QPSK, a reuse factor of 1, and user rates of 384 kbps to 2 Mbps.</p>
    <h3>What “chip” means</h3>
    <p>In CDMA each data bit is multiplied by a code that runs much faster than the data. The elements of this code are called <em>chips</em>, and the chip rate (in Mcps) is the speed of the code. Because each bit is spread over many chips, the signal occupies a wide band and is robust against narrow-band interference. The ratio of chip rate to data rate is the spreading factor.</p>
    <Q>For the exam, keep a three-column memory: GSM/GPRS/EDGE = FDMA+TDMA on 200 kHz; IS-95/CDMA2000 = CDMA on 1.2288 MHz; WCDMA = CDMA on 5 MHz at 3.84 Mcps.</Q>
  </>
)

export const cellNotes = () => (
  <>
    <h3>The cellular idea</h3>
    <p>If a single powerful transmitter covered a whole city, only as many people could talk at once as there are channels in the spectrum. Cellular networks solve this by using <strong>many low-power transmitters</strong>, each covering a small area called a <strong>cell</strong>. Because the transmit power is small, a signal fades before it reaches distant cells, so those cells can reuse the same frequencies. The cell is the coverage of a base station: a tower with antennas and control equipment that provides radio coverage and takes part in handoff. Cells are drawn as hexagons because hexagons tile the plane without gaps and approximate circles.</p>
    <h3>Frequency reuse</h3>
    <p>Neighbouring cells must use different frequencies, or they would interfere at the shared boundary. Group the available channels into N sets and give each cell in a group of N neighbouring cells (a <strong>cluster</strong>) a different set. Then repeat the cluster across the map. Two cells that use the same set are <strong>co-channel cells</strong>, and they must be far enough apart that the interference between them is tolerable.</p>
    <h3>The reuse distance formula</h3>
    <p>For hexagonal cells of radius R and cluster size N, the distance between the centres of nearest co-channel cells is</p>
    <Eq m="D=R\sqrt{3N}\qquad\Longleftrightarrow\qquad \frac{D}{R}=\sqrt{3N}" />
    <p>The cluster size is restricted to values N = i² + ij + j², which gives 1, 3, 4, 7, 9, 12, 13…; the typical values are 3, 4, 7 and 12. Computing the ratio: N = 3 gives √9 = 3.00; N = 4 gives √12 = 3.46; N = 7 gives √21 = 4.58; N = 12 gives √36 = 6.00. For a 2 km cell with N = 7, D = 4.58 × 2 = 9.16 km.</p>
    <h3>The trade-off in N</h3>
    <p>Larger N puts co-channel cells farther apart, so there is <strong>less co-channel interference</strong>, but each cell gets only 1/N of the channels, so there is <strong>less capacity</strong> per cell. Smaller N gives more capacity but more interference. Operators choose N to balance quality and capacity; GSM typically uses small clusters such as 4, and 7 where interference is a problem.</p>
    <h3>Handoff</h3>
    <p>As a user moves toward the boundary of a cell, the signal from the current base station weakens and that from the next one strengthens. The network decides to <strong>hand off</strong> the call: it assigns a channel in the new cell and switches the connection, ideally without the user noticing. If the call were dropped at each boundary, mobile telephony would be unusable.</p>
    <h3>Increasing capacity</h3>
    <p>When demand grows, the operator can: add more channels (new spectrum); reuse frequencies more often with smaller cells (<strong>cell splitting</strong>); <strong>borrow</strong> unused channels from neighbours; <strong>sectorise</strong> sites with directional antennas (typically 3 sectors per site); and add <strong>micro, pico and femto cells</strong> for dense hotspots and indoor coverage.</p>
  </>
)

export const gensNotes = () => (
  <>
    <h3>A ladder of generations</h3>
    <p>Mobile systems are grouped into generations, each marking a big step in the radio technology and the services it enables. The lecture gives a ladder from 1G to 5G, and the key is to remember for each rung: the decade, the headline technology, and the typical data rate.</p>
    <h3>1G (1980s): analog voice</h3>
    <p>First-generation systems were analog, carried voice only, and used FDMA with circuit switching. Examples: AMPS, NMT, TACS.</p>
    <h3>2G (1990s): digital</h3>
    <p>Digital voice, plus low-rate data of 9.6, 14.4 or 19.2 kbps. GSM (FDMA/TDMA) and IS-95 / cdmaOne (CDMA). Voice remained circuit switched.</p>
    <h3>2.5G (around 2000): packet data on GSM</h3>
    <p>GPRS added packet switching to GSM using spare time slots, and EDGE introduced 8-PSK, bringing data rates of up to about 384 kbps.</p>
    <h3>3G (2000s): wideband CDMA</h3>
    <p>WCDMA, CDMA2000 and UMTS offered wideband data of 100 kbps to 2 Mbps with packet switching, enabling mobile web and early video.</p>
    <h3>4G (2010s): all-IP broadband</h3>
    <p>LTE and LTE-Advanced use OFDMA on the downlink and SC-FDMA on the uplink, with MIMO antennas and carrier aggregation. Everything, including voice (VoLTE), runs over IP. Typical rates are about 100 Mbps, up to 1 Gbps with LTE-Advanced.</p>
    <h3>5G (2020s): three service classes</h3>
    <p>5G adds massive MIMO, beamforming, new sub-6 GHz and millimetre-wave spectrum, and network slicing. It is defined around three service classes:</p>
    <ul>
      <li><strong>eMBB</strong>: enhanced mobile broadband, very high data rates (peak class up to about 20 Gbps).</li>
      <li><strong>URLLC</strong>: ultra-reliable low-latency communications, for control of vehicles, factories and surgery.</li>
      <li><strong>mMTC</strong>: massive machine-type communications, huge numbers of low-power IoT devices.</li>
    </ul>
    <Q>The pattern you should see: every generation roughly changed the multiple-access method (FDMA → TDMA/CDMA → CDMA → OFDMA) and the networking (circuit → packet → all-IP), and each time the data rate rose by about an order of magnitude.</Q>
    <p>The lecture states that detail on cellular generations returns in Chapter 5; here the aim is the overview you will need to place later material.</p>
  </>
)
