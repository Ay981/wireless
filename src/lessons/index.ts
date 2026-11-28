import type React from 'react'
import type { LessonDef } from '../ui/stage'
import { A } from './a-bigpicture'
import { B } from './b-signals'
import { C } from './c-propagation'
import { D } from './d-modulation'
import { E } from './e-cellular'
import { F, G } from './fg-services-exam'
import * as NF from '../notes/fg'
import * as NE from '../notes/e'
import * as ND from '../notes/d'
import * as NC from '../notes/c'
import * as NA from '../notes/a'
import * as NB from '../notes/b'

export interface Module { id: string; title: string; tone: string; blurb: string; lessons: LessonDef[] }

export const MODULES: Module[] = [
  { id: 'a', title: 'The big picture', tone: 'sand', blurb: 'Why wireless matters, the five-box communication model, wireless vs mobile.', lessons: A },
  { id: 'b', title: 'Signals & media', tone: 'blue', blurb: 'Signals, guided media, the f = 300/λ master formula, frequency vs bandwidth, the spectrum.', lessons: B },
  { id: 'c', title: 'Antennas & propagation', tone: 'green', blurb: 'Antennas, why baseband can’t radiate, five propagation behaviours, 1/d², decibels, path-loss drills.', lessons: C },
  { id: 'd', title: 'Modulation', tone: 'orange', blurb: 'Carrier equation, AM, FM, PM, ASK, FSK, BPSK, QPSK, 8-PSK, QAM, bits per symbol.', lessons: D },
  { id: 'e', title: 'Sharing & cellular', tone: 'teal', blurb: 'Multiple access, GSM 900 numbers, FDMA/TDMA arithmetic, cell reuse D = R√3N, 1G → 5G.', lessons: E },
  { id: 'f', title: 'Services & applications', tone: 'rose', blurb: 'Voice, data and multimedia demands; seven application families; difficulties and technologies.', lessons: F },
  { id: 'g', title: 'Exam lab', tone: 'slate', blurb: 'The ten exam questions, an unseen drill, formula checklist and a final mixed quiz.', lessons: G },
]
export const ALL: LessonDef[] = MODULES.flatMap((m) => m.lessons)

const NOTES: Record<string, () => React.ReactNode> = {
  why: NA.whyNotes, 'comm-model': NA.modelNotes, 'wireless-vs-mobile': NA.wvmNotes, 'mobile-ubiquitous-pervasive': NA.ubiNotes,
  antenna: NC.antennaNotes, 'antenna-length': NC.antlenNotes, propagation: NC.propNotes, 'propagation-hard': NC.hardNotes, 'inverse-square': NC.islNotes, 'relative-power': NC.relpNotes, decibels: NC.dbNotes, 'pathloss-workshop': NC.workNotes,
  carrier: ND.carrierNotes, am: ND.amNotes, fm: ND.fmNotes, pm: ND.pmNotes, 'digital-modulation': ND.digiNotes, ask: ND.askNotes, fsk: ND.fskNotes, bpsk: ND.bpskNotes, qpsk: ND.qpskNotes, '8psk': ND.psk8Notes, qam: ND.qamNotes, 'bits-per-symbol': ND.bitrateNotes,
  'multiple-access': NE.accessNotes, gsm900: NE.gsmNotes, 'gsm-arithmetic': NE.gsmArithNotes, 'access-systems': NE.familyNotes, 'cellular-reuse': NE.cellNotes, generations: NE.gensNotes,
  services: NF.servicesNotes, applications: NF.appsNotes, difficulties: NF.diffNotes, 'exam-questions': NF.examQNotes, 'unseen-drill': NF.drillNotes, 'wrap-up': NF.wrapNotes,
  signal: NB.signalNotes, guided: NB.guidedNotes, unguided: NB.unguidedNotes, 'freq-bandwidth': NB.fbNotes, spectrum: NB.spectrumNotes,
}
ALL.forEach((l) => { if (NOTES[l.id]) l.Notes = NOTES[l.id] })
