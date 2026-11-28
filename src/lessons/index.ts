import type React from 'react'
import type { LessonDef } from '../ui/stage'
import { A } from './a-bigpicture'
import { B } from './b-signals'
import { C } from './c-propagation'
import { D } from './d-modulation'
import { E } from './e-cellular'
import { F, G } from './fg-services-exam'
import { A_EXTRA, F_EXTRA } from './ch1-extra'
import { CH2A } from './ch2a-mobile'
import { CH2B } from './ch2b-mobile'
import { CH3X } from './ch3a-extra'
import { CH3MAC, CH3NET } from './ch3b-mac'
import { MID } from './mid-exam'
import * as NF from '../notes/fg'
import * as NE from '../notes/e'
import * as ND from '../notes/d'
import * as NC from '../notes/c'
import * as NA from '../notes/a'
import * as NB from '../notes/b'

/** One chapter of the course outline. `n = 0` is the exam lab. */
export interface Chapter { n: number; title: string; outline: string }
export interface Module { id: string; chapter: number; title: string; tone: string; blurb: string; lessons: LessonDef[] }

export const CHAPTERS: Chapter[] = [
  { n: 1, title: 'Introduction', outline: '1.1 Wireless communication & mobile computing · 1.2 Types of services · 1.3 Wireless vs mobile · 1.4 Applications' },
  { n: 2, title: 'Mobile computing', outline: '2.1 Fundamentals · 2.2 Devices & mobile OS · 2.3 Issues & challenges · 2.4 Technologies · 2.5 Applications' },
  { n: 3, title: 'Wireless network principles', outline: '3.1 Basics · 3.2 Frequency allocation · 3.3 Antennas · 3.4 Propagation · 3.5 Multiplexing · 3.6 Modulation · 3.7 MAC · 3.8 Classifications' },
  { n: 0, title: 'Mid-exam lab', outline: 'Blueprint, comparison tables, question bank, mock exam' },
]

const byId = (list: LessonDef[], id: string) => { const l = list.find((x) => x.id === id); if (!l) throw new Error('missing lesson ' + id); return l }

export const MODULES: Module[] = [
  // Chapter 1
  { id: 'a', chapter: 1, title: 'The big picture', tone: 'sand', blurb: 'Why wireless matters, the communication model, history, wireless vs mobile, the five-layer reference model.', lessons: [A[0], A[1], A_EXTRA.history, A[2], A[3], A_EXTRA.refModel] },
  { id: 'f', chapter: 1, title: 'Services & applications', tone: 'rose', blurb: 'Voice/data/multimedia, bearer/tele/supplementary services, applications, location-dependent services, difficulties.', lessons: [F[0], F_EXTRA.serviceTypes, F[1], F_EXTRA.appScen, F[2]] },
  // Chapter 2
  { id: 'm1', chapter: 2, title: 'Mobile computing fundamentals', tone: 'violet', blurb: 'Definition, three components, four characteristics, tiered architecture, devices, Android and iOS.', lessons: CH2A },
  { id: 'm2', chapter: 2, title: 'Issues, technologies & applications', tone: 'orange', blurb: 'Wireless, mobility and portability challenges with their fixes; the technology ladder; applications by sector.', lessons: CH2B },
  // Chapter 3
  { id: 'b', chapter: 3, title: 'Signals, media & spectrum', tone: 'blue', blurb: 'Signals, guided and unguided media, f = 300/λ, frequency vs bandwidth, the spectrum, ITU regions and licensing.', lessons: [...B, CH3X.regulation] },
  { id: 'c', chapter: 3, title: 'Antennas & propagation', tone: 'green', blurb: 'Antennas, antenna length, propagation mechanisms, 1/d², decibels, path loss, ranges, delay spread, fading, Doppler.', lessons: [...C, CH3X.rangesFading] },
  { id: 'x', chapter: 3, title: 'Multiplexing & spread spectrum', tone: 'violet', blurb: 'SDM, FDM, TDM, CDM with guard spaces; DSSS chips and FHSS hops.', lessons: [CH3X.multiplexing, CH3X.spread] },
  { id: 'd', chapter: 3, title: 'Modulation', tone: 'orange', blurb: 'Carrier equation, AM, FM, PM, ASK, FSK, BPSK, QPSK, 8-PSK, QAM, bits per symbol, DPSK, GMSK, OFDM.', lessons: [...D, CH3X.advMod] },
  { id: 'mac', chapter: 3, title: 'Medium access control', tone: 'rose', blurb: 'SDMA/FDMA/TDMA/CDMA, hidden and exposed terminals, Aloha, CSMA, reservations, MACA, polling, CDMA codes.', lessons: [byId(E, 'multiple-access'), CH3MAC.macWhy, CH3MAC.aloha, CH3MAC.reservation, CH3MAC.cdma] },
  { id: 'e', chapter: 3, title: 'Cellular in practice (Lecture 1)', tone: 'teal', blurb: 'GSM 900 numbers, FDMA/TDMA arithmetic, EDGE and the CDMA family, cell reuse D = R√3N, 1G → 5G.', lessons: [byId(E, 'gsm900'), byId(E, 'gsm-arithmetic'), byId(E, 'access-systems'), byId(E, 'cellular-reuse'), byId(E, 'generations')] },
  { id: 'n', chapter: 3, title: 'Classifying wireless networks', tone: 'olive', blurb: 'WBAN to WWAN by coverage; infrastructure vs ad hoc; mobility, topology and spectrum.', lessons: CH3NET },
  // Exam lab
  { id: 'mid', chapter: 0, title: 'Mid-exam lab (Ch 1–3)', tone: 'slate', blurb: 'Outline-to-lesson blueprint, compare-and-contrast cheat sheet, 28-question bank with model answers, mock exam.', lessons: MID },
  { id: 'g', chapter: 0, title: 'Lecture 1 exam drills', tone: 'olive', blurb: 'The ten Lecture-1 exam questions, an unseen calculation drill, formula checklist and a mixed quiz.', lessons: G },
]
MODULES.forEach((m) => m.lessons.forEach((l) => { l.module = m.title }))
export const ALL: LessonDef[] = MODULES.flatMap((m) => m.lessons)
export const chapterOf = (m: Module) => CHAPTERS.find((c) => c.n === m.chapter)!

const NOTES: Record<string, () => React.ReactNode> = {
  why: NA.whyNotes, 'comm-model': NA.modelNotes, 'wireless-vs-mobile': NA.wvmNotes, 'mobile-ubiquitous-pervasive': NA.ubiNotes,
  antenna: NC.antennaNotes, 'antenna-length': NC.antlenNotes, propagation: NC.propNotes, 'propagation-hard': NC.hardNotes, 'inverse-square': NC.islNotes, 'relative-power': NC.relpNotes, decibels: NC.dbNotes, 'pathloss-workshop': NC.workNotes,
  carrier: ND.carrierNotes, am: ND.amNotes, fm: ND.fmNotes, pm: ND.pmNotes, 'digital-modulation': ND.digiNotes, ask: ND.askNotes, fsk: ND.fskNotes, bpsk: ND.bpskNotes, qpsk: ND.qpskNotes, '8psk': ND.psk8Notes, qam: ND.qamNotes, 'bits-per-symbol': ND.bitrateNotes,
  'multiple-access': NE.accessNotes, gsm900: NE.gsmNotes, 'gsm-arithmetic': NE.gsmArithNotes, 'access-systems': NE.familyNotes, 'cellular-reuse': NE.cellNotes, generations: NE.gensNotes,
  services: NF.servicesNotes, applications: NF.appsNotes, difficulties: NF.diffNotes, 'exam-questions': NF.examQNotes, 'unseen-drill': NF.drillNotes, 'wrap-up': NF.wrapNotes,
  signal: NB.signalNotes, guided: NB.guidedNotes, unguided: NB.unguidedNotes, 'freq-bandwidth': NB.fbNotes, spectrum: NB.spectrumNotes,
}
ALL.forEach((l) => { if (!l.Notes && NOTES[l.id]) l.Notes = NOTES[l.id] })
