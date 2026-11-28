import { Eq, Q } from './util'

export const regulationNotes = () => (
  <>
    <h3>Why spectrum must be regulated</h3>
    <p>Radio frequencies are a scarce, shared natural resource. If two transmitters use the same frequency in the same area at the same time, they interfere and neither works well. Radio waves do not stop at borders, many countries have already installed equipment in particular bands, and national economic interests differ. Without coordination, roaming phones, satellites and aircraft radios could not work. So frequencies are <strong>allocated</strong> to services (for example “mobile”, “broadcasting”, “radio navigation”) and <strong>assigned</strong> to individual operators or users.</p>
    <h3>The international level</h3>
    <p>The <strong>International Telecommunication Union (ITU)</strong>, a United Nations agency based in Geneva, coordinates telecommunications worldwide, wired and wireless. Its <strong>Radiocommunication Sector, ITU-R</strong> (formerly the CCIR), handles radio standardisation and frequency planning and maintains the international Radio Regulations.</p>
    <p>To reflect regional interests, the ITU-R divides the world into <strong>three regions</strong>:</p>
    <ul>
      <li><strong>Region 1</strong>: Europe, Africa, the Middle East and the former Soviet Union (Ethiopia is in Region 1).</li>
      <li><strong>Region 2</strong>: North and South America and Greenland.</li>
      <li><strong>Region 3</strong>: the Far East, South Asia, Australia and New Zealand.</li>
    </ul>
    <p>The ITU-R periodically holds the <strong>World Radiocommunication Conference (WRC)</strong>, historically the World Administrative Radio Conference, to revise allocations for all three regions. Harmonisation is difficult because existing systems are expensive to move, but it is essential for satellites, which serve many countries at once, and for global roaming.</p>
    <h3>The national and regional level</h3>
    <p>Within each region, national agencies regulate their own spectrum: the <strong>Federal Communications Commission (FCC)</strong> in the USA, <strong>Ofcom</strong> in the UK, and in Ethiopia the <strong>Ethiopian Communications Authority (ECA)</strong>, which licenses operators such as Ethio telecom and Safaricom Ethiopia. Several European countries plan together through <strong>CEPT</strong> (European Conference of Postal and Telecommunications Administrations), while <strong>ETSI</strong> (European Telecommunications Standards Institute) writes the technical standards, such as GSM and HiperLAN.</p>
    <h3>Licensed and licence-free spectrum</h3>
    <p><strong>Licensed spectrum</strong> gives an operator exclusive use of a band in an area, usually for a fee and for a fixed number of years. Because nobody else may transmit there, interference is controlled and quality can be planned. Cellular networks, broadcasting and fixed microwave links use licensed spectrum. Regulators assign licences in several ways: <strong>first come, first served</strong>; <strong>beauty contests</strong> (comparative hearings, where applicants are judged on coverage plans and finances); <strong>lotteries</strong>; and <strong>auctions</strong>, as in the European 3G auctions of 2000 that raised tens of billions of euros.</p>
    <p><strong>Licence-free (licence-exempt) spectrum</strong> may be used by anyone, provided the equipment respects technical rules such as maximum transmit power (for example 100 mW EIRP at 2.4 GHz in Europe, 1 W in the USA). The best-known are the <strong>ISM bands</strong> (industrial, scientific and medical): 902–928 MHz in Region 2, <strong>2.400–2.4835 GHz worldwide</strong> and 5.725–5.875 GHz, together with the 5 GHz U-NII bands and, more recently, 6 GHz for Wi-Fi. Wi-Fi, Bluetooth, ZigBee, cordless gadgets and microwave ovens all share them. Licence-free use is cheap and fast, but there is no protection from interference.</p>
    <Q>The WLAN design goals in Chapter 4 include “licence-free operation” and “global operation”. That is why the 2.4 GHz ISM band, the only band available almost everywhere, became the home of Wi-Fi and Bluetooth.</Q>
  </>
)

export const rangesNotes = () => (
  <>
    <h3>Three ranges around a transmitter</h3>
    <p>In an idealised picture (no obstacles, a single omnidirectional sender), Schiller distinguishes three circles. Within the <strong>transmission range</strong> a receiver gets the signal with an error rate low enough to communicate, and can also act as a sender. Within the larger <strong>detection range</strong> the transmitted power is large enough to be distinguished from background noise, but the error rate is too high for communication. Within the still larger <strong>interference range</strong> the signal can no longer be detected, but it adds to the background noise and may disturb other transmissions. In real life the three are oddly shaped polygons that change with time and frequency. These ranges explain the hidden and exposed terminal problems of the MAC lessons.</p>
    <h3>Path loss beyond free space</h3>
    <p>In free space the received power falls as 1/d² (the inverse-square law from the propagation module). With the ground, buildings, vegetation and the atmosphere, power falls faster. A common model writes</p>
    <Eq m="P_r \propto \frac{1}{d^{\,n}}" />
    <p>with a <strong>path-loss exponent</strong> n ≈ 2 in free space, about 2.7–3.5 in urban cellular areas and up to 4–6 in obstructed indoor environments. In decibels, a distance ratio d₂/d₁ costs 10·n·log₁₀(d₂/d₁) dB, so each doubling costs 3n dB: 6 dB in free space but 12 dB with n = 4.</p>
    <h3>Multipath and delay spread</h3>
    <p>A signal reaches the receiver directly and via reflections, diffraction and scattering. The paths have different lengths, so copies arrive at different times; the difference between the first and last significant copy is the <strong>delay spread</strong>. Schiller gives typical values of about <strong>3 µs in cities</strong>, with up to 12 µs observed; GSM can tolerate up to 16 µs, which corresponds to almost 5 km of path difference. A short pulse is smeared into several weaker pulses.</p>
    <h3>Inter-symbol interference</h3>
    <p>If the delay spread is comparable to the symbol duration, the late copies of one symbol overlap the next: <strong>inter-symbol interference (ISI)</strong>. Because higher data rates mean shorter symbols, ISI limits the speed of single-carrier systems. A rule of thumb is that ISI is small when the symbol time is about ten times the delay spread. Countermeasures: <strong>equalisers</strong> that learn the channel from a known training sequence (GSM sends one in every burst), <strong>guard times</strong>, <strong>RAKE receivers</strong> in spread-spectrum systems, and <strong>OFDM</strong>, which uses many slow subcarriers with a cyclic prefix.</p>
    <h3>Short-term and long-term fading</h3>
    <p>Multipath copies arrive with different phases. As the receiver moves by fractions of a wavelength, they add constructively or cancel, causing rapid, deep dips: <strong>short-term (fast) fading</strong>. At 900 MHz a half wavelength is about 17 cm, so walking a few steps passes through many fades. Superimposed on this is <strong>long-term (slow) fading</strong>: the average received power changes with distance and with large obstacles (shadowing). Senders compensate long-term fading with <strong>power control</strong>; short-term fading is handled with <strong>diversity</strong> (several antennas or frequencies), interleaving, FEC and spread spectrum. When the user moves fast, the channel changes faster than the equaliser can track and the error rate rises sharply.</p>
    <h3>Doppler shift</h3>
    <p>Relative motion shifts the received frequency:</p>
    <Eq m="f_D = \frac{v}{\lambda}\cos\theta" />
    <p>where v is the speed and θ the angle between the motion and the direction to the transmitter. A car at 120 km/h (33.3 m/s) heading straight to a 900 MHz base station sees f<sub>D</sub> ≈ 100 Hz; at 1.8 GHz it doubles. Approaching raises the frequency; moving away lowers it. Doppler spread also tells us how fast the fading changes.</p>
  </>
)

export const multiplexingNotes = () => (
  <>
    <h3>What multiplexing is</h3>
    <p>Multiplexing describes how several users or channels share a medium with minimum interference. Schiller uses four dimensions: <strong>space (s)</strong>, <strong>time (t)</strong>, <strong>frequency (f)</strong> and <strong>code (c)</strong>, and draws channels k₁, k₂, … as blocks in this space. Whatever the dimension, there must be a <strong>guard space</strong> between channels to avoid interference.</p>
    <h3>Space division multiplexing (SDM)</h3>
    <p>Each channel uses its own space. The classic example is radio stations: two stations may use the same frequency if they are far enough apart. Cellular networks reuse frequencies in cells that are far apart for the same reason. The guard space is the <strong>distance</strong>. SDM alone fails as soon as two senders must share the same space, so it is always combined with another scheme.</p>
    <h3>Frequency division multiplexing (FDM)</h3>
    <p>The frequency dimension is split into non-overlapping bands, and each channel gets its own band permanently. Radio and TV broadcasting work this way. Guard bands prevent adjacent-channel interference. Advantages: no dynamic coordination is needed and it works for analog signals. Disadvantages: bandwidth is wasted if traffic is unevenly distributed (an idle channel still owns its band), it is inflexible, and the guard bands cost spectrum. For mobile users, a permanent frequency per user would be far too wasteful.</p>
    <h3>Time division multiplexing (TDM)</h3>
    <p>Each channel gets the <strong>whole bandwidth</strong> for a certain amount of time. Only one carrier is on the medium at a time, so throughput can be high and can be varied by giving a user more or fewer slots. The cost is <strong>precise synchronisation</strong>: if two senders’ clocks drift, their slots overlap. Guard times absorb small errors. TDM is used in GSM and DECT.</p>
    <h3>Combined FDM and TDM</h3>
    <p>A channel gets a certain frequency band for a certain time, and the assignment changes from slot to slot. GSM with frequency hopping works like this. Advantages: better protection against tapping and against frequency-selective interference, and higher data rates than CDM could give at the time. Disadvantage: precise coordination is required.</p>
    <h3>Code division multiplexing (CDM)</h3>
    <p>All channels use the same frequency at the same time; each is separated by its own <strong>code</strong>. The guard space is the distance between codes, in practice their <strong>orthogonality</strong>. Advantages: bandwidth efficient, no coordination or synchronisation between senders needed, good protection against interference and tapping. Disadvantages: lower user data rates with the technology of the time, more complex receivers, and the need for precise power control. CDM is the basis of CDMA in IS-95 and UMTS.</p>
    <h3>Multiplexing versus multiple access</h3>
    <p>The same four dimensions appear in multiple access: SDMA, FDMA, TDMA, CDMA. The difference is who controls the resource. In <strong>multiplexing</strong> one entity (a broadcaster, a base station on its downlink) combines several channels. In <strong>multiple access</strong> many independent stations compete or cooperate for the medium, which needs a MAC protocol.</p>
  </>
)

export const spreadNotes = () => (
  <>
    <h3>Why spread?</h3>
    <p>Spreading a signal over more bandwidth than it needs sounds wasteful, but it has a key advantage: <strong>resistance to narrowband interference</strong>. The sender converts its narrowband signal into a broadband one with the <em>same energy</em>, so the power density drops, possibly below the noise level. Narrowband and broadband interference add during transmission. The receiver, which knows how the signal was spread, <strong>despreads</strong> it: the user signal becomes narrow and strong again, while the narrowband interference is now spread out. A band-pass filter removes most of the interference energy and the data can be recovered.</p>
    <p>Spread spectrum also lets many signals share the same band without frequency planning: each is spread with a different code, which is CDM. Features attractive to the military (and later to civil systems): coexistence without coordination, robustness, a degree of security, and a signal that looks like background noise.</p>
    <h3>Direct sequence spread spectrum (DSSS)</h3>
    <p>DSSS combines each user bit with a fast <strong>chipping sequence</strong> by XOR. In Schiller’s example the sequence is 0110101: a user bit 0 is sent as 0110101 and a user bit 1 as its complement 1001010. Each bit has duration t<sub>b</sub>; each chip has duration t<sub>c</sub>. The <strong>spreading factor</strong> is</p>
    <Eq m="s = \frac{t_b}{t_c}" />
    <p>and the bandwidth grows by the same factor. Civil systems use spreading factors of 10–100, military systems up to 10,000. A properly generated chipping sequence looks like random noise, so it is called a pseudo-noise (PN) sequence. IEEE 802.11 uses the <strong>11-chip Barker code</strong> 10110111000: 1 Msymbol/s becomes 11 Mchip/s. The processing gain is about 10 log₁₀ s dB (10.4 dB for s = 11).</p>
    <p>The receiver demodulates, XORs (correlates) the received chips with the same sequence and sums over each bit period; a majority decides the bit, so a few chip errors do no harm. The receiver must stay <strong>synchronised</strong> with the sender’s chip timing. Against multipath a <strong>RAKE receiver</strong> uses several correlators, each synchronised to one strong path, and combines their outputs. DSSS is used in 802.11b, UMTS, IS-95, GPS and IEEE 802.15.4.</p>
    <h3>Frequency hopping spread spectrum (FHSS)</h3>
    <p>FHSS splits the total bandwidth into many narrow channels with guard spaces. Sender and receiver stay on one channel for a <strong>dwell time</strong>, then hop to the next according to a pseudo-random <strong>hopping sequence</strong>. FHSS therefore implements both FDM and TDM. In <strong>slow hopping</strong> the sender uses one frequency for several bit periods (for example 3 bits per hop); it is cheaper with relaxed tolerances but less immune to narrowband interference. In <strong>fast hopping</strong> the sender changes frequency several times per bit; interference affects only part of each bit, but the frequency synthesiser must be very fast. Bluetooth hops 1,600 times per second over 79 channels; GSM offers slow hopping as an option; the original 802.11 had an FHSS physical layer.</p>
    <h3>DSSS or FHSS?</h3>
    <p>DSSS is more robust against narrowband interference and multipath, but its receivers are complex and need precise synchronisation. FHSS is simpler and uses only a small portion of the spectrum at any time, so interference affects it only briefly, but it is not as robust as DSSS and its signals are simpler to detect. Both allow many users to share a band: DSSS by different codes (DS-CDMA), FHSS by different hopping sequences (FH-CDMA, as Bluetooth piconets do).</p>
  </>
)

export const advModNotes = () => (
  <>
    <h3>Beyond the basic keying schemes</h3>
    <p>The basic schemes (ASK, FSK, BPSK, QPSK, QAM) have practical drawbacks: sharp transitions spread energy into neighbouring channels; coherent PSK needs an exact phase reference at the receiver; and at high rates short symbols suffer from ISI. Real systems use refinements.</p>
    <h3>Differential PSK</h3>
    <p>In differential PSK the information is carried by the <strong>change of phase</strong> between consecutive symbols. In DBPSK a 0 means “no change” and a 1 means “shift by 180°”; DQPSK uses four possible changes (0°, 90°, 180°, 270°) for two bits. The receiver only compares each symbol with the previous one, so it needs no absolute phase reference. The original 802.11 DSSS physical layer uses DBPSK at 1 Mbit/s and DQPSK at 2 Mbit/s.</p>
    <h3>MSK and GMSK</h3>
    <p><strong>Minimum shift keying (MSK)</strong> is a form of FSK in which the two frequencies are separated by exactly half the bit rate (the minimum for orthogonal signalling) and the phase is continuous: there are no jumps at bit boundaries. <strong>Gaussian MSK (GMSK)</strong> passes the data through a Gaussian low-pass filter before MSK modulation, which rounds the transitions further and makes the spectrum very compact. GMSK has a <strong>constant envelope</strong>, so it can use efficient, cheap non-linear power amplifiers, important for battery life. GSM uses GMSK with a gross rate of 270.833 kbit/s in a 200 kHz channel. Bluetooth and DECT use the closely related Gaussian FSK (GFSK).</p>
    <h3>OFDM: multi-carrier modulation</h3>
    <p><strong>Orthogonal frequency division multiplexing</strong> splits a high-rate data stream into many low-rate streams and sends each on its own <strong>subcarrier</strong>. Each subcarrier symbol is therefore long, so the delay spread is small in comparison and ISI is greatly reduced. The subcarriers are spaced at exactly Δf = 1/T<sub>u</sub>, where T<sub>u</sub> is the useful symbol time; at this spacing each subcarrier’s spectrum has its peak where all others are zero, so they overlap without interfering: they are <strong>orthogonal</strong>. A <strong>guard interval</strong> (cyclic prefix), a copy of the end of the symbol placed in front, absorbs echoes from the previous symbol.</p>
    <p>IEEE 802.11a/g uses 52 subcarriers in a 20 MHz channel (48 data, 4 pilots), spaced 312.5 kHz apart, with a useful time of 3.2 µs plus a 0.8 µs guard interval, i.e. 4 µs per OFDM symbol. Each subcarrier is modulated with BPSK, QPSK, 16-QAM or 64-QAM, and convolutional coding of rate 1/2, 2/3 or 3/4 is applied. The data rate is</p>
    <Eq m="R = \frac{48 \cdot k \cdot r}{4\,\mu s}" />
    <p>giving 6 Mbit/s for BPSK ½ up to 54 Mbit/s for 64-QAM ¾. The access point picks the scheme according to the signal quality (adaptive modulation and coding). HiperLAN2 uses the same physical layer. LTE uses 15 kHz subcarriers (T<sub>u</sub> ≈ 66.7 µs); DAB and DVB-T broadcasting and 5G also use OFDM.</p>
    <h3>OFDMA</h3>
    <p>When different groups of subcarriers (and time slots) are assigned to different users, OFDM becomes a multiple-access scheme, <strong>OFDMA</strong>. It is used in the LTE downlink, in 5G and in Wi-Fi 6 (802.11ax).</p>
  </>
)

export const macWhyNotes = () => (
  <>
    <h3>Why not just use Ethernet’s CSMA/CD?</h3>
    <p>In wired Ethernet a station senses the medium, sends when it is free, and keeps listening while sending. If it detects a collision it stops, sends a jam signal and retries later (CSMA/CD). Two assumptions make this work: all stations hear each other on the shared cable, and a sender can detect a collision while sending.</p>
    <p>Both fail in wireless networks. Signal strength decreases at least with the square of the distance, so a sender’s own signal is far stronger at its antenna than any other station’s; many radios cannot even receive while transmitting. More importantly, what matters is whether the frame is received correctly <strong>at the receiver</strong>. A collision may happen at the receiver while the sender, which is out of range of the other transmitter, notices nothing. Carrier sense at the sender therefore says little about the situation at the receiver.</p>
    <h3>Hidden terminals</h3>
    <p>Consider three stations A, B and C in a line. A and B can hear each other, B and C can hear each other, but A and C are out of each other’s range. A sends to B. C senses the medium, hears nothing, and also starts sending to B. Both frames collide at B, but neither A nor C can detect the collision. A is <strong>hidden</strong> for C, and C for A. Hidden terminals cause collisions that carrier sense cannot prevent.</p>
    <h3>Exposed terminals</h3>
    <p>Now B sends to A, and C wants to send to another station D outside B’s range. C senses the medium, hears B, and concludes that it must wait. But C’s transmission would only collide with B’s signal at C’s own location, not at A, so waiting is unnecessary. C is <strong>exposed</strong> to B. Exposed terminals waste capacity.</p>
    <h3>Near and far terminals</h3>
    <p>Let A and B both transmit to C with the same power, B much closer to C than A. Because received power falls with distance, B’s signal drowns A’s at C, and C cannot receive A at all. C may not even notice that A is sending. In CDMA, where all stations transmit at the same time on the same frequency, this <strong>near/far effect</strong> is a severe problem: the base station must receive all signals at roughly the same power, so every sender’s power must be precisely controlled (UMTS adjusts it 1,500 times per second).</p>
    <Q>These three problems are the reason wireless networks need specialised MAC schemes: SDMA, FDMA, TDMA (with fixed TDM, Aloha, CSMA, reservation schemes, MACA, polling and ISMA) and CDMA.</Q>
  </>
)

export const alohaNotes = () => (
  <>
    <h3>Fixed TDM</h3>
    <p>The simplest TDMA scheme assigns each station a fixed slot in a repeating frame. A station may use only its own slot. This guarantees bandwidth and a fixed delay, which suits constant-rate traffic such as voice; GSM and DECT use fixed patterns. For bursty data traffic it is inefficient: slots of idle stations stay empty while busy stations queue.</p>
    <h3>Classical (pure) Aloha</h3>
    <p>Developed at the University of Hawaii in the 1970s for a radio network between the islands, Aloha uses no coordination at all: each station sends whenever it has data. If two frames overlap in time, both are destroyed and the senders retransmit after a random delay. With frames of length T, a frame is destroyed if another frame starts within T before it or T after it, so the <strong>vulnerable period is 2T</strong>. Assuming Poisson arrivals with offered load G (frame attempts per frame time), the throughput is</p>
    <Eq m="S = G\,e^{-2G}" />
    <p>with a maximum of 1/(2e) ≈ <strong>18.4 %</strong> at G = 0.5. Under higher load, collisions dominate and the throughput collapses.</p>
    <h3>Slotted Aloha</h3>
    <p>Slotted Aloha divides time into slots of length T, and frames may only start at the beginning of a slot. Now two frames collide only if they choose the same slot, so the vulnerable period shrinks to T and</p>
    <Eq m="S = G\,e^{-G}" />
    <p>with a maximum of 1/e ≈ <strong>36.8 %</strong> at G = 1: twice pure Aloha. The cost is that all stations must be synchronised to the slot boundaries. Slotted Aloha is used for random access channels, for example to request a channel in GSM and in HiperLAN2’s random access phase.</p>
    <h3>Carrier sense multiple access</h3>
    <p>CSMA improves on Aloha by sensing the carrier before sending. Collisions can now only occur when two stations start within the propagation delay of each other, or when stations are hidden from each other. Variants differ in what happens when the medium is busy: in <strong>non-persistent CSMA</strong> the station waits a random time and senses again; in <strong>1-persistent CSMA</strong> it keeps sensing and sends as soon as the medium becomes idle (collisions are likely if several stations were waiting); in <strong>p-persistent CSMA</strong> it sends with probability p when the medium becomes idle and defers otherwise. IEEE 802.11 uses CSMA with collision avoidance, adding a random backoff (Chapter 4). Hidden terminals remain a problem for any carrier-sense scheme.</p>
  </>
)

export const reservationNotes = () => (
  <>
    <h3>Demand assigned multiple access (DAMA)</h3>
    <p>Aloha performs poorly under load. Reservation schemes improve on it by separating a short <strong>reservation period</strong> from a longer <strong>transmission period</strong>. In the reservation period stations compete, typically with slotted Aloha, to reserve slots in the following transmission period; the transmission period is then free of collisions. Explicit reservation, as this is called, is also known as reservation Aloha. The scheme causes higher delay but can reach about 80 % efficiency, and it is typical for satellite systems.</p>
    <h3>Packet reservation multiple access (PRMA)</h3>
    <p>PRMA is an <strong>implicit</strong> reservation scheme. A frame of N slots repeats in time. The base station broadcasts which slots are free. Stations compete for free slots with slotted Aloha; a station that succeeds in a slot automatically keeps it in the following frames for as long as it has data. Schiller’s example frame “ACDABA-F” shows stations A, C, D, B and F holding slots and slot 7 free. Once a reservation is won, the station has a guaranteed rate; only idle slots are subject to collisions.</p>
    <h3>Reservation TDMA</h3>
    <p>Reservation TDMA uses an even more fixed pattern. Each frame starts with <strong>N mini-slots</strong> followed by <strong>N·k data slots</strong>. Every station owns one mini-slot and uses it to reserve up to k data slots, which guarantees it a certain bandwidth and a fixed delay. Data slots not reserved by their owners can be used by other stations, either round robin or with Aloha. This suits a mix of isochronous (constant-rate) and bursty traffic.</p>
    <h3>Multiple access with collision avoidance (MACA)</h3>
    <p>MACA addresses the hidden and exposed terminals with two short signalling packets. A station A that wants to send to B first sends a <strong>request to send (RTS)</strong> containing the sender, the receiver and the length of the data. If B is idle it answers with <strong>clear to send (CTS)</strong>, repeating the sender, receiver and length. Every station that hears the CTS knows that B will be receiving for that long and keeps quiet.</p>
    <ul>
      <li><strong>Hidden terminal:</strong> C cannot hear A’s RTS but does hear B’s CTS, so it defers and does not collide with A’s data at B.</li>
      <li><strong>Exposed terminal:</strong> if B wants to send to A, C hears B’s RTS but not A’s CTS. C concludes that its own transmission cannot disturb A, so it may send.</li>
    </ul>
    <p>Collisions can now only occur during the short RTS. The price is overhead, and MACA assumes symmetric conditions (if A can hear B, B can hear A). IEEE 802.11 adopted the RTS/CTS idea.</p>
    <h3>Polling</h3>
    <p>Where one station can be heard by all others, a strictly centralised scheme known from mainframes can be used: a <strong>master</strong> polls the <strong>slaves</strong>. It may poll round robin (efficient only if all stations have similar traffic), randomly, or according to reservations collected beforehand (for example with Aloha). Polling avoids collisions and gives guaranteed access, at the cost of overhead and dependence on the master. Bluetooth and the 802.11 point coordination function use polling.</p>
    <h3>Inhibit sense multiple access (ISMA)</h3>
    <p>In ISMA, also called digital sense multiple access (DSMA), the base station signals a busy uplink with a <strong>busy tone</strong> on the downlink. When the busy tone stops, stations may access the uplink; this access is not coordinated further, so collisions can occur, and the base station then signals them. ISMA is used by Cellular Digital Packet Data (CDPD) in the AMPS system.</p>
  </>
)

export const cdmaNotes = () => (
  <>
    <h3>The principle</h3>
    <p>Code division multiple access lets all senders transmit at the same time on the same frequency. Each sender has a unique <strong>code</strong> (a chipping sequence). A receiver can recover one sender’s data from the sum of all signals by correlating with that sender’s code; to everybody else, that signal looks like noise. A common analogy is a party where many pairs talk at once in different languages: you understand only the language you know.</p>
    <h3>Codes and orthogonality</h3>
    <p>Write bits in bipolar form: 0 → −1, 1 → +1. Two codes are <strong>orthogonal</strong> if their inner product (multiply element by element and add) is zero. A code multiplied by itself gives its length n. Good codes also have low correlation with shifted versions of themselves and of each other (auto- and cross-correlation), because in reality senders are not perfectly synchronised.</p>
    <h3>Schiller’s worked example</h3>
    <p>Sender A has key A<sub>k</sub> = 010011, i.e. (−1, +1, −1, −1, +1, +1); sender B has key B<sub>k</sub> = 110101, i.e. (+1, +1, −1, +1, −1, +1). Their inner product is 0, so they are orthogonal.</p>
    <ol>
      <li><strong>Spreading.</strong> A sends bit 1 (+1): A<sub>s</sub> = +1·A<sub>k</sub> = (−1, +1, −1, −1, +1, +1). B sends bit 0 (−1): B<sub>s</sub> = −1·B<sub>k</sub> = (−1, −1, +1, −1, +1, −1).</li>
      <li><strong>Superposition.</strong> The signals add in the air: C = A<sub>s</sub> + B<sub>s</sub> = (−2, 0, 0, −2, +2, 0).</li>
      <li><strong>Despreading.</strong> The receiver for A computes C·A<sub>k</sub> = 2 + 0 + 0 + 2 + 2 + 0 = +6, which is positive, so A sent 1. The receiver for B computes C·B<sub>k</sub> = −2 + 0 + 0 − 2 − 2 + 0 = −6, negative, so B sent 0.</li>
    </ol>
    <p>Because A<sub>k</sub>·B<sub>k</sub> = 0, B’s contribution to A’s correlation is exactly zero and vice versa.</p>
    <h3>Near/far and power control</h3>
    <p>The example assumes both signals arrive with equal strength and perfect synchronisation. In practice codes are not perfectly orthogonal at arbitrary time shifts, and noise and multipath add. If B is near the receiver and arrives much stronger than A, the residual correlation of B’s strong signal with A’s code can exceed A’s own contribution, and A is decoded wrongly. This is the near/far problem from the MAC lesson. CDMA systems therefore use precise <strong>power control</strong> so that all signals arrive at about the same level: IS-95 and UMTS adjust handset power up to 1,500 times per second.</p>
    <h3>Pros and cons</h3>
    <p>CDMA is flexible: no frequency planning in the traditional sense, any number of users up to a soft capacity limit, and <strong>soft handover</strong> (receiving from two base stations at once). Its costs are complex receivers, the need for synchronisation and precise power control, and capacity that degrades gracefully as more users add noise. CDMA is the basis of IS-95 (cdmaOne), cdma2000 and UMTS (W-CDMA).</p>
  </>
)

export const netClassNotes = () => (
  <>
    <h3>Classification by coverage</h3>
    <p>The most common way to classify wireless networks is by the area they cover. The classes mirror wired networks (PAN, LAN, MAN, WAN) with a W for wireless.</p>
    <ul>
      <li><strong>WBAN (wireless body area network)</strong>: devices on or around the human body, about 2 m; medical and fitness sensors. Standard IEEE 802.15.6; in practice often Bluetooth Low Energy.</li>
      <li><strong>WPAN (wireless personal area network)</strong>: the personal operating space of about 10 m around a person. IEEE 802.15: Bluetooth (802.15.1), high-rate UWB (802.15.3), ZigBee over 802.15.4. Headsets, keyboards, smartwatches, home sensors.</li>
      <li><strong>WLAN (wireless local area network)</strong>: a building or campus, about 100 m. IEEE 802.11 (Wi-Fi) and ETSI HiperLAN. Chapter 4 covers these in detail.</li>
      <li><strong>WMAN (wireless metropolitan area network)</strong>: a city, up to tens of kilometres. IEEE 802.16 (WiMAX) and ETSI HiperMAN; rooftop broadband and backhaul links.</li>
      <li><strong>WWAN (wireless wide area network)</strong>: a region or country; the cellular networks GSM, UMTS, LTE and 5G, standardised by 3GPP.</li>
      <li><strong>Satellite networks</strong>: continental or global coverage from geostationary (GEO), medium (MEO) or low earth orbit (LEO) satellites; ships, aircraft, remote areas.</li>
    </ul>
    <Q>Watch the IEEE numbers: 802.11 is WLAN, 802.15 is WPAN, 802.16 is WMAN. Cellular WWANs come from 3GPP, not IEEE.</Q>
  </>
)

export const netArchNotes = () => (
  <>
    <h3>By infrastructure</h3>
    <p><strong>Infrastructure-based</strong> networks rely on access points or base stations. Wireless nodes communicate only with the access point, not directly with each other. The access point controls medium access and acts as a bridge to other wireless or wired networks; several access points connected through a fixed network can form one larger logical network. Design is simpler because most functionality lies in the access point and the clients can stay simple; if only the access point controls access, collisions can be avoided and QoS can be offered by polling. The disadvantages: the infrastructure must be planned, installed and paid for, and the network depends on it.</p>
    <p><strong>Ad hoc</strong> (infrastructure-less) networks need no access point. Nodes communicate directly when they are in range, and in multi-hop ad hoc networks they forward packets for each other. They need no planning, can be set up quickly (meetings, disaster areas, battlefields) and are robust because there is no single point of failure. In exchange each node is more complex: it must handle medium access, routing, and often power management and security itself. Real networks often mix the two: infrastructure for authentication and QoS, plus direct links between clients.</p>
    <h3>Families of ad hoc networks</h3>
    <ul>
      <li><strong>MANET (mobile ad hoc network)</strong>: self-configuring, multi-hop, mobile nodes; routing must adapt as the topology changes (Chapter 6 introduces MANET routing).</li>
      <li><strong>Wireless mesh network</strong>: mostly stationary mesh routers form a multi-hop wireless backbone that serves ordinary clients; used for community and campus coverage.</li>
      <li><strong>Wireless sensor network (WSN)</strong>: many small, battery-powered sensor nodes that report to a sink, often over multiple hops (Chapter 4.6).</li>
      <li><strong>VANET (vehicular ad hoc network)</strong>: vehicles exchange warnings and traffic information with each other and with roadside units.</li>
    </ul>
    <h3>By mobility</h3>
    <p><strong>Fixed wireless</strong> networks link endpoints that never move (a microwave link between buildings). <strong>Nomadic</strong> use means devices are used at different places but not while moving (a laptop on hotel Wi-Fi). <strong>Mobile</strong> networks support use while moving, with handover between cells or access points.</p>
    <h3>By topology</h3>
    <p><strong>Point-to-point</strong>: one link between two nodes. <strong>Point-to-multipoint</strong> (star): one access point or base station serving many clients. <strong>Mesh / multi-hop</strong>: nodes relay for each other, so a message may cross several wireless hops.</p>
    <h3>Other axes</h3>
    <p>Networks are also classified by <strong>spectrum</strong> (licensed vs licence-free), by <strong>switching</strong> (circuit-switched like classic GSM voice vs packet-switched like Wi-Fi and LTE) and by <strong>use</strong> (public operator networks, private enterprise or campus networks, home networks, industrial IoT networks).</p>
  </>
)
