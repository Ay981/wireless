# Wireless: Chapter 1, interactive

An interactive, exam-focused study site for **Chapter 1** of *Wireless Communication and Mobile Computing* (CoSc 4111). It assumes no prior knowledge and explains every idea three ways:

1. **An animated scene** you step through (←/→), replay (R) and pause (Space).
2. **Full written notes**: textbook-style prose with the reasoning behind each formula.
3. **Practice**: sliders and labs to play with, worked examples, and exercises with hints, full solutions, and numbers that re-roll.

41 lessons in 7 modules:

| Module | Covers |
|---|---|
| The big picture | Why wireless matters, the five-box communication model, wireless vs mobile, mobile / ubiquitous / pervasive computing |
| Signals & media | Signals, guided media, unguided media and `f = 300/λ`, frequency vs bandwidth, the spectrum |
| Antennas & propagation | Antennas, antenna length, propagation mechanisms, multipath, `1/d²`, relative power, decibels and dBm, a path-loss workshop |
| Modulation | Carrier equation, AM, FM, PM, ASK, FSK, BPSK, QPSK, 8-PSK, QAM, bits per symbol |
| Sharing & cellular | SDMA/FDMA/TDMA/CDMA/OFDMA, GSM 900, GSM arithmetic, EDGE and the CDMA family, cell reuse `D = R√3N`, 1G→5G |
| Services & applications | Voice/data/multimedia demands, seven application families, difficulties and technologies |
| Exam lab | The ten exam questions, an unseen drill, a final mixed quiz and formula checklist |

It also has a searchable formula sheet (`Ctrl K` for search), light/dark themes, progress tracking (stored in your browser only), and **works offline** once loaded (installable as an app).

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
  ui/LessonPage.tsx   stage + stepper + narrated side panel
  ui/kit.tsx          lesson layout, quizzes (MCQ, numeric, re-rolling generators)
  lessons/*.tsx       the lessons (scene, steps, practice) grouped by module
  notes/*.tsx         the long-form written notes for each lesson
```

To add a lesson, create a `LessonDef` (see any file in `src/lessons`), add it to a module in `src/lessons/index.ts`, and add its notes component to the `NOTES` map there.

## Content and credits

The lessons are an original rewrite and extension, written from the lecture topics of **CoSc 4111, Department of Computer Science, Addis Ababa University** (Lecture 1), with the textbook reference *Raj Kamal, Mobile Computing, 3rd ed., Oxford University Press, 2019*. No lecture slides, images or textbook text are copied. Where the slides gave only an overview (for example the multiple-access methods) the explanations follow standard textbook definitions, and the lessons say so. Where the slides contained an inconsistency, the lesson points it out (for example the EHF wavelength range).

This is a student study aid, not an official course resource. Always check formulas and conventions against your own lecturer's notes; exam papers may use slightly different mapping tables (for example Gray-code tables for QAM).

## Contributing

Corrections and new lessons are welcome. Open an issue or a pull request. If you spot a wrong number, please include the source you checked it against.

## License

[MIT](./LICENSE) for the code and the original written content.
