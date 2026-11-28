import type { ReactNode } from 'react'

/* ---------- types ---------- */
export type Tag = 'problem' | 'idea' | 'technique' | 'solution' | 'formula' | 'exam' | 'demo'
export interface StepDef {
  title: string
  tag: Tag
  body: ReactNode
  changed?: string[]
  vals?: (string | null)[]
}
export interface SceneCtx { step: number; t: number; st: number }
export interface Chip { label: string; icon?: string }
export interface Legend { color: string; label: string }
export interface LessonDef {
  id: string
  module: string
  title: string
  lede: string
  minutes: number
  level: 'Beginner' | 'Core' | 'Exam'
  chips?: Chip[]
  steps: StepDef[]
  scene: (c: SceneCtx) => ReactNode
  legend?: Legend[]
  learn: string[]
  formulas?: { label: string; tex: string }[]
  terms?: [string, string][]
  Notes?: () => ReactNode
  Extras?: () => ReactNode
}

/* ---------- palette ---------- */
export type Tone = 'orange' | 'green' | 'blue' | 'yellow' | 'purple' | 'slab' | 'rose' | 'teal'
export const TONE_HEX: Record<Tone, string> = {
  orange: '#e8834d', green: '#4fae5a', blue: '#2f86ce', yellow: '#e3ae3c', purple: '#7c63d0', slab: '#a69d91', rose: '#d9577a', teal: '#2a9d8f',
}

/* ---------- defs ---------- */
const GRAD: [Tone, string, string, string, string][] = [
  ['orange', '#fee6cc', '#fcd4ad', '#f9c697', '#f3b47f'],
  ['green', '#e2f2d7', '#d1e9c2', '#c3e1b2', '#b3d79f'],
  ['blue', '#dfebf9', '#cde0f5', '#bcd3ef', '#a9c5e8'],
  ['yellow', '#fff3d6', '#fee7b8', '#fcdb9c', '#f6cd82'],
  ['purple', '#f2eaf9', '#e6dbf4', '#d9cbef', '#cbbae6'],
  ['slab', '#f7f0e7', '#f0e7dc', '#ece2d5', '#e3d7c8'],
  ['rose', '#fde3e8', '#f8cbd5', '#f2b8c5', '#e9a0b1'],
  ['teal', '#d9f1ee', '#bfe6e1', '#add9d3', '#97cbc4'],
]
export function SceneDefs() {
  return (
    <defs>
      {GRAD.map(([n, t1, t2, s1, s2]) => (
        <g key={n}>
          <linearGradient id={`g-${n}-top`} x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stopColor={t1} /><stop offset="1" stopColor={t2} /></linearGradient>
          <linearGradient id={`g-${n}-side`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={s1} /><stop offset="1" stopColor={s2} /></linearGradient>
        </g>
      ))}
      <filter id="blur-sm" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2" /></filter>
      <filter id="blur-lg" x="-30%" y="-30%" width="160%" height="170%"><feGaussianBlur stdDeviation="6" /></filter>
      <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1.5 L8.5 5 L1 8.5" fill="none" stroke="#211e1b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></marker>
      <marker id="arrow-o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1.5 L8.5 5 L1 8.5" fill="none" stroke="#d0683a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></marker>
      <marker id="arrow-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1.5 L8.5 5 L1 8.5" fill="none" stroke="#2f8a43" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></marker>
      <pattern id="iso-grid" width="64" height="32" patternUnits="userSpaceOnUse">
        <path d="M0 0 L64 32 M0 32 L64 0" stroke="var(--grid-line)" strokeWidth="1" fill="none" />
      </pattern>
      <radialGradient id="grid-fade" gradientUnits="userSpaceOnUse" cx="0" cy="20" r="330" gradientTransform="translate(0 20) scale(1 .6) translate(0 -20)">
        <stop offset="0" stopColor="#fff" /><stop offset=".42" stopColor="#fff" stopOpacity=".92" /><stop offset=".78" stopColor="#fff" stopOpacity=".35" /><stop offset="1" stopColor="#fff" stopOpacity="0" />
      </radialGradient>
      <mask id="grid-mask" maskUnits="userSpaceOnUse" x="-2000" y="-2000" width="4000" height="4000"><rect x="-2000" y="-2000" width="4000" height="4000" fill="url(#grid-fade)" /></mask>
    </defs>
  )
}
export function IsoGrid() {
  return <rect x="-2000" y="-2000" width="4000" height="4000" fill="url(#iso-grid)" mask="url(#grid-mask)" />
}

/* ---------- icons (24px, stroke) ---------- */
const ICONS: Record<string, ReactNode> = {
  tower: <><path d="M12 8v13M8 21l4-13 4 13M9.5 15h5" /><circle cx="12" cy="6" r="1.6" /><path d="M7.5 3.5a6 6 0 0 0 0 5M16.5 3.5a6 6 0 0 1 0 5" /></>,
  phone: <><rect x="7" y="2.5" width="10" height="19" rx="2.2" /><path d="M11 18.6h2" /></>,
  laptop: <><rect x="4.5" y="5" width="15" height="10.5" rx="1.6" /><path d="M2.5 19h19" /></>,
  wave: <path d="M2 12c2-6 4-6 6 0s4 6 6 0 4-6 6 0" />,
  cloud: <path d="M7 18a4.5 4.5 0 1 1 1-8.9A5.5 5.5 0 0 1 18.5 11a3.5 3.5 0 0 1-.5 7z" />,
  server: <><rect x="3.5" y="3.5" width="17" height="7" rx="2" /><rect x="3.5" y="13.5" width="17" height="7" rx="2" /><path d="M7 7h.01M7 17h.01" /></>,
  db: <><ellipse cx="12" cy="5.5" rx="7.5" ry="3" /><path d="M4.5 5.5v13c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-13M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4.5 21c.8-4 3.7-6 7.5-6s6.7 2 7.5 6" /></>,
  globe: <><circle cx="12" cy="12" r="9.5" /><path d="M12 2.5a14 14 0 0 0 0 19 14 14 0 0 0 0-19M2.5 12h19" /></>,
  wifi: <><path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.6 16a5 5 0 0 1 6.8 0" /><circle cx="12" cy="19.5" r=".9" /></>,
  sat: <><rect x="9" y="9" width="6" height="6" rx="1" transform="rotate(45 12 12)" /><path d="M4 7l3 3M17 14l3 3M5 4l2 2M17 18l2 2M2 12c0 0 2 .5 3 1.5M19 10.5c1-1 3-1.5 3-1.5" /></>,
  car: <><path d="M3.5 15.5v-3l2-5h11l2 5v3z" /><path d="M3.5 12.5h15" /><circle cx="7.5" cy="16.5" r="1.7" /><circle cx="15.5" cy="16.5" r="1.7" /></>,
  tree: <><path d="M12 21v-5" /><path d="M12 3l-5.5 8h3L6 16h12l-3.5-5h3z" /></>,
  lock: <><rect x="5" y="10.5" width="14" height="10" rx="2" /><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" /></>,
  fibre: <><path d="M3 12h18" /><path d="M3 8.5h18M3 15.5h18" opacity=".5" /><circle cx="12" cy="12" r="2" /></>,
  router: <><rect x="3" y="13.5" width="18" height="6.5" rx="2" /><path d="M7 17h.01M11 17h.01M8 13.5L6 6M16 13.5L18 6" /></>,
  mic: <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" /></>,
  speaker: <><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" /><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" /></>,
  bars: <path d="M5 20v-5M10 20V11M15 20V7M20 20V3" />,
  bolt: <path d="M13 2.5L5 13.5h6l-1 8 8-11h-6z" />,
  cable: <><path d="M3 15c4 0 4-6 8-6s4 6 8 6" /><path d="M2 15h2M20 15h2" /></>,
  clock: <><circle cx="12" cy="12" r="9.5" /><path d="M12 6.5V12l3.5 2" /></>,
  grid: <><rect x="3.5" y="3.5" width="7" height="7" /><rect x="13.5" y="3.5" width="7" height="7" /><rect x="3.5" y="13.5" width="7" height="7" /><rect x="13.5" y="13.5" width="7" height="7" /></>,
  pin: <><path d="M12 21.5s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  heart: <path d="M12 20.5S3.5 15 3.5 9.2A4.7 4.7 0 0 1 12 7a4.7 4.7 0 0 1 8.5 2.2C20.5 15 12 20.5 12 20.5z" />,
  cart: <><path d="M3 4h3l2.4 11h9.7L20.5 8H7" /><circle cx="10" cy="19" r="1.4" /><circle cx="17" cy="19" r="1.4" /></>,
  book: <><path d="M4 4.5A2 2 0 0 1 6 3h13v16H6a2 2 0 0 0-2 2z" /><path d="M4 20.5V4.5" /></>,
  play: <><rect x="3" y="4.5" width="18" height="15" rx="3" /><path d="M10 9l5 3-5 3z" /></>,
  watch: <><rect x="7" y="6.5" width="10" height="11" rx="3" /><path d="M9 6.5l.7-3.5h4.6l.7 3.5M9 17.5l.7 3.5h4.6l.7-3.5" /></>,
  home: <><path d="M3.5 11L12 3.5l8.5 7.5" /><path d="M5.5 9.5V20h13V9.5" /></>,
  eye: <><path d="M2 12s3.7-7 10-7 10 7 10 7-3.7 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>,
  scale: <><path d="M12 4v16M5 20h14M6 8h12" /><path d="M6 8l-3 6a3 3 0 0 0 6 0zM18 8l-3 6a3 3 0 0 0 6 0z" /></>,
  box: <><path d="M12 2.5l9 5v9l-9 5-9-5v-9z" /><path d="M3 7.5l9 5 9-5M12 12.5v9" /></>,
  check: <path d="M4.5 12.5l5 5 10-11" />,
  x: <path d="M5 5l14 14M19 5L5 19" />,
  walk: <><circle cx="13" cy="4.5" r="1.8" /><path d="M13 7.5l-2 5 3.5 3v5M11 12.5L8 14M13 9l3.5 2.5M14.5 15.5L17 20" /></>,
  battery: <><rect x="2.5" y="7.5" width="17" height="9" rx="2" /><path d="M21.5 10.5v3M6 10.5v3" /></>,
  headset: <><path d="M4 14v-2a8 8 0 0 1 16 0v2" /><rect x="3" y="13.5" width="4" height="6" rx="1.5" /><rect x="17" y="13.5" width="4" height="6" rx="1.5" /></>,
  radio: <><rect x="3" y="8" width="18" height="12" rx="2.5" /><path d="M7 8l10-5M8 14h5M16.5 14h.01" /></>,
  film: <><rect x="3" y="3.5" width="18" height="17" rx="2.5" /><path d="M7.5 3.5v17M16.5 3.5v17M3 9h4.5M3 15h4.5M16.5 9H21M16.5 15H21" /></>,
}
export function Ico({ name, x = 0, y = 0, size = 22, stroke = '#1d1b19', sw = 1.9 }: { name: string; x?: number; y?: number; size?: number; stroke?: string; sw?: number }) {
  const s = size / 24
  return (
    <g transform={`translate(${x - size / 2} ${y - size / 2}) scale(${s})`} fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
      {ICONS[name] ?? ICONS.wave}
    </g>
  )
}
export const IconHTML = ({ name, size = 14 }: { name?: string; size?: number }) =>
  name ? (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: 'none' }}>
      {ICONS[name] ?? ICONS.wave}
    </svg>
  ) : null

/* ---------- iso block ---------- */
interface BlockProps {
  x: number; y: number; tone?: Tone; a?: number; h?: number; icon?: string; label?: string; sub?: string
  opacity?: number; pulse?: number; iconSize?: number; labelSize?: number
}
/** Isometric prism. (x,y) = centre of the TOP face; a = half-width of top face (height of top = a/2). */
export function Block({ x, y, tone = 'blue', a = 44, h = 36, icon, label, sub, opacity = 1, pulse = 0, iconSize = 20, labelSize = 11.5 }: BlockProps) {
  const b = a / 2
  const top = `M${x},${y - b} L${x + a},${y} L${x},${y + b} L${x - a},${y} Z`
  const left = `M${x - a},${y} L${x},${y + b} L${x},${y + b + h} L${x - a},${y + h} Z`
  const right = `M${x + a},${y} L${x},${y + b} L${x},${y + b + h} L${x + a},${y + h} Z`
  const all = `M${x},${y - b} L${x + a},${y} L${x + a},${y + h} L${x},${y + b + h} L${x - a},${y + h} L${x - a},${y} Z`
  const sc = 1 + pulse * 0.04
  return (
    <g opacity={opacity} transform={`translate(${x} ${y}) scale(${sc}) translate(${-x} ${-y})`}>
      <path d={all} transform="translate(0 8)" fill="#6b5236" opacity=".22" filter="url(#blur-lg)" />
      <path d={left} fill={`url(#g-${tone}-side)`} />
      <path d={right} fill={`url(#g-${tone}-side)`} />
      <path d={right} fill="#3a2a14" opacity=".08" />
      <path d={top} fill={`url(#g-${tone}-top)`} />
      <path d={`M${x - a + 2},${y} L${x},${y + b - 2} L${x + a - 2},${y}`} fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1.4" strokeLinecap="round" />
      <path d={all} fill="none" stroke="#211e1b" strokeWidth="1.9" strokeLinejoin="round" />
      <path d={`M${x - a},${y} L${x},${y + b} L${x + a},${y} M${x},${y + b} L${x},${y + b + h}`} fill="none" stroke="#211e1b" strokeWidth="1.5" strokeLinejoin="round" />
      {icon && <Ico name={icon} x={x} y={y - (label ? 1 : 0)} size={iconSize} />}
      {label && <text x={x} y={y + b + h / 2 + 4} textAnchor="middle" fontSize={labelSize} fontWeight={800} fill="#211e1b">{label}</text>}
      {sub && <text x={x} y={y + b + h / 2 + 4 + labelSize} textAnchor="middle" fontSize={9.2} fontWeight={600} fill="#211e1b" opacity=".75">{sub}</text>}
    </g>
  )
}

/** Flat floor tile (ellipse-ish rhombus) for "on the ground" zones */
export function Tile({ x, y, a = 60, tone = 'slab', opacity = 1, dashed = false, stroke }: { x: number; y: number; a?: number; tone?: Tone; opacity?: number; dashed?: boolean; stroke?: string }) {
  const b = a / 2
  return <path d={`M${x},${y - b} L${x + a},${y} L${x},${y + b} L${x - a},${y} Z`} fill={`url(#g-${tone}-top)`} stroke={stroke ?? '#211e1b'} strokeWidth="1.6" strokeLinejoin="round" strokeDasharray={dashed ? '5 4' : undefined} opacity={opacity} />
}

/* ---------- pill ---------- */
export function Pill({ x, y, text, icon, tone, mono, opacity = 1, size = 11 }: { x: number; y: number; text: string; icon?: string; tone?: 'good' | 'bad' | 'warn' | 'info' | 'violet'; mono?: boolean; opacity?: number; size?: number }) {
  const w = text.length * (size * 0.62) + 16 + (icon ? 18 : 0)
  const h = size + 12
  const fill = tone === 'good' ? '#cde6ba' : tone === 'bad' ? '#f6cfc7' : tone === 'warn' ? '#fbe5bd' : tone === 'info' ? '#d6e5f6' : tone === 'violet' ? '#e7ddf5' : 'var(--pill-bg)'
  return (
    <g opacity={opacity} className="fade-in">
      <rect x={x - w / 2 + 1} y={y - h / 2 + 2} width={w} height={h} rx={h / 2} fill="#211e1b" opacity=".9" />
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h / 2} fill={fill} stroke="#211e1b" strokeWidth="1.6" />
      {icon && <Ico name={icon} x={x - w / 2 + 14} y={y} size={size + 1} stroke="#211e1b" sw={2} />}
      <text x={x + (icon ? 8 : 0)} y={y + size * 0.36} textAnchor="middle" fontSize={size} fontWeight={800} fill="#211e1b" fontFamily={mono ? 'var(--font)' : undefined}>{text}</text>
    </g>
  )
}

/* ---------- links & packets ---------- */
export type Pt = [number, number]
const dstr = (pts: Pt[]) => pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]},${p[1]}`).join(' ')
export function Link({ pts, kind = 'solid', arrow = 'end', color = 'ink', opacity = 1, width = 2 }: { pts: Pt[]; kind?: 'solid' | 'dash' | 'flow' | 'off'; arrow?: 'end' | 'both' | 'none'; color?: 'ink' | 'o' | 'g'; opacity?: number; width?: number }) {
  const mk = color === 'o' ? 'url(#arrow-o)' : color === 'g' ? 'url(#arrow-g)' : 'url(#arrow)'
  const col = color === 'o' ? '#d0683a' : color === 'g' ? '#2f8a43' : '#211e1b'
  return (
    <path
      d={dstr(pts)}
      fill="none"
      stroke={kind === 'off' ? '#8b847a' : col}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={kind === 'dash' || kind === 'off' ? '6 6' : kind === 'flow' ? '6 6' : undefined}
      className={kind === 'flow' ? 'flow' : undefined}
      markerEnd={arrow !== 'none' ? mk : undefined}
      markerStart={arrow === 'both' ? mk : undefined}
      opacity={opacity}
    />
  )
}
export function along(pts: Pt[], p: number): Pt {
  p = Math.max(0, Math.min(1, p))
  const segs: number[] = []
  let total = 0
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segs.push(d); total += d }
  let target = p * total
  for (let i = 0; i < segs.length; i++) {
    if (target <= segs[i] || i === segs.length - 1) {
      const k = segs[i] ? target / segs[i] : 0
      return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k]
    }
    target -= segs[i]
  }
  return pts[0]
}
export function Packet({ pts, p, color = '#e8834d', r = 5, label }: { pts: Pt[]; p: number; color?: string; r?: number; label?: string }) {
  const [x, y] = along(pts, p)
  return (
    <g>
      <circle cx={x} cy={y + 2} r={r} fill="#211e1b" opacity=".25" />
      <circle cx={x} cy={y} r={r} fill={color} stroke="#211e1b" strokeWidth="1.6" />
      {label && <text x={x} y={y - r - 4} textAnchor="middle" fontSize="9.5" fontWeight={800}>{label}</text>}
    </g>
  )
}
/** Stream of packets repeating along a path */
export function Stream({ pts, t, n = 3, speed = 0.35, color, r }: { pts: Pt[]; t: number; n?: number; speed?: number; color?: string; r?: number }) {
  return <>{Array.from({ length: n }).map((_, i) => <Packet key={i} pts={pts} p={(t * speed + i / n) % 1} color={color} r={r} />)}</>
}

/* ---------- radio waves as iso rings ---------- */
export function Rings({ x, y, t, color = '#2f86ce', count = 3, maxR = 90, speed = 0.45, opacity = 1, width = 2 }: { x: number; y: number; t: number; color?: string; count?: number; maxR?: number; speed?: number; opacity?: number; width?: number }) {
  return (
    <g opacity={opacity} fill="none" stroke={color} strokeWidth={width}>
      {Array.from({ length: count }).map((_, i) => {
        const p = (t * speed + i / count) % 1
        const r = 6 + p * maxR
        return <ellipse key={i} cx={x} cy={y} rx={r} ry={r / 2} opacity={(1 - p) * 0.9} />
      })}
    </g>
  )
}
/** Vertical arcs (radio "(((" ) radiating sideways from an antenna */
export function Arcs({ x, y, t, dir = 1, color = '#2f86ce', count = 3, speed = 0.6, size = 16 }: { x: number; y: number; t: number; dir?: 1 | -1; color?: string; count?: number; speed?: number; size?: number }) {
  return (
    <g fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
      {Array.from({ length: count }).map((_, i) => {
        const p = (t * speed + i / count) % 1
        const r = 4 + p * size * 2.2
        const o = Math.sin(Math.PI * (0.15 + p * 0.85)) * (1 - p * 0.3)
        return <path key={i} d={`M${x + dir * r * 0.55},${y - r * 0.8} Q${x + dir * r * 1.1},${y} ${x + dir * r * 0.55},${y + r * 0.8}`} opacity={Math.max(0, o)} />
      })}
    </g>
  )
}

/* ---------- little scene helpers ---------- */
export function Tower({ x, y, t = 0, on = true, label, scale = 1 }: { x: number; y: number; t?: number; on?: boolean; label?: string; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="4" rx="22" ry="8" fill="#6b5236" opacity=".22" filter="url(#blur-sm)" />
      <path d="M-14 0 L0 -70 L14 0 M-9 -20 L9 -20 M-6 -40 L6 -40 M-12 -10 L6 -40 M12 -10 L-6 -40 M-9 -20 L3 -40" fill="none" stroke="#211e1b" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
      <rect x="-9" y="-80" width="18" height="12" rx="3" fill="#e8834d" stroke="#211e1b" strokeWidth="1.8" />
      <circle cx="0" cy="-84" r="2.6" fill={on ? '#d0683a' : '#aaa'} stroke="#211e1b" strokeWidth="1.4" />
      {on && <g><Arcs x={12} y={-74} t={t} dir={1} size={10} /><Arcs x={-12} y={-74} t={t} dir={-1} size={10} /></g>}
      {label && <text x="0" y="22" textAnchor="middle" fontSize="10.5" fontWeight={800}>{label}</text>}
    </g>
  )
}
export function Phone({ x, y, scale = 1, glow = false, label, tone = '#cbbae6' }: { x: number; y: number; scale?: number; glow?: boolean; label?: string; tone?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="3" rx="14" ry="5" fill="#6b5236" opacity=".25" filter="url(#blur-sm)" />
      <rect x="-9" y="-34" width="18" height="34" rx="4" fill={glow ? '#cfe3b2' : '#f7efe4'} stroke="#211e1b" strokeWidth="1.9" />
      <rect x="-6.4" y="-30" width="12.8" height="24" rx="1.8" fill={tone} stroke="#211e1b" strokeWidth="1" />
      <path d="M-6 -29 L2 -8" stroke="#fff" opacity=".35" strokeWidth="3" />
      {label && <text x="0" y="17" textAnchor="middle" fontSize="10" fontWeight={800}>{label}</text>}
    </g>
  )
}
export function Building({ x, y, tone = 'slab', a = 34, h = 80, label }: { x: number; y: number; tone?: Tone; a?: number; h?: number; label?: string }) {
  return (
    <g>
      <Block x={x} y={y} a={a} h={h} tone={tone} />
      {Array.from({ length: Math.floor(h / 22) }).map((_, i) => (
        <g key={i} opacity=".55">
          <path d={`M${x - a + 8},${y + 8 + i * 22 + a * 0.5 - 6} l10 5 v8 l-10 -5z`} fill="#fff" stroke="#211e1b" strokeWidth="1" />
          <path d={`M${x + a - 8},${y + 8 + i * 22 + a * 0.5 - 6} l-10 5 v8 l10 -5z`} fill="#fff" stroke="#211e1b" strokeWidth="1" />
        </g>
      ))}
      {label && <text x={x} y={y + a / 2 + h + 16} textAnchor="middle" fontSize="10.5" fontWeight={800}>{label}</text>}
    </g>
  )
}
export function Waveform({ x, y, w, h, fn, color = 'var(--wave-a)', sw = 2, samples = 160, fill }: { x: number; y: number; w: number; h: number; fn: (u: number) => number; color?: string; sw?: number; samples?: number; fill?: string }) {
  let d = ''
  for (let i = 0; i <= samples; i++) {
    const u = i / samples
    d += `${i ? 'L' : 'M'}${(x + u * w).toFixed(1)},${(y - fn(u) * (h / 2)).toFixed(1)}`
  }
  return <path d={d} fill={fill ?? 'none'} stroke={color} strokeWidth={sw} strokeLinejoin="round" />
}
export const Txt = ({ x, y, children, size = 11, w = 700, anchor = 'middle', fill, op }: { x: number; y: number; children: ReactNode; size?: number; w?: number; anchor?: 'start' | 'middle' | 'end'; fill?: string; op?: number }) => (
  <text x={x} y={y} fontSize={size} fontWeight={w} textAnchor={anchor} fill={fill} opacity={op}>{children}</text>
)
