import { Eq, Q, M } from './util'

export const signalNotes = () => (
  <>
    <h3>What exactly is a signal?</h3>
    <p>A <strong>signal</strong> is a physical quantity that changes with time and represents information. It might be the voltage on a wire, the brightness of light in a fibre, or the strength of a radio field in the air. The information is in the <em>pattern of change</em>, not in any single value.</p>
    <p>The simplest useful signal is a <strong>sine wave</strong>. It rises and falls smoothly and repeats forever. Every more complicated signal can be built by adding sine waves together, which is why engineers study them so closely.</p>
    <Eq m="s(t)=A\sin(2\pi f t+\phi)" />
    <h3>The three knobs</h3>
    <p><strong>Amplitude (A)</strong> is the maximum height of the wave, i.e. its strength, measured in volts or power. A louder sound or a stronger radio signal has a bigger amplitude.</p>
    <p><strong>Frequency (f)</strong> is how many complete cycles happen per second, measured in hertz (Hz). 1 Hz is one cycle per second, 1 kHz is a thousand, 1 MHz is a million, 1 GHz is a billion. A related quantity is the <strong>period (T)</strong>, the time one cycle takes. They are exact inverses:</p>
    <Eq m="f=\frac{1}{T}\qquad T=\frac{1}{f}" />
    <p>Example: a wave with a period of 0.5 ms repeats 2000 times per second, so f = 1/0.0005 = 2000 Hz = 2 kHz. A 50 Hz mains supply has a period of 20 ms.</p>
    <p><strong>Phase (φ)</strong> says where in its cycle the wave is at time zero. Two waves with the same amplitude and frequency but different phase look like the same shape shifted sideways in time. Phase is measured in degrees or radians; a full cycle is 360° = 2π rad. A 90° shift moves a sine wave a quarter of a cycle.</p>
    <Q>Why this matters later: modulation is nothing more than <em>changing one of these three knobs</em> in step with the information. Change A and you get amplitude modulation. Change f and you get frequency modulation. Change φ and you get phase modulation.</Q>
    <h3>Analog and digital</h3>
    <p>An <strong>analog</strong> signal can take any value in a range and changes continuously. A microphone produces one: the voltage follows the sound pressure smoothly. A <strong>digital</strong> signal carries information as a sequence of discrete symbols, usually bits, 0 and 1. A computer file is digital.</p>
    <p>You cannot simply push a string of bits into the air. To send digital information the transmitter must <strong>encode or modulate</strong> it onto a physical signal, and to send an analog voice over a radio link it must modulate it onto a high-frequency carrier. Both are covered in the modulation module.</p>
  </>
)

export const guidedNotes = () => (
  <>
    <h3>Guided versus unguided</h3>
    <p>A transmission medium is the physical path that carries the signal. In <strong>guided</strong> media the signal follows a solid conductor that steers it: copper wire, coaxial cable, glass fibre. In <strong>unguided</strong> media (the next lesson) it spreads through free space. Guided media are predictable and fairly immune to outside interference, but they tie both ends to a fixed physical path.</p>
    <h3>The five media</h3>
    <p><strong>Optical fibre</strong> sends pulses of infrared light (wavelength about 1.35 to 1.5 µm) down a hair-thin glass strand. It has enormous capacity and very low loss, so it is the choice for long-haul and metro links reaching tens to hundreds of kilometres.</p>
    <p><strong>Coaxial cable</strong> has a central conductor surrounded by an insulator and a braided shield. It carries electrical signals, analog or digital, up to about 500 MHz, with typical segment lengths of tens of metres in the lecture’s table (about 40 m).</p>
    <p><strong>Twisted pair</strong> is two insulated copper wires twisted together; the twisting cancels much of the interference. <em>Plain</em> (uncoded) twisted pair, as in older telephone wiring, carries signals up to about 100 kHz over distances up to roughly 2 km, mostly for voice and low data rates. <em>Coded</em> high-rate twisted pair, as in Ethernet (Cat 6/6A), carries up to about 200 MHz over typical segments of about 100 m.</p>
    <p><strong>Power line</strong> communication sends signals along ordinary electrical wiring at roughly 10 to 525 kHz. It can reuse existing power plant over long ranges, up to several kilometres depending on the network.</p>
    <h3>Advantages and disadvantages</h3>
    <p>Because the path is fixed and directed, guided media give lower external interference, allow many signals to share one cable by multiplexing, and are stable and reliable because both ends are fixed. They are widely used for long-distance, high-speed links.</p>
    <p>Their weaknesses all come from being physical: the transmission point cannot move, cables must be installed and maintained, some media (especially copper) are distance-limited, cables can be cut or age, and fibre infrastructure costs more up front. These weaknesses are exactly what wireless was invented to avoid, and exactly what wireless pays for with a less predictable channel.</p>
    <Q t="Exam shortcut">Remember the order of bandwidth: plain twisted pair (100 kHz) &lt; power line (up to 525 kHz) &lt; Cat 6 (200 MHz) &lt; coax (500 MHz) &lt; fibre (light, hundreds of THz).</Q>
  </>
)

export const unguidedNotes = () => (
  <>
    <h3>Wireless means electromagnetic waves in free space</h3>
    <p>In <strong>unguided</strong> transmission, electrical signals are converted into electromagnetic radiation and launched into free space by an <strong>antenna</strong>. A receiving antenna converts the radiation back to an electrical signal. Nothing steers the wave; it spreads out, and the receiver catches a small part of it. This makes mobility easy, but the channel is less predictable than a cable because waves can be reflected, diffracted, scattered and absorbed, and because signals fade and interfere.</p>
    <h3>Where the master formula comes from</h3>
    <p>Every electromagnetic wave in free space travels at the same speed, the speed of light, c ≈ 3 × 10⁸ m/s. A wave of frequency f completes f cycles each second, and in each cycle it advances one wavelength λ. So the distance covered in one second is f times λ:</p>
    <Eq m="c=f\lambda" />
    <p>Rearranging gives λ = c / f and f = c / λ. That is all the physics there is. The exam-friendly version simply uses convenient units. If frequency is measured in <strong>MHz</strong> and wavelength in <strong>metres</strong>, then c = 3 × 10⁸ m/s is the same as 300 MHz·m, hence:</p>
    <Eq m="f\,(\text{MHz})=\frac{300}{\lambda\,(\text{m})}" />
    <p>In GHz the wavelength is λ (m) = 0.3 / f (GHz). Check: for 1 GHz, λ = 0.3 m = 30 cm. For 300 MHz, λ = 1 m.</p>
    <Q>A feel for the numbers: <strong>high frequency means short wavelength</strong>. FM radio at 90 MHz has λ = 3.33 m. GSM 900 has λ ≈ 0.33 m. Wi-Fi at 2.4 GHz has λ = 12.5 cm. 5G mmWave at 28 GHz has λ ≈ 1.07 cm (millimetre-wave, hence the name).</Q>
    <h3>The unit trap that costs marks</h3>
    <p>The formula f = 300/λ requires λ in <strong>metres</strong>. If the question gives 12.5 cm, convert first: 12.5 cm = 0.125 m, then f = 300 / 0.125 = 2400 MHz = 2.4 GHz. Using 12.5 directly would give 24 MHz, wrong by a factor of 100. Whenever you compute, say the units out loud: “cm to m, then 300 over that, answer in MHz.”</p>
    <h3>A routine for every question</h3>
    <ol>
      <li>Write down what you are given and its unit.</li>
      <li>Convert to metres (for λ) or MHz (for f).</li>
      <li>Apply f = 300/λ or λ = 300/f.</li>
      <li>Convert the answer to a sensible unit (GHz, cm) and sanity-check it against the band table.</li>
    </ol>
  </>
)

export const fbNotes = () => (
  <>
    <h3>Two properties that sound alike</h3>
    <p><strong>Frequency</strong> tells you <em>where</em> a signal sits on the spectrum. For a channel, the number quoted is its centre (carrier) frequency, for example 2.42 GHz.</p>
    <p><strong>Bandwidth</strong> tells you <em>how much</em> spectrum the signal occupies: the width of the range from its lowest to its highest frequency.</p>
    <Eq m="B=f_{\text{high}}-f_{\text{low}}" />
    <p>A useful picture is a radio dial. The number you tune to is the frequency; how wide the station’s slice of the dial is, is the bandwidth.</p>
    <h3>The 2.4 GHz Wi-Fi example</h3>
    <p>An IEEE 802.11 channel centred at 2.42 GHz with a 20 MHz width occupies 2.41 GHz (lower edge) to 2.43 GHz (upper edge). Its bandwidth is 2.43 − 2.41 = 0.02 GHz = 20 MHz. If you move the channel up the band, its frequency changes but its bandwidth does not. If you make it 40 MHz wide with the same centre, the centre stays the same but the bandwidth doubles.</p>
    <h3>Why bandwidth matters, and its limit</h3>
    <p>A wider channel can carry a higher data rate, so a 20 MHz channel supports higher rates than a 5 MHz one under similar conditions. But <strong>bandwidth is not the same as capacity</strong>. How much data actually gets through also depends on the modulation scheme (bits per symbol), on techniques such as MIMO, and on coding and noise. In the modulation module you will see that going from QPSK to 64-QAM triples the bits per symbol without using any more bandwidth.</p>
    <Q t="Exam wording">Frequency: location in the spectrum, one value (centre). Bandwidth: width of the occupied range. Both are measured in Hz, kHz, MHz or GHz.</Q>
  </>
)

export const spectrumNotes = () => (
  <>
    <h3>The spectrum as a shared, limited resource</h3>
    <p>The electromagnetic spectrum is the complete range of electromagnetic frequencies. The part we use for communication is divided into named <strong>bands</strong> by frequency: LF, MF, HF, VHF, UHF, SHF and EHF, then infrared and light above them. Different services use different bands because each band has different propagation properties.</p>
    <p>Spectrum is <strong>finite and shared</strong>: there is only so much of it, and two transmitters on the same frequency in the same place interfere. That is why it is regulated nationally and internationally (by bodies such as the ITU and national regulators), and why each technology is given its own allocated band.</p>
    <h3>The map to remember</h3>
    <ul>
      <li><strong>AM radio</strong>: 530 to 1700 kHz (LF/MF).</li>
      <li><strong>FM radio</strong>: 88 to 108 MHz (VHF). <strong>Television</strong>: 54 to 698 MHz (VHF/UHF).</li>
      <li><strong>Cellular 2G/3G/4G/5G</strong>: roughly 700 MHz to 2.6 GHz (UHF/SHF), including GSM 900 and GSM 1800.</li>
      <li><strong>Wi-Fi</strong>: 2.4, 5 and 6 GHz. <strong>Bluetooth</strong>: 2.4 GHz.</li>
      <li><strong>5G millimetre wave</strong>: about 24 to 100 GHz (EHF).</li>
      <li><strong>Satellite</strong>: L, S, Ku and Ka bands, roughly 1 to 40 GHz.</li>
      <li><strong>Infrared</strong>: about 300 GHz to 400 THz, for short-range line-of-sight links such as remote controls and IrDA.</li>
    </ul>
    <h3>The big trade-off</h3>
    <p>As frequency goes up, wavelength goes down, and the behaviour of the signal changes in predictable ways. <strong>Low frequencies</strong> (kHz to MHz) have long wavelengths, travel far, bend around obstacles and penetrate buildings well, but there is little bandwidth available so data rates are low. <strong>High frequencies</strong> (GHz to THz) have short wavelengths, so they need line of sight and are easily blocked, but there is vast bandwidth available so data rates are high.</p>
    <Q>This is why cellular operators love UHF (the “sweet spot”: decent range and decent capacity), why Wi-Fi covers a single building, and why 5G mmWave needs many small cells close together.</Q>
    <h3>A note on the lecture table</h3>
    <p>The lecture’s frequency-band table lists a wavelength of “0.75 cm – 3 µm” for EHF. That range runs on into infrared. When you calculate yourself using λ = 0.3 / f(GHz), 40 GHz gives 7.5 mm and 300 GHz gives 1 mm, which is the true millimetre-wave range.</p>
  </>
)
