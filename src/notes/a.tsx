import { Eq, Q, M } from './util'

export const whyNotes = () => (
  <>
    <h3>The problem wireless solves</h3>
    <p>For most of the history of computing, a computer meant a box on a desk, and a network meant a cable running from that box to a wall socket. The cable did two jobs: it carried the information, and it pinned the computer to one place. If you wanted to move, you unplugged, carried the machine somewhere else, and plugged in again.</p>
    <p>Wireless communication removes the cable as the carrier of information. Instead of electrons in copper or light in glass, the information travels as <strong>electromagnetic waves through the air</strong>. Once the cable is gone, the second job disappears too: a device no longer has to stay in one place. That is the seed of <strong>mobile computing</strong>, which is the ability to access, process and use information while you are moving and still reachable.</p>
    <Q>Wireless is about <em>how</em> the bits travel (through the air). Mobile is about <em>who</em> is travelling (the user or the device). The next few lessons make that distinction precise because the exam tests it every year.</Q>
    <h3>The six benefits, explained</h3>
    <ol>
      <li><strong>Mobility and flexibility.</strong> You can reach voice, data and applications anywhere and at any time. A taxi passenger streaming music and a nurse reading a patient record on a tablet are both using this benefit.</li>
      <li><strong>Wide coverage.</strong> A single cell tower can serve a radius of several kilometres, and a satellite can serve a whole continent. Cellular networks, Wi-Fi hotspots and satellites all extend reach to places a cable never could: mountains, ships, remote villages.</li>
      <li><strong>Convenience and productivity.</strong> Real-time communication, remote work, and access to cloud applications from any device. Productivity rises because work is no longer tied to an office desk.</li>
      <li><strong>Cost efficiency.</strong> Digging trenches and laying cable to every building is expensive. A radio network reaches many users from a few sites, and adding capacity often means adding a tower or an access point, not thousands of cables. The deployment is cost-effective and scalable.</li>
      <li><strong>Support for modern applications.</strong> Mobile computing, the Internet of Things (IoT), multimedia, chat, e-commerce and e-government assume that the thing you are using is connected wirelessly.</li>
      <li><strong>Rapid technological advances.</strong> 4G, 5G, Wi-Fi 6/7 and satellite keep improving speed and lowering delay, so new services keep becoming possible.</li>
    </ol>
    <h3>What “wireless” does NOT promise</h3>
    <p>It is tempting to think of wireless as strictly better than wires. It is not. The radio channel is shared, noisy and changes from moment to moment. Walls absorb signals, other devices interfere, batteries run down. The rest of this course is largely about the techniques engineers invented to cope with those problems: choosing frequencies, building antennas, modulating signals, sharing the medium among many users, and reusing frequencies across cells.</p>
    <h3>Why a computer scientist should care</h3>
    <p>The lecture lists career paths: wireless/telecom engineer, RF engineer, network engineer, mobile application developer, IoT engineer, 5G / cloud / edge engineer, cybersecurity specialist, and lecturer or researcher. The common thread is that a CS background fits well because this field blends networking, programming, operating systems and data communication. Even if you never design a radio, you will write software that runs on devices whose behaviour is shaped by the topics in this chapter, such as latency, intermittent connectivity and battery use.</p>
  </>
)

export const modelNotes = () => (
  <>
    <h3>One model for every system</h3>
    <p>Whether it is a letter in the post, a landline call or a 5G video stream, communication always has the same five parts. Seeing them clearly lets you analyse any new technology by asking <em>which box does this change?</em></p>
    <ol>
      <li><strong>Information source.</strong> Generates the information to be communicated: speech, text, sensor readings, an image, a video.</li>
      <li><strong>Transmitter.</strong> Converts the information into a signal suitable for the channel. This usually means converting it to an electrical form, digitising it if needed, encoding it, and <strong>modulating</strong> it onto a carrier wave.</li>
      <li><strong>Channel (transmission medium).</strong> The path the signal takes: copper cable, optical fibre, or the air. The channel is where bad things happen: <strong>noise</strong> adds unwanted energy, <strong>attenuation</strong> makes the signal weaker with distance, and <strong>interference</strong> from other signals corrupts it.</li>
      <li><strong>Receiver.</strong> Picks up the weakened, noisy signal and recovers the original: filtering, <strong>demodulating</strong> and decoding.</li>
      <li><strong>Destination.</strong> The intended recipient: a person, a device, or an application.</li>
    </ol>
    <h3>Walking a phone call through the model</h3>
    <p>Your voice makes air pressure vary, which is an <strong>acoustic signal</strong>. The microphone converts it into an electrical signal. The phone digitises, encodes and modulates it into a radio signal and transmits it (transmitter). The radio wave crosses the air to a cell tower and then travels through the cellular network (channel). At the other end the receiving phone demodulates and decodes the radio signal, turns it back into an electrical signal (receiver), and the speaker converts that into sound the listener hears (destination).</p>
    <Q>Notice the signal changes <em>form</em> at each box: acoustic → electrical → radio → electrical → acoustic. Communication is a chain of conversions, and every conversion is a chance for error.</Q>
    <h3>Three ideas hidden in the model</h3>
    <ul>
      <li><strong>The medium can be copper, fibre or radio.</strong> The model does not care. That is why the same ideas apply to wired and wireless systems.</li>
      <li><strong>Signals can be analog or digital.</strong> The transmitter adapts whichever kind it has to suit the channel.</li>
      <li><strong>Standards and protocols make devices compatible.</strong> Both ends must agree in advance on frequencies, modulation, coding and formats. Without agreed standards, a phone from one maker could not talk to a tower from another.</li>
    </ul>
    <h3>One-way and two-way</h3>
    <p>The diagram shows one direction. A real link can be one-way (broadcast radio) or two-way. A normal cellular voice call is <strong>full-duplex</strong>: both people can talk and listen at the same time, so there are really two such chains running in opposite directions.</p>
  </>
)

export const wvmNotes = () => (
  <>
    <h3>Two questions, not one</h3>
    <p>Students often treat “wireless” and “mobile” as the same word. They answer two different questions about a system:</p>
    <ul>
      <li><strong>Is there a physical cable between the ends?</strong> If not, the system is <strong>wireless</strong>. This is a statement about the <em>transmission medium</em>: radio waves, microwaves or infrared through free space.</li>
      <li><strong>Does an endpoint move while it is in use?</strong> If yes, the system supports <strong>mobility</strong>. This is a statement about the <em>endpoint</em> (a user, a device or a router) changing location and still staying reachable.</li>
    </ul>
    <p>Because the answers are independent, there are four combinations. Memorise one example of each.</p>
    <Q t="The four combinations">Wired + fixed: a desktop on Ethernet in a lab. Wireless + fixed: a microwave link between two buildings. Wired + mobile: a laptop carried to a meeting room and plugged in there. Wireless + mobile: a smartphone on a call in a moving car.</Q>
    <h3>Wireless but not mobile</h3>
    <p>Two buildings joined by a microwave dish link use radio, so the link is wireless. Neither end ever moves, so nothing about location changes. The engineering problems are purely about the radio channel: fading, interference, sharing spectrum. There is no handoff and no moving IP address.</p>
    <h3>Mobile but not wireless</h3>
    <p>Carry a laptop to another room and plug it into a socket there. The endpoint has moved, so the network must cope with a new point of attachment: a different switch port, perhaps a different IP address, new routing. The last hop is a clean, guided cable, so there is no wireless fading to worry about. This is a <em>mobility</em> problem without any <em>wireless</em> problem.</p>
    <h3>Wireless and mobile</h3>
    <p>A handset moving through a city has both sets of problems at once. It is using an unpredictable radio channel, and it keeps changing which base station it is attached to. Two key operations appear:</p>
    <ul>
      <li><strong>Handover (handoff):</strong> an ongoing call or session is transferred from one base station to the next as the user moves between cells, without being dropped.</li>
      <li><strong>Roaming:</strong> using service while in another network area (for example another operator’s network or country).</li>
      <li><strong>Location management:</strong> the network keeps track of where each user currently is so incoming calls can find them.</li>
    </ul>
    <h3>How this shapes the whole course</h3>
    <p>The distinction is a map of the syllabus. Problems caused by the <strong>wireless medium</strong> (modulation, multiple access, WLAN/WPAN standards) are handled in Chapters 3 to 5. Problems caused by <strong>movement</strong> (handoff, Mobile IP, location management) are handled in Chapters 5 and 6. Chapter 7 covers security, because an open radio medium is easy to eavesdrop on and easy to impersonate on.</p>
    <h3>The model answer to memorise</h3>
    <p>“Wireless communication concerns <em>how</em> information is transmitted (without a physical cable, using electromagnetic waves). Mobility concerns <em>whether</em> connectivity and services remain accessible as the user or device changes location.” Add one example each and the contrast with a fixed wireless link.</p>
    <h3>Common traps</h3>
    <ul>
      <li>“Wireless always means mobile.” False: a fixed microwave link is wireless but not mobile.</li>
      <li>“Mobile only means phone calls.” False: mobile services include apps, data, sensors and connected vehicles.</li>
      <li>“A moving laptop on Wi-Fi is just wireless.” It is both, because the laptop moves and radio is the medium.</li>
    </ul>
  </>
)

export const ubiNotes = () => (
  <>
    <h3>Three steps outward</h3>
    <p>Imagine computing spreading out from the desktop in three stages. Each stage is a bigger idea than the last.</p>
    <p><strong>Mobile computing</strong> means computation on a mobile device, together with distributed servers that connect and synchronise with it using mobile protocols. Think of a phone with an app that fetches its data from a server in the cloud. The mobile device is a small portable radio using centrally held software and data. Typical examples are smartphones and tablets, mobile apps, internet access and cloud services, and tethering (using your phone as a hotspot).</p>
    <p><strong>Ubiquitous computing</strong> means computing devices blended into everyday objects so that the environment itself becomes computational. You do not “use a computer”; the lights, the thermostat, the car and the wristband simply work. Examples are smart-home devices, wearables, connected cars, smart buildings and cities, and Internet-of-Things devices.</p>
    <p><strong>Pervasive computing</strong> goes further: information and communication technology used <em>everywhere, by everyone, at all times</em>. Toys, cars, homes and factories contain embedded processors, sensors, actuators and displays. Pervasive systems are often invisible or built into everyday objects, and they are context-aware: they adapt to where you are and what you are doing.</p>
    <Q>A quick memory trick: <strong>Mobile</strong> = the device moves with you. <strong>Ubiquitous</strong> = the computers are in the things around you. <strong>Pervasive</strong> = computing is everywhere, for everyone, all the time, often unseen.</Q>
    <h3>How to answer an exam question</h3>
    <p>The lecture’s instruction is to define all three and <em>not treat them as synonyms</em>. A safe structure is: one-line definition, one example, one sentence of scope. For instance, “Pervasive computing is the broadest of the three; ICT used everywhere, by everyone, at all times, often invisibly, such as sensors and actuators embedded in factories and homes.”</p>
  </>
)
