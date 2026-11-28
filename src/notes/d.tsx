import { Eq, Q } from './util'

export const carrierNotes = () => (
  <>
    <h3>Message and carrier</h3>
    <p>Two signals meet in every modulator. The <strong>message</strong> (or baseband signal) m(t) is the information: speech at 0.1 to 8 kHz, music up to about 16 kHz. It is slow and, as the previous module showed, impossible to radiate directly. The <strong>carrier</strong> is a pure, fast sinusoid generated locally:</p>
    <Eq m="s_c(t)=S_0\sin(2\pi f_ct+\phi_0)" />
    <p>It has exactly three adjustable properties: the peak amplitude S₀, the frequency f_c and the phase φ₀. <strong>Modulation means changing one of these three in proportion to the message.</strong> That gives the three analog families.</p>
    <ul>
      <li><strong>Amplitude modulation (AM)</strong> varies S₀. Frequency and phase remain constant.</li>
      <li><strong>Frequency modulation (FM)</strong> varies the instantaneous frequency. Amplitude remains constant.</li>
      <li><strong>Phase modulation (PM)</strong> varies the instantaneous phase. Amplitude remains constant.</li>
    </ul>
    <h3>Why a carrier at all?</h3>
    <p>There are three reasons. The carrier’s high frequency means a short wavelength and therefore a <strong>small, efficient antenna</strong>. The modulated signal occupies a defined range of frequencies, so it can be placed in an <strong>assigned band</strong> that does not collide with other services. And giving different users different carriers is the basis of sharing the air between many users. Without modulation, mobile wireless would be impractical.</p>
    <Q>Think of the carrier as a long, regular drum beat, and of modulation as playing with it: louder and softer (AM), faster and slower (FM), or slightly early and late (PM). A listener who knows the original beat can work out what you did, and that is the message.</Q>
    <h3>Digital versions</h3>
    <p>The same three knobs reappear when the message is bits. Keying the amplitude gives ASK, keying the frequency gives FSK, keying the phase gives PSK, and combining amplitude and phase gives QAM. The rest of this module goes through them one by one.</p>
  </>
)

export const amNotes = () => (
  <>
    <h3>The AM equation</h3>
    <p>In amplitude modulation, the amplitude of the carrier is made to follow the message:</p>
    <Eq m="s_{AM}(t)=[S_0+k_a\,m(t)]\sin(2\pi f_ct+\phi_0)" />
    <p>Here S₀ is the unmodulated carrier amplitude, m(t) is the normalised message (its peak is 1), and k_a is the amplitude sensitivity: how many volts of amplitude change each unit of message produces. Factoring out S₀ gives the form that is easiest to reason about:</p>
    <Eq m="s_{AM}(t)=S_0\,[1+\mu\,m(t)]\sin(2\pi f_ct),\qquad \mu=\frac{k_aA_m}{S_0}" />
    <h3>Envelope and modulation index</h3>
    <p>The outline traced by the peaks of the AM wave is called the <strong>envelope</strong>, A(t) = S₀[1 + μ m(t)]. It is an exact copy of the message riding on a DC level S₀. The number μ is the <strong>modulation index</strong> (or depth). It tells you how much of the carrier amplitude the message uses. From the envelope extremes:</p>
    <Eq m="\mu=\frac{A_{max}-A_{min}}{A_{max}+A_{min}}" />
    <p>With S₀ = 10 V and μ = 0.5, the envelope swings between A_max = 10(1.5) = 15 V and A_min = 10(0.5) = 5 V, and (15 − 5)/(15 + 5) = 0.5. If μ exceeds 1 the envelope would go below zero; the wave is over-modulated and an envelope detector reproduces a distorted message. So distortion-free AM needs 0 ≤ μ ≤ 1.</p>
    <p>Be careful about two traps: A_max and A_min are <em>envelope</em> amplitudes, not the carrier amplitude; and k_a (volts) and μ (dimensionless) are different quantities. In the lecture example k_a = 5 V, A_m = 1 and S₀ = 10 V, so μ = 5×1/10 = 0.5.</p>
    <h3>The spectrum</h3>
    <p>Multiply out the product sin·cos with the identity 2 sin A cos B = sin(A+B) + sin(A−B) and an AM wave with a single tone message of frequency f_m splits into three sine waves:</p>
    <Eq m="s_{AM}=S_0\sin(2\pi f_ct)+\frac{\mu S_0}{2}\sin(2\pi(f_c+f_m)t)+\frac{\mu S_0}{2}\sin(2\pi(f_c-f_m)t)" />
    <p>The first is the carrier; the other two are the <strong>upper and lower sidebands</strong> at f_c ± f_m. With the lecture numbers: a 10 V carrier at 100 kHz and two 2.5 V sidebands at 101 kHz and 99 kHz. The information lives in the sidebands; the carrier is only a reference that makes simple envelope detection possible. The occupied bandwidth is the distance between the sidebands:</p>
    <Eq m="B=2f_m" />
    <h3>Receiving AM</h3>
    <p>An envelope detector (essentially a diode and a small capacitor) follows the outline of the received wave and outputs m̂(t) ≈ m(t). AM is simple, cheap and widely used for broadcast radio, but because noise and fading add directly to the amplitude, it is the least noise-resistant of the analog schemes.</p>
  </>
)

export const fmNotes = () => (
  <>
    <h3>Frequency follows the message</h3>
    <p>In FM the carrier’s amplitude S₀ is fixed and its <strong>instantaneous frequency</strong> moves up and down in step with the message:</p>
    <Eq m="f_i(t)=f_c+k_f\,m(t)" />
    <p>The full waveform is s_FM(t) = S₀ sin[2π f_c t + 2π k_f ∫ m(τ)dτ + φ₀]; the integral appears because frequency is the rate of change of phase. When the message is positive the cycles are squeezed together; when it is negative they are stretched.</p>
    <h3>Deviation and modulation index</h3>
    <p>The largest amount by which the frequency departs from f_c is the <strong>frequency deviation</strong> Δf = k_f A_m. The <strong>modulation index</strong> compares it with the message frequency:</p>
    <Eq m="\beta=\frac{\Delta f}{f_m}" />
    <p>In the lecture example, f_c = 100 kHz, f_m = 1 kHz and Δf = 5 kHz. So β = 5, the frequency swings between f_min = 95 kHz and f_max = 105 kHz, and the signal is s(t) = 10 sin[2π·100 000 t + 5 sin(2π·1000 t)].</p>
    <h3>Bandwidth: Carson’s rule</h3>
    <p>The spectrum of an FM signal is a carrier at f_c with sidebands at f_c ± n·f_m for n = 1, 2, 3…, with amplitudes given by Bessel functions of β. In principle the sidebands go on forever, but almost all the power lies within</p>
    <Eq m="B\approx2(\Delta f+f_m)" />
    <p>For the example that is 2(5 + 1) = 12 kHz, six times more than AM would need for the same message (2 kHz). That is the price of FM: it uses much more bandwidth.</p>
    <h3>What you get for the bandwidth</h3>
    <p>Because the information is in the frequency and not the amplitude, FM ignores most amplitude noise and fading, and the transmitter can run at constant power. This is why high-quality broadcast radio (88–108 MHz) and the analog 1G mobile systems used FM. The receiver recovers the message with a frequency discriminator or a phase-locked loop (PLL).</p>
    <Q t="Compare with AM">AM: narrow, simple, noise-prone. FM: wide, noise-resistant, constant amplitude.</Q>
  </>
)

export const pmNotes = () => (
  <>
    <h3>Phase follows the message</h3>
    <p>In phase modulation the instantaneous <em>phase</em> of the carrier changes with the message while the amplitude and the average frequency stay constant:</p>
    <Eq m="s_{PM}(t)=S_0\sin[2\pi f_ct+\phi_0+k_p\,m(t)]" />
    <p>The constant k_p is the phase sensitivity in radians per unit of message. When m(t) is positive the phase is advanced: the cycles arrive early. When m(t) is negative the phase is retarded: the cycles arrive late. In the lecture example, k_p = π/2 rad and the message peaks at 1, so the phase swings ±90°.</p>
    <h3>How PM relates to FM</h3>
    <p>Frequency is the rate of change of phase. If the phase is φ(t) = 2π f_c t + φ₀ + k_p m(t) then the instantaneous frequency is</p>
    <Eq m="f_i(t)=f_c+\frac{k_p}{2\pi}\frac{dm}{dt}" />
    <p>So PM changes the frequency in proportion to the <em>derivative</em> of the message, while FM changes it in proportion to the message itself. They are two aspects of <strong>angle modulation</strong>, and a PM modulator fed with the integral of the message gives FM.</p>
    <h3>Why PM matters</h3>
    <p>PM is the conceptual parent of digital phase-shift keying. If the “message” is a stream of bits, shifting the phase by fixed jumps gives BPSK, QPSK and 8-PSK. If you can see how the phase moves with the message in the plot, you already understand how digital PSK waveforms are built.</p>
    <h3>One table to remember</h3>
    <p>AM: amplitude varies, frequency and phase constant. FM: frequency varies (proportional to m), amplitude constant. PM: phase varies (proportional to m), amplitude constant.</p>
  </>
)

export const digiNotes = () => (
  <>
    <h3>From analog to digital modulation</h3>
    <p>Analog modulation carries a continuous message. In digital modulation the message is a stream of bits, and the transmitter picks, for each group of bits, one of a fixed set of waveforms called <strong>symbols</strong>. Each symbol is a short burst of carrier whose amplitude, frequency or phase has a particular value. The receiver’s job is only to decide <em>which</em> of the allowed symbols was sent, which is a much easier task than reproducing a continuous waveform.</p>
    <h3>The family</h3>
    <ul>
      <li><strong>ASK</strong> (amplitude shift keying): bits change the amplitude. Two amplitudes means 1 bit per symbol.</li>
      <li><strong>FSK</strong> (frequency shift keying): bits change the frequency. Two frequencies means 1 bit per symbol.</li>
      <li><strong>BPSK</strong> (binary phase shift keying): two phases 180° apart, 1 bit per symbol.</li>
      <li><strong>QPSK</strong> (quadrature PSK): four phases, 2 bits per symbol.</li>
      <li><strong>8-PSK</strong>: eight phases, 3 bits per symbol.</li>
      <li><strong>QAM</strong> (quadrature amplitude modulation): both amplitude and phase, for example 16-QAM (4 bits) and 64-QAM (6 bits).</li>
    </ul>
    <p>GSM also uses <strong>GMSK</strong>, a Gaussian-filtered form of FSK whose phase changes smoothly, which keeps the envelope constant and the spectrum narrow.</p>
    <h3>The constellation diagram</h3>
    <p>To compare schemes we draw each symbol as a dot on a plane whose horizontal axis is the in-phase component (I, the cosine part) and vertical axis the quadrature component (Q, the sine part). The distance of a dot from the origin is the amplitude and its angle is the phase. This <strong>constellation</strong> shows at a glance how many symbols there are and how far apart they are. The farther apart the points, the more noise the receiver can tolerate before it confuses two of them.</p>
    <Eq m="k=\log_2M" />
    <p>With M points the symbol carries k = log₂ M bits. That is the trade-off at the heart of digital modulation: <strong>more points means more bits per symbol and a higher data rate in the same bandwidth, but the points are closer together, so a better signal-to-noise ratio is needed</strong>. A good link adapts: the same phone uses 64-QAM next to the tower and drops to QPSK at the cell edge.</p>
    <h3>Gray coding</h3>
    <p>If the receiver picks a neighbouring point by mistake, you would like only one bit to be wrong, not several. Gray coding assigns bit patterns so that neighbouring constellation points differ in exactly one bit. For 8-PSK the sequence is 000, 001, 011, 010, 110, 111, 101, 100 going around the circle.</p>
  </>
)

export const askNotes = () => (
  <>
    <h3>On and off</h3>
    <p>Amplitude shift keying is the digital cousin of AM. The data signal b(t) takes the value 1 or 0 for one bit duration T_b each, and the transmitted signal is</p>
    <Eq m="s(t)=A\,b(t)\cos(2\pi f_ct)" />
    <p>When the bit is 1 the carrier is sent at full amplitude A; when it is 0 the carrier is switched off (amplitude zero). Frequency and phase never change. For this reason the simplest form is also called on–off keying.</p>
    <h3>Worked example</h3>
    <p>Take A = 5 V, f_c = 1 kHz, T_b = 1 ms and the bits 1 0 1 1 0. During the first millisecond you see one full cycle of a 5 V, 1 kHz sine; in the second millisecond the line is silent; the third and fourth milliseconds show two more cycles; the fifth is silent. Because each symbol is one bit, the bit rate is simply the reciprocal of the bit duration: R_b = 1/T_b = 1/(1 ms) = 1000 bits per second.</p>
    <h3>Constellation and trade-offs</h3>
    <p>The constellation has two points on the I axis: 0 for bit 0 and A for bit 1. The decision is based on the received amplitude. That is why ASK is easy to build and needs only a little bandwidth, but it is very vulnerable: noise, interference and fading all change the received amplitude directly, and a faded 1 looks just like a 0. ASK is therefore unsuitable for high-reliability radio links, though it still appears in simple remote controls and optical links.</p>
  </>
)

export const fskNotes = () => (
  <>
    <h3>Two tones</h3>
    <p>In binary FSK the carrier frequency jumps between two values, f₁ for a 1 and f₀ for a 0, while amplitude stays constant:</p>
    <Eq m="s(t)=\begin{cases}A\cos(2\pi f_1t)&\text{bit }1\\A\cos(2\pi f_0t)&\text{bit }0\end{cases}" />
    <p>In the lecture example, f₀ = 1 kHz, f₁ = 2 kHz, A = 5 V and T_b = 1 ms. A 1-bit therefore contains two complete cycles and a 0-bit one cycle. For the bits 1 0 1 1 0 the waveform alternates fast, slow, fast, fast, slow.</p>
    <h3>Rate and robustness</h3>
    <p>Each bit is one symbol, so R_b = 1/T_b = 1 kbps. Since the information is in the frequency, amplitude noise and fading matter much less than in ASK; that gives FSK good noise immunity. The price is bandwidth: it must cover both tones, so FSK needs more bandwidth than the phase-based schemes.</p>
    <h3>Where it is used</h3>
    <p>FSK appears in telemetry and low-power data links, paging, and simple radios. GSM uses GMSK, a Gaussian-filtered version of FSK where the phase changes smoothly between tones; it has a constant envelope (so power amplifiers can run efficiently) and a narrow spectrum that fits the 200 kHz carrier spacing.</p>
  </>
)

export const bpskNotes = () => (
  <>
    <h3>Flip the carrier</h3>
    <p>BPSK conveys one bit per symbol by choosing between two carrier phases that are exactly opposite each other:</p>
    <Eq m="s(t)=A\cos(2\pi f_ct+\phi),\qquad \phi=\begin{cases}0&b=0\\\pi&b=1\end{cases}" />
    <p>Because cos(x + π) = −cos x, a phase change of 180° just turns the waveform upside down. So BPSK can also be described as s(t) = ±A cos(2π f_c t). When the bit changes the wave flips; when it repeats the wave carries on unchanged.</p>
    <h3>Example</h3>
    <p>With f_c = 1 kHz, T_b = 1 ms and A = 5 V: a 0-bit is 5cos(2π·1000 t), a 1-bit is 5cos(2π·1000 t + π) = −5cos(2π·1000 t). The bit rate is R_b = 1/T_b = 1 kbps, equal to the symbol rate.</p>
    <h3>Why it is robust</h3>
    <p>The constellation has two points, +A and −A on the I axis. They are as far apart as possible for a given power, so a lot of noise is needed before one is mistaken for the other. This makes BPSK very noise-resistant, and it is widely used in satellite and robust wireless links. Its weakness is spectral efficiency: it carries only one bit per symbol. QPSK doubles that by using two BPSK streams at once, as the next lesson shows.</p>
  </>
)

export const qpskNotes = () => (
  <>
    <h3>Two BPSK signals in quadrature</h3>
    <p>QPSK sends two bits at a time. The trick is to use two carriers of the same frequency that are 90° apart, cos(2πf_c t) and sin(2πf_c t). These are <em>orthogonal</em>: they can be separated again at the receiver without interfering. One carrier is BPSK-modulated with I_k ∈ {'{'}+1, −1{'}'}, the other with Q_k ∈ {'{'}+1, −1{'}'}, and the two are added:</p>
    <Eq m="s(t)=I_k\cos(2\pi f_ct)-Q_k\sin(2\pi f_ct)" />
    <p>The two bits of each pair decide I_k and Q_k. The sum is a carrier of constant amplitude whose phase takes one of four values.</p>
    <h3>The Gray mapping</h3>
    <p>With Gray coding, the bit pair b₁b₀ maps to I, Q and phase as follows: 00 → (+1, +1), 45°; 01 → (−1, +1), 135°; 11 → (−1, −1), 225°; 10 → (+1, −1), 315°. Neighbouring phases differ by one bit.</p>
    <p>Check one symbol. For 01, I = −1 and Q = +1, so s = −cos(2π f_c t) − sin(2π f_c t). Using cos x + sin x = √2 cos(x − 45°), this is −√2 cos(x − 45°) = √2 cos(x − 45° + 180°) = √2 cos(x + 135°). Scaled to amplitude A, the wave has phase 135°, as in the table. (The sign convention of the phase differs between books; use the one in your question.)</p>
    <h3>Rates</h3>
    <p>If each symbol lasts T_s then the <strong>symbol rate</strong> is R_s = 1/T_s, and since each symbol carries 2 bits the <strong>bit rate</strong> is R_b = 2R_s. In the lecture example T_s = 1 ms, so R_s = 1000 symbols/s and R_b = 2000 bps. Compared with BPSK in the same bandwidth, QPSK therefore delivers twice the data. That efficiency, combined with good noise tolerance (four well-separated points on a circle) explains why QPSK appears in LTE, satellite links and Wi-Fi.</p>
    <h3>Exam routine</h3>
    <p>(a) Write s(t) = I cos − Q sin. (b) Map each bit pair to a phase from the table. (c) Sketch the waveform: constant amplitude, a phase jump at every symbol boundary. (d) Plot four points on a circle. (e) Compute R_s = 1/T_s and R_b = 2R_s.</p>
  </>
)

export const psk8Notes = () => (
  <>
    <h3>Eight phases, three bits</h3>
    <p>8-PSK takes the bit stream three bits at a time (2³ = 8 combinations) and assigns each combination one of eight carrier phases spaced 45° apart. The amplitude is the same for every symbol; only the phase changes:</p>
    <Eq m="s_k(t)=A\cos(2\pi f_ct+\phi_k),\qquad \phi_k=k\cdot45^\circ,\ k=0,\dots,7" />
    <p>Gray coding orders the triples so that adjacent phases differ in a single bit: 000, 001, 011, 010, 110, 111, 101, 100 for k = 0 to 7. So 010 is k = 3, φ = 135°; 111 is k = 5, φ = 225°; 000 is 0°; 101 is k = 6, φ = 270°.</p>
    <h3>Rates and where it is used</h3>
    <p>R_s = 1/T_s and R_b = 3R_s. With T_s = 1 ms, R_s = 1000 sym/s and R_b = 3 kbps. The EDGE enhancement of GSM keeps the GSM symbol rate of 270.833 ksym/s but switches from GMSK (1 bit) to 8-PSK (3 bits), so the raw bit rate rises to about 812.5 kbps in the same 200 kHz channel.</p>
    <h3>The trade-off</h3>
    <p>Eight points share the same circle that QPSK shares among four, so each is closer to its neighbours. The receiver needs a cleaner signal to avoid confusing them. That is exactly why EDGE works well near the base station and falls back to GMSK farther away.</p>
  </>
)

export const qamNotes = () => (
  <>
    <h3>Using amplitude too</h3>
    <p>Phase-only schemes put all the symbols on a circle. QAM places them on a square grid by letting <em>both</em> the in-phase and the quadrature carriers take several amplitude levels:</p>
    <Eq m="s(t)=I_k\cos(2\pi f_ct)-Q_k\sin(2\pi f_ct)" />
    <p>For 16-QAM, I_k and Q_k each take one of four levels, −3, −1, +1 or +3. Four levels on each axis give 4 × 4 = 16 distinct symbols, so each carries log₂16 = 4 bits: two bits select the I level and two select the Q level. 64-QAM has eight levels per axis (8 × 8 = 64 symbols) and carries 6 bits; 256-QAM carries 8.</p>
    <h3>Gray coding per axis</h3>
    <p>A common Gray assignment on each axis is 00 → −3, 01 → −1, 11 → +1, 10 → +3, so neighbouring levels differ in one bit. The first two bits give I and the last two give Q: for example 1101 gives I from 11 (+1) and Q from 01 (−1). Exam papers and textbooks sometimes use different but equally valid tables, so always use the table given in the question; the method does not change.</p>
    <h3>Rates</h3>
    <p>R_s = 1/T_s and R_b = k R_s with k = log₂ M. For 16-QAM with T_s = 0.5 ms, R_s = 2 ksym/s and R_b = 8 kbps. The waveform of a QAM signal changes both amplitude and phase from symbol to symbol, so it cannot be described by a single phase jump as in PSK.</p>
    <h3>Why not always use the highest order?</h3>
    <p>Packing 64 points into the same area makes each point much closer to its neighbours than in QPSK. Noise easily pushes a received point across a decision boundary, producing errors. High-order QAM therefore needs a high signal-to-noise ratio, available only close to the transmitter. Modern systems (LTE, Wi-Fi, 5G) use <strong>adaptive modulation</strong>: 256-QAM or 64-QAM when the link is excellent, 16-QAM and QPSK as it degrades.</p>
  </>
)

export const bitrateNotes = () => (
  <>
    <h3>Two quantities: symbols and bits</h3>
    <p>A <strong>symbol</strong> is one signalling element: one burst of carrier with a definite amplitude/phase/frequency state. The <strong>symbol rate</strong> R_s (symbols per second, also called baud) is how fast the transmitter changes state, and it is set mainly by the bandwidth available. The <strong>bit rate</strong> R_b is what the user cares about: bits per second delivered. The two are connected by the number of bits per symbol.</p>
    <h3>The formulas</h3>
    <Eq m="k=\log_2M,\qquad R_b=R_s\,k,\qquad R_s=\frac{R_b}{k},\qquad M=2^{k}" />
    <p>Here M is the number of distinct symbols (constellation points). So BPSK (M = 2) gives k = 1, QPSK (4) gives 2, 8-PSK gives 3, 16-QAM gives 4, 32-QAM gives 5 and 64-QAM gives 6.</p>
    <h3>Worked examples</h3>
    <ul>
      <li>QPSK at 100 ksym/s: k = 2, so R_b = 200 kbps.</li>
      <li>EDGE’s 8-PSK at 270.833 ksym/s: k = 3, so R_b = 812.5 kbps (raw, before coding).</li>
      <li>64-QAM at 15 ksym/s: k = 6, so R_b = 90 kbps.</li>
      <li>You need 1 Mbps with 16-QAM: k = 4, so R_s = 1 000 000 / 4 = 250 ksym/s.</li>
      <li>A scheme with 5 bits per symbol has M = 2⁵ = 32 constellation points.</li>
    </ul>
    <h3>Why GSM → EDGE is such a good example</h3>
    <p>GSM’s GMSK sends 1 bit per symbol at 270.833 ksym/s, giving a raw 270.833 kbps on a 200 kHz carrier. EDGE keeps the same symbol rate and the same 200 kHz channel but uses 8-PSK, so k = 3 and the raw rate becomes 812.5 kbps: three times the capacity without more spectrum. The catch is the higher SNR needed. Real user rates are lower again because of channel coding, headers and sharing among users.</p>
    <Q t="Method">Identify M → find k = log₂ M → multiply or divide by R_s. Check units: ksym/s × bits/symbol = kbit/s.</Q>
  </>
)
