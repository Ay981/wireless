# Wireless: Chapters 1–3, interactive

An interactive, exam-focused study site for **Chapters 1–3** of *Wireless Communication and Mobile Computing* (CoSc 4111), the material covered by the mid exam. It assumes no prior knowledge and explains every idea three ways:

1. **An animated scene** you step through (←/→), replay (R) and pause (Space).
2. **Full written notes**: textbook-style prose with the reasoning behind each formula.
3. **Practice**: sliders and labs to play with, worked examples, and exercises with hints, full solutions, and numbers that re-roll.

67 lessons, organised by the official course outline:

| Chapter | Module | Covers |
|---|---|---|
| 1 Introduction | The big picture | Why wireless matters, the communication model, a short history, wireless vs mobile, mobile / ubiquitous / pervasive computing, Schiller’s five-layer reference model |
| | Services & applications | Voice/data/multimedia demands, bearer / tele / supplementary services, application families, textbook scenarios and location-dependent services, difficulties |
| 2 Mobile computing | Fundamentals | Definition, three components, four characteristics, 2-tier / 3-tier / N-tier architecture and middleware, device classes and limitations, Android, iOS and older mobile OSs |
| | Issues, technologies & applications | Wireless, mobility and portability challenges with their fixes (incl. disconnected operation), the technology ladder from NFC to satellite, applications by sector |
| 3 Wireless network principles | Signals, media & spectrum | Signals, guided and unguided media, `f = 300/λ`, frequency vs bandwidth, the spectrum, ITU regions, WRC, licensed vs ISM bands |
| | Antennas & propagation | Antennas, antenna length, propagation mechanisms, `1/d²`, decibels and dBm, path loss, three ranges, path-loss exponent, delay spread and ISI, fading, Doppler |
| | Multiplexing & spread spectrum | SDM, FDM, TDM, CDM with guard spaces; DSSS (chips, spreading factor, Barker code) and FHSS (slow/fast hopping) |
| | Modulation | Carrier equation, AM, FM, PM, ASK, FSK, BPSK, QPSK, 8-PSK, QAM, bits per symbol, DPSK, GMSK, OFDM and the 802.11a rate formula |
| | Medium access control | SDMA/FDMA/TDMA/CDMA/OFDMA, hidden / exposed / near-far terminals, fixed TDM, Aloha and slotted Aloha, CSMA, DAMA, PRMA, reservation TDMA, MACA, polling, ISMA, CDMA codes and Schiller’s worked example |
| | Cellular in practice (Lecture 1) | GSM 900, FDMA/TDMA arithmetic, EDGE and the CDMA family, cell reuse `D = R√3N`, 1G→5G |
| | Classifying wireless networks | WBAN → WWAN by coverage; infrastructure vs ad hoc (MANET, mesh, WSN, VANET); mobility, topology, spectrum |
| Exam | Mid-exam lab | Outline-to-lesson blueprint with progress, a compare-and-contrast cheat sheet, a 28-question short-answer bank with model answers, and a mock mid exam drawn from a 40-question bank |
| | Lecture 1 exam drills | The ten Lecture 1 exam questions, an unseen calculation drill, a final mixed quiz and formula checklist |

It also has a searchable lesson index (`Ctrl K`), a formula sheet, progress tracking (stored in your browser only), and **works offline** once loaded (installable as an app).

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
npm run preview  # serve the production build (offline/PWA testing)
```

Stack: Vite, React 18, TypeScript, KaTeX. No backend, no tracking, no network calls at runtime.

## Project layout

```
src/
  ui/stage.tsx        isometric scene primitives (blocks, pills, links, packets, rings, icons)
  ui/scenes.tsx       higher-level scene helpers (protocol stack, hub, timing lanes, frame fields, ranges)
  ui/LessonPage.tsx   stage + stepper + narrated side panel
  ui/kit.tsx          lesson layout, quizzes (MCQ, numeric, re-rolling generators)
  lessons/index.ts    chapters and modules: the order of the course
  lessons/*.tsx       the lessons (scene, steps, practice)
  notes/*.tsx         the long-form written notes for each lesson
```

To add a lesson, create a `LessonDef` (see any file in `src/lessons`), set its `Notes`, and add it to a module in `src/lessons/index.ts`. Each module belongs to a chapter of the course outline.

`src/lessons/ch4a-wlan.tsx` holds eight IEEE 802.11 lessons for Chapter 4. They are not linked into the site yet, because the mid exam covers Chapters 1–3; adding a Chapter 4 module in `index.ts` publishes them.

## Content and credits

The lessons are an original rewrite and extension, written from the official course outline and lecture topics of **CoSc 4111, Department of Computer Science, Addis Ababa University**, and the course textbooks and references: *Jochen Schiller, Mobile Communications, 2nd ed.*; *Raj Kamal, Mobile Computing, Oxford University Press*; *Theodore S. Rappaport, Wireless Communications, 2nd ed.*. No lecture slides, images or textbook text are copied. Where the slides gave only an overview the explanations follow standard textbook definitions, and the lessons say which book they follow. Where the slides contained an inconsistency, the lesson points it out (for example the EHF wavelength range).

This is a student study aid, not an official course resource. Always check formulas and conventions against your own lecturer's notes; exam papers may use slightly different mapping tables (for example Gray-code tables for QAM).

## Contributing

Corrections and new lessons are welcome. Open an issue or a pull request. If you spot a wrong number, please include the source you checked it against.

## License

[MIT](./LICENSE) for the code and the original written content.
