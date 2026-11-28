import { Eq, Q } from './util'

export const antennaNotes = () => (
  <>
    <h3>The antenna as a translator</h3>
    <p>Inside your phone, signals are voltages and currents on copper traces. Outside, they must be electromagnetic waves travelling through space. The <strong>antenna</strong> is the component that converts between the two: when transmitting it turns an electrical signal into a radiated wave, and when receiving it turns a passing wave back into a tiny electrical signal. The same antenna usually does both.</p>
    <p>Three properties matter. The <strong>radiation pattern</strong> says how strongly the antenna radiates (or receives) in each direction. <strong>Directivity</strong> is how concentrated that pattern is. <strong>Gain</strong> is how much stronger the signal is in the favoured direction compared with a reference antenna. Finally, most antennas are tuned: they are efficient only over a relatively narrow range of frequencies, and a mismatch wastes power by reflecting it back.</p>
    <h3>Reading a radiation pattern</h3>
    <p>A radiation pattern is drawn as a polar plot: the distance of the curve from the centre in a given direction shows how much power goes that way. A <strong>circle</strong> means equal in every direction (omnidirectional). A <strong>figure-8</strong> means strong to two opposite sides and zero along the axis. A <strong>narrow lobe</strong> means the antenna focuses power into one direction, which is a directional antenna.</p>
    <Q>Think of a torch. A bare bulb lights the whole room dimly (omnidirectional). Put a reflector behind it and it lights one spot brightly (directional). The total light output is the same; only the distribution changes. Gain is that redistribution, not free extra power.</Q>
    <h3>The antenna types you must know</h3>
    <ul>
      <li><strong>Half-wave dipole (λ/2).</strong> Two rods each λ/4 long. In the horizontal plane it is omnidirectional; in the vertical plane the pattern is a doughnut, which is a figure-8 in side view. Common for base stations covering a wide area.</li>
      <li><strong>Quarter-wave monopole (λ/4).</strong> One rod of length λ/4 above a ground plane (a car roof or phone body). The ground acts as a mirror, so it behaves like a dipole. Used on vehicles and handsets.</li>
      <li><strong>Patch antenna.</strong> A flat metal rectangle of roughly λ/2. Thin and cheap, with a wide beam in front of it. Used in Wi-Fi equipment and mobile devices.</li>
      <li><strong>Yagi array.</strong> Several rods in a row giving a directional beam; classic TV aerial.</li>
      <li><strong>Parabolic dish.</strong> A curved reflector focusing waves into a very narrow, high-gain beam. Microwave links and satellite communication.</li>
    </ul>
    <h3>Size follows wavelength</h3>
    <p>An efficient antenna has a length of the order of half or a quarter of the wavelength. Because λ = c/f, <strong>higher frequency means a smaller antenna</strong>:</p>
    <Eq m="L_{1/2}=\frac{\lambda}{2}=\frac{c}{2f}\qquad L_{1/4}=\frac{\lambda}{4}=\frac{c}{4f}" />
    <p>This single idea explains why phones can hide their antennas inside the case at GHz frequencies but an AM radio transmitter needs a mast. The next lesson works through the numbers.</p>
  </>
)

export const antlenNotes = () => (
  <>
    <h3>The question this lesson answers</h3>
    <p>Why can’t a phone simply send your voice into the air as it is? The answer is a short calculation, and it is a favourite exam question.</p>
    <h3>Step 1: what frequency is a voice?</h3>
    <p>Human speech occupies roughly 0.1 to 8 kHz; music extends to around 16 kHz. These are low frequencies, and the original information signal at these frequencies is called the <strong>baseband</strong> signal.</p>
    <h3>Step 2: how long is the wavelength?</h3>
    <p>Take 1 kHz as a representative voice frequency. The wavelength is</p>
    <Eq m="\lambda=\frac{c}{f}=\frac{3\times10^{8}}{1\times10^{3}}=3\times10^{5}\ \text{m}=300\ \text{km}" />
    <h3>Step 3: how long must the antenna be?</h3>
    <p>An efficient antenna is about a quarter of a wavelength:</p>
    <Eq m="L=\frac{\lambda}{4}=\frac{300\ \text{km}}{4}=75\ \text{km}" />
    <p>A 75 km antenna is clearly impractical for a handheld device. A physically small antenna at such a low frequency would radiate very little, so the voice would never leave the phone.</p>
    <h3>Step 4: the remedy is modulation</h3>
    <p>Instead of radiating the voice itself, the phone generates a high-frequency wave, a <strong>carrier</strong>, and varies one of its properties in step with the voice. At 900 MHz the wavelength is 0.333 m, so a quarter-wave antenna is 8.3 cm: easy to fit in a handset. At 2.4 GHz it is only 3.1 cm.</p>
    <p>Modulation gives three benefits at once. First, the antenna can be small and efficient. Second, the signal sits in a band assigned to the service, so it does not collide with others. Third, many users can be separated by giving them different carriers or time slots.</p>
    <Q>Analogy: the voice is a letter. You cannot post a letter by throwing it in the air. You put it in an envelope (the carrier) that the postal system is built to carry. At the far end the receiver opens the envelope (demodulates) and reads the letter.</Q>
    <h3>The table to know</h3>
    <p>GSM 900: λ = 33.3 cm, half-wave 16.7 cm, quarter-wave 8.3 cm. GSM 1800: 16.7 cm, 8.3 cm, 4.2 cm. Wi-Fi 2.4 GHz: 12.5 cm, 6.3 cm, 3.1 cm. Wi-Fi 5 GHz: 6.0 cm, 3.0 cm, 1.5 cm. 5G at 28 GHz: 1.07 cm, 5.4 mm, 2.7 mm. If you remember the method, you can regenerate any row.</p>
  </>
)

export const propNotes = () => (
  <>
    <h3>What happens between the antennas</h3>
    <p>In free space the wave simply spreads out. In the real world it meets buildings, trees, walls, vehicles, hills and the ground. What happens depends on <em>how big the object is compared with the wavelength</em>. That comparison is the key idea of this lesson.</p>
    <h3>The five behaviours</h3>
    <p><strong>Line of sight (LOS).</strong> The direct, unobstructed path. It is normally the strongest signal. Microwave links and satellite links depend on it.</p>
    <p><strong>Attenuation.</strong> Loss of signal power as the wave travels and passes through materials. A thick concrete wall, a hill, or a very large building (much larger than λ) absorbs or blocks much of the energy. Rain and trees also attenuate, and higher frequencies suffer more.</p>
    <p><strong>Reflection.</strong> A wave bounces off a surface much larger than its wavelength: a big building, the ground, water, a metal sheet. The reflected wave reaches the receiver by a longer path, so it arrives later. This creates <em>multipath</em>, which can fill in a non-line-of-sight area but can also cause interference.</p>
    <p><strong>Diffraction.</strong> A wave bends around the edge or corner of an obstacle when the edge is comparable to the wavelength or smaller. Diffraction lets a signal reach the <em>shadow region</em> behind a building. Longer wavelengths (lower frequencies) diffract more, which is part of why low-frequency broadcast is easier to receive in built-up areas.</p>
    <p><strong>Scattering.</strong> When the object is small compared with the wavelength, or its surface is rough (street signs, trees, people, rough walls), the energy is redirected in many directions, producing many weak copies.</p>
    <h3>The size-versus-wavelength rule</h3>
    <ul>
      <li>Obstacle <strong>much larger</strong> than λ: attenuation (and reflection from its surface).</li>
      <li>Surface <strong>much larger</strong> than λ: reflection.</li>
      <li>Edge <strong>about</strong> λ in size: diffraction.</li>
      <li>Object <strong>about λ or smaller</strong>: scattering.</li>
    </ul>
    <p>For GSM 900, λ = c/f = 0.33 m. So objects of about 1 m or more attenuate, objects of 30 cm or less scatter, edges near 33 cm diffract, and surfaces of 10 m or more reflect (large buildings, earth, water). At 2.4 GHz the wavelength is only 12.5 cm, so the same 20 cm sign that scattered a GSM signal now looks big and reflects it instead.</p>
    <Q t="Worked choice">A 20 cm metal sign on a GSM 900 path: 20 cm is smaller than λ = 33 cm, so the dominant effect is <strong>scattering</strong>, with some diffraction. Reflection needs a much larger surface.</Q>
    <p>The overall message of the lecture slide is: propagation determines whether the receiver gets a strong, weak, delayed, distorted or interfering version of the signal.</p>
  </>
)

export const hardNotes = () => (
  <>
    <h3>Cable versus air</h3>
    <p>A cable gives a stable, private, nearly constant path between two fixed points. The radio channel is the opposite: shared with everyone, different at every place, and changing from moment to moment. The lecture names four sources of difficulty.</p>
    <h3>1. Mobility</h3>
    <p>The user moves, obstacles move, and the orientation of the terminal changes. The channel that existed a second ago is gone. Movement also shifts the frequency slightly (the Doppler shift) and changes the number and length of the paths. The key sentence: <em>mobility turns the radio channel into a time-varying system</em>.</p>
    <h3>2. Small antennas</h3>
    <p>A handset has a small antenna, often low in the body and partly covered by the hand or head. Small antennas have lower gain and are more affected by nearby objects than large, well-placed ones.</p>
    <h3>3. Obstacle-rich cities</h3>
    <p>Buildings, cars, trees and people produce several copies of the signal: some direct, some reflected, some diffracted, some scattered. These <strong>multipath</strong> copies reach the receiver with different delays and phases.</p>
    <h3>4. Attenuation, interference and fading</h3>
    <p>Signal power falls with distance and through obstacles (shadowing). The multipath copies add together. When they arrive in step they reinforce; when they arrive half a wavelength out of step they cancel. At 900 MHz a half-wavelength is under 17 cm, so moving a handset by a few centimetres can swing the signal from strong to nearly nothing. This rapid variation is <strong>fast fading</strong>. Delays also spread the signal in time, distorting it.</p>
    <Q>You can hear a similar effect in an echoing hall: the direct sound and the echoes overlap, and speech becomes muddy. Radio multipath is the same idea at the speed of light.</Q>
    <h3>What engineers do about it</h3>
    <p>Much of the later course is an answer to these problems: error control and clever modulation to survive noise, multiple access to share the medium, cellular reuse to cover large areas, and handoff to cope with movement. The point of this lesson is to understand <em>why</em> those techniques are needed.</p>
  </>
)

export const islNotes = () => (
  <>
    <h3>Where the 1/d² comes from</h3>
    <p>Picture a transmitter radiating total power <strong>Pt</strong> equally in all directions (an isotropic radiator). At distance d, all of that power passes through the surface of an imaginary sphere of radius d. The area of a sphere is</p>
    <Eq m="A=4\pi d^{2}" />
    <p>The same power spread over a bigger area means less power per square metre. The <strong>power density</strong> is the power per unit area:</p>
    <Eq m="S=\frac{P_t}{4\pi d^{2}}" />
    <p>So S is proportional to 1/d². The receiver’s antenna collects whatever lands on its small area, so the received power also falls as 1/d².</p>
    <h3>Doubling and tripling</h3>
    <p>Double the distance, from d to 2d. The sphere’s area becomes 4π(2d)² = 4 × 4πd², four times larger. The same power is spread across four times the area, so the density, and with it the received power, drops to one quarter. Triple the distance and the area becomes nine times larger, so the power falls to one ninth. In general, multiply the distance by n and divide the power by n².</p>
    <Q>Spray paint a fixed amount of paint on a wall from 1 m away, then from 2 m away. At 2 m the same paint covers a patch four times larger, so it is four times thinner. That is the inverse-square law.</Q>
    <h3>Limits of the law</h3>
    <p>The law assumes ideal free space with no obstacles, constant transmit power, constant antennas and constant frequency. Real cities lose signal faster than 1/d² because of obstacles and multipath, but the free-space law is the clean starting point and is what the exam asks you to use.</p>
  </>
)

export const relpNotes = () => (
  <>
    <h3>From the law to a calculator</h3>
    <p>Because received power is proportional to 1/d², the ratio of the powers at two distances is the inverse square of the ratio of the distances. Naming the known power and distance P₁ and d₁, and the new ones P₂ and d₂:</p>
    <Eq m="P_2=P_1\left(\frac{d_1}{d_2}\right)^{2}" />
    <p>Notice the order: <strong>old distance on top, new distance on the bottom</strong>. This makes the formula behave sensibly. If the new distance d₂ is bigger than d₁, the fraction is less than 1, so P₂ is smaller than P₁. If d₂ is smaller (you walk closer), the fraction is bigger than 1 and the power goes up.</p>
    <h3>The three-step method</h3>
    <ol>
      <li><strong>Given.</strong> Write P₁, d₁ and d₂ with their units.</li>
      <li><strong>Substitute</strong> into the formula and simplify the ratio d₁/d₂ first.</li>
      <li><strong>Square and multiply.</strong> Keep the unit of P₁ (µW stays µW).</li>
    </ol>
    <h3>Worked example</h3>
    <p>A receiver gets 50 µW at 300 m. What does it get at 100 m? The ratio d₁/d₂ = 300/100 = 3. Squared: 9. So P₂ = 50 × 9 = 450 µW. The answer makes sense: you came three times closer, so the power rose 3² = 9 times.</p>
    <h3>Shortcuts worth memorising</h3>
    <ul>
      <li>Distance ×2: power ÷ 4.</li>
      <li>Distance ×3: power ÷ 9.</li>
      <li>Distance ×4: power ÷ 16.</li>
      <li>Distance ×½: power ×4.</li>
    </ul>
    <p>When a question changes the distance by a simple factor, use the shortcut and then check it against the formula. Always do the direction check at the end: closer should mean more power.</p>
  </>
)

export const dbNotes = () => (
  <>
    <h3>Why a logarithmic unit?</h3>
    <p>The power at a transmitter might be watts; at the receiver it may be billionths of a watt. Writing and comparing such numbers is clumsy, and path loss multiplies together stage by stage. A logarithm converts multiplication into addition and squeezes a huge range into small numbers. That is the idea of the decibel.</p>
    <h3>The decibel</h3>
    <p>The decibel (dB) expresses a <em>ratio of two powers</em> on a logarithmic scale:</p>
    <Eq m="\Delta P\ (\text{dB})=10\log_{10}\!\left(\frac{P_2}{P_1}\right)" />
    <p>To go the other way:</p>
    <Eq m="\frac{P_2}{P_1}=10^{\Delta P/10}" />
    <p>A few values to know by heart: doubling the power is +3.01 dB (about +3 dB); halving is −3.01 dB; ×10 is +10 dB; ÷10 is −10 dB; a quarter of the power is −6.02 dB. A positive number means gain (stronger); a negative number means loss (weaker). Because dB are logarithms, gains and losses along a chain simply <em>add</em>.</p>
    <h3>Why 20 log for distance?</h3>
    <p>Free-space power depends on distance squared: P₂/P₁ = (d₁/d₂)². Put that into the 10-log formula and the square comes out as a factor of 2:</p>
    <Eq m="\Delta P=10\log_{10}\!\left(\frac{d_1}{d_2}\right)^{2}=20\log_{10}\!\left(\frac{d_1}{d_2}\right)" />
    <p>So the “20” is really “10 × 2” and only appears when you have substituted the squared distance law. <strong>For a plain power ratio always use 10 log.</strong> This is the single most common mistake.</p>
    <h3>The −6 dB rule, derived</h3>
    <p>Double the distance: d₂ = 2d₁. Then P₂/P₁ = (1/2)² = ¼, and ΔP = 10 log₁₀(0.25) = −6.02 dB. Class memory rule: <strong>twice the distance means a quarter of the power, which is −6 dB</strong>. Triple the distance: −9.54 dB. Quadruple: −12.04 dB. Halve the distance: +6.02 dB.</p>
    <h3>dBm: an absolute level</h3>
    <p>A plain dB value is only a ratio. To describe an actual power level we need a reference. <strong>dBm</strong> is decibels relative to 1 milliwatt:</p>
    <Eq m="P\,(\text{dBm})=10\log_{10}P\,(\text{mW})" />
    <p>So 1 mW is 0 dBm, 10 mW is 10 dBm, 100 mW is 20 dBm, and 1 µW (= 0.001 mW) is −30 dBm. Always convert to milliwatts first: 1 mW = 1000 µW, so 2.222 µW = 2.222 × 10⁻³ mW, which is 10 log(0.002222) = −26.53 dBm.</p>
    <h3>Path loss in dBm</h3>
    <p>Combining the pieces, if the level at d₁ is P₁ (dBm), then at a new distance d₂ it is</p>
    <Eq m="P_2\ (\text{dBm})=P_1\ (\text{dBm})-20\log_{10}\!\left(\frac{d_2}{d_1}\right)" />
    <p>Example: −70 dBm at 100 m. At 500 m the loss is 20 log₁₀(5) = 13.98 dB, so the level is −83.98 dBm. Converting back, −83.98 dBm is about 3.99 × 10⁻⁹ mW, which is 3.99 × 10⁻⁶ µW.</p>
    <Q t="Checklist">Is it a power ratio? 10 log. Is it a distance ratio? 20 log. Is the answer an absolute level? dBm, so convert to mW first. Is the answer going the right direction (closer = stronger)?</Q>
  </>
)

export const workNotes = () => (
  <>
    <h3>How to attack any path-loss question</h3>
    <p>Almost every numerical question in this part of the course is one of four types. Learn to recognise the type from the words and units, and the method follows.</p>
    <ul>
      <li><strong>Type A. “What power at the new distance?”</strong> The answer is in µW or mW. Use P₂ = P₁(d₁/d₂)².</li>
      <li><strong>Type B. “What is the change in dB?”</strong> The answer is a number of dB. Use ΔP = 20 log₁₀(d₁/d₂); the sign tells you gain or loss.</li>
      <li><strong>Type C. “What level in dBm at the new distance?”</strong> Use P₂ = P₁ − 20 log₁₀(d₂/d₁) with P₁ in dBm.</li>
      <li><strong>Type D. “Convert the units.”</strong> µW to mW (÷ 1000) then dBm = 10 log₁₀ P(mW); or dBm to mW with 10^(dBm/10).</li>
    </ul>
    <h3>The layout that earns marks</h3>
    <p>Write the solution in five lines: <strong>Given</strong>, <strong>Formula</strong>, <strong>Substitute</strong>, <strong>Simplify</strong>, <strong>Final answer with units</strong>. Examiners give method marks for each, so a clear layout protects you from a small arithmetic slip.</p>
    <h3>Common mistakes</h3>
    <ul>
      <li>Putting the distances the wrong way round. Do the direction check: closer must give more power.</li>
      <li>Using 20 log on a power ratio, or 10 log on a distance ratio.</li>
      <li>Taking the log of a number in µW. Convert to mW first.</li>
      <li>Forgetting that dB differences add: a 3 dB gain followed by a 6 dB loss is a net 3 dB loss.</li>
    </ul>
    <p>Work through the lecture problems above until you can reproduce the working without looking, then use the fresh-number drills, which change the values every time you press “New numbers”.</p>
  </>
)
