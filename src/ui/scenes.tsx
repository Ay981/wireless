import type { ReactNode } from 'react'
import { Block, Ico, Link, Pill, Txt, type Pt, type Tone } from './stage'
import { clamp } from '../lib/math'

/** Fade-in factor for things that appear at a given step. */
export const appear = (step: number, at: number, st: number) => (step > at ? 1 : step === at ? clamp(st * 2.5, 0, 1) : 0)
/** 0→1 pulse used to make the active element breathe. */
export const pulse = (t: number) => (Math.sin(t * 4) + 1) / 2
const isOn = (i: number, active: number | number[] | undefined) => (Array.isArray(active) ? active.includes(i) : active === i)

/* -------------------------------------------------------------------------
   Stack: an isometric protocol stack, bottom layer first.
   ------------------------------------------------------------------------- */
export interface Layer { label: string; tone?: Tone; note?: string }
export function Stack({ x = 0, y = 110, layers, active, t = 0, a = 66, h = 13, gap = 27, labelSize = 10.5, title, notes = 'right', dimOthers = true, labelOn = 'top' }: {
  x?: number; y?: number; layers: Layer[]; active?: number | number[]; t?: number; a?: number; h?: number; gap?: number; labelSize?: number; title?: string; notes?: 'right' | 'left' | 'none'; dimOthers?: boolean
  /** 'side' writes each label on the front-left face, which stays visible when layers are stacked tightly. */
  labelOn?: 'top' | 'side'
}) {
  const any = active !== undefined && (!Array.isArray(active) || active.length > 0)
  return (
    <g>
      {layers.map((l, i) => {
        const yy = y - i * gap
        const on = isOn(i, active)
        const op = !any || on || !dimOthers ? 1 : 0.42
        return (
          <g key={l.label + i} opacity={op}>
            <Block x={x} y={yy} a={a} h={h} tone={on ? l.tone ?? 'yellow' : l.tone ?? 'slab'} pulse={on ? pulse(t) : 0} />
            {labelOn === 'top'
              ? <Txt x={x} y={yy + 4} size={labelSize} w={800}>{l.label}</Txt>
              : <g transform={`translate(${x - a / 2} ${yy + a / 4 + h / 2}) skewY(26.565)`}><text x={0} y={labelSize * 0.36} textAnchor="middle" fontSize={labelSize} fontWeight={800} fill="#211e1b">{l.label}</text></g>}
            {l.note && notes !== 'none' && on && (
              <g className="fade-in">
                <Link pts={notes === 'right' ? [[x + a + 4, yy + 6], [x + a + 30, yy + 6]] : [[x - a - 4, yy + 6], [x - a - 30, yy + 6]]} arrow="none" />
                <Txt x={notes === 'right' ? x + a + 36 : x - a - 36} y={yy + 10} size={10} w={700} anchor={notes === 'right' ? 'start' : 'end'}>{l.note}</Txt>
              </g>
            )}
          </g>
        )
      })}
      {title && <Txt x={x} y={y + a / 2 + h + 22} size={11} w={800}>{title}</Txt>}
    </g>
  )
}

/* -------------------------------------------------------------------------
   Hub: a centre idea with items arranged around it (lists of 3–9 things).
   ------------------------------------------------------------------------- */
export interface HubItem { label: string; icon?: string }
export function Hub({ centre, icon = 'phone', items, active, t = 0, rx = 205, ry = 112, cy = 0, tone = 'blue', size = 10.5, showAll = true }: {
  centre: string; icon?: string; items: HubItem[]; active?: number | number[]; t?: number; rx?: number; ry?: number; cy?: number; tone?: Tone; size?: number; showAll?: boolean
}) {
  const n = items.length
  const any = active !== undefined && (!Array.isArray(active) || active.length > 0)
  return (
    <g>
      {items.map((it, i) => {
        const ang = -Math.PI / 2 + (i / n) * Math.PI * 2
        const px = Math.cos(ang) * rx, py = cy + Math.sin(ang) * ry
        const on = isOn(i, active)
        if (!showAll && !on && any) return null
        return <Link key={'l' + i} pts={[[0, cy + 6], [px * 0.78, py * 0.78 + (cy * 0.22)]]} arrow="none" kind={on ? 'flow' : 'off'} color={on ? 'o' : 'ink'} opacity={on || !any ? 0.9 : 0.35} />
      })}
      <Block x={0} y={cy - 8} a={42} h={22} tone={tone} icon={icon} iconSize={22} pulse={any ? 0 : pulse(t)} />
      <Pill x={0} y={cy + 52} text={centre} size={10.5} />
      {items.map((it, i) => {
        const ang = -Math.PI / 2 + (i / n) * Math.PI * 2
        const px = Math.cos(ang) * rx, py = cy + Math.sin(ang) * ry
        const on = isOn(i, active)
        if (!showAll && !on && any) return null
        return <Pill key={it.label} x={px} y={py} text={it.label} icon={it.icon} size={size} tone={on ? 'good' : undefined} opacity={!any || on ? 1 : 0.45} />
      })}
    </g>
  )
}

/* -------------------------------------------------------------------------
   Lanes: a timing diagram. Bars are revealed as the cursor sweeps right.
   ------------------------------------------------------------------------- */
export interface Bar { t0: number; t1: number; label?: string; color?: string; dashed?: boolean; text?: string }
export interface Lane { label: string; bars: Bar[] }
export function Lanes({ lanes, tMax, cursor, x0 = -200, x1 = 270, y0 = -120, laneH = 46, barH = 24, marks = [], showCursor = true }: {
  lanes: Lane[]; tMax: number; cursor: number; x0?: number; x1?: number; y0?: number; laneH?: number; barH?: number; marks?: { t: number; label: string }[]; showCursor?: boolean
}) {
  const X = (tt: number) => x0 + (tt / tMax) * (x1 - x0)
  const cx = X(Math.min(cursor, tMax))
  return (
    <g>
      {lanes.map((ln, i) => {
        const y = y0 + i * laneH
        return (
          <g key={ln.label}>
            <Txt x={x0 - 10} y={y + 4} size={10.5} w={800} anchor="end">{ln.label}</Txt>
            <path d={`M${x0},${y + barH / 2 + 2} L${x1},${y + barH / 2 + 2}`} stroke="var(--line-strong)" strokeWidth="1.4" />
            {ln.bars.map((b, j) => {
              if (cursor < b.t0) return null
              const end = Math.min(b.t1, cursor)
              const w = Math.max(1, X(end) - X(b.t0))
              return (
                <g key={j}>
                  <rect x={X(b.t0)} y={y - barH / 2 + 2} width={w} height={barH} rx={4} fill={b.color ?? '#a9c5e8'} stroke="#211e1b" strokeWidth={1.4} strokeDasharray={b.dashed ? '4 3' : undefined} />
                  {b.label && cursor >= b.t1 - (b.t1 - b.t0) * 0.4 && <Txt x={X(b.t0) + (X(b.t1) - X(b.t0)) / 2} y={y + 6} size={9.5} w={800}>{b.label}</Txt>}
                  {b.text && cursor >= b.t1 && <Txt x={X(b.t0) + (X(b.t1) - X(b.t0)) / 2} y={y - barH / 2 - 4} size={8.8} w={700} op={0.85}>{b.text}</Txt>}
                </g>
              )
            })}
          </g>
        )
      })}
      {marks.map((m) => cursor >= m.t && (
        <g key={m.label + m.t}>
          <path d={`M${X(m.t)},${y0 - 22} L${X(m.t)},${y0 + lanes.length * laneH - 18}`} stroke="#d0683a" strokeWidth="1.3" strokeDasharray="3 3" />
          <Txt x={X(m.t)} y={y0 - 26} size={9} w={800} fill="#b8602f">{m.label}</Txt>
        </g>
      ))}
      {showCursor && cursor < tMax && <path d={`M${cx},${y0 - 16} L${cx},${y0 + lanes.length * laneH - 20}`} stroke="#211e1b" strokeWidth="1.2" opacity=".5" />}
      <Link pts={[[x0, y0 + lanes.length * laneH - 12], [x1 + 10, y0 + lanes.length * laneH - 12]]} arrow="end" width={1.6} />
      <Txt x={x1 + 14} y={y0 + lanes.length * laneH - 8} size={10} w={800} anchor="start">t</Txt>
    </g>
  )
}

/* -------------------------------------------------------------------------
   Node: a small device on the iso floor with an optional caption.
   ------------------------------------------------------------------------- */
export function Node({ x, y, icon = 'phone', tone = 'slab', label, sub, on = false, t = 0, a = 20, h = 10, opacity = 1, size = 9.5 }: {
  x: number; y: number; icon?: string; tone?: Tone; label?: string; sub?: string; on?: boolean; t?: number; a?: number; h?: number; opacity?: number; size?: number
}) {
  return (
    <g opacity={opacity}>
      <Block x={x} y={y} a={a} h={h} tone={tone} icon={icon} iconSize={a * 0.75} pulse={on ? pulse(t) : 0} />
      {label && <Txt x={x} y={y + a / 2 + h + 13} size={size} w={800}>{label}</Txt>}
      {sub && <Txt x={x} y={y + a / 2 + h + 13 + size + 1} size={8.5} w={600} op={0.75}>{sub}</Txt>}
    </g>
  )
}

/** Dashed coverage ellipse on the floor (radio range). */
export function Range({ x, y, r, color = '#2f86ce', opacity = 0.9, fill = 0.07, dashed = true }: { x: number; y: number; r: number; color?: string; opacity?: number; fill?: number; dashed?: boolean }) {
  return <ellipse cx={x} cy={y} rx={r} ry={r / 2} fill={color} fillOpacity={fill} stroke={color} strokeWidth="1.8" strokeDasharray={dashed ? '6 5' : undefined} opacity={opacity} />
}

/** Row of labelled boxes (a frame format, a superframe, a list of phases). */
export function Fields({ x = -270, y = 0, fields, active, h = 30, scale = 1, t = 0, title }: {
  x?: number; y?: number; fields: { label: string; w: number; sub?: string; color?: string }[]; active?: number | number[]; h?: number; scale?: number; t?: number; title?: ReactNode
}) {
  let cx = x
  const any = active !== undefined && (!Array.isArray(active) || active.length > 0)
  return (
    <g>
      {title && <Txt x={x} y={y - 12} size={10.5} w={800} anchor="start">{title}</Txt>}
      {fields.map((f, i) => {
        const w = f.w * scale
        const on = isOn(i, active)
        const g = (
          <g key={f.label + i} opacity={!any || on ? 1 : 0.45}>
            <rect x={cx} y={y - (on ? pulse(t) * 2 : 0)} width={w} height={h} rx={4} fill={on ? '#fcdb9c' : f.color ?? '#f7f0e7'} stroke="#211e1b" strokeWidth={1.5} />
            <Txt x={cx + w / 2} y={y + h / 2 + 4} size={w < 40 ? 8.5 : 10} w={800}>{f.label}</Txt>
            {f.sub && <Txt x={cx + w / 2} y={y + h + 13} size={8.8} w={700} op={0.8}>{f.sub}</Txt>}
          </g>
        )
        cx += w
        return g
      })}
    </g>
  )
}

/** Simple labelled arrow between two points with a moving dot. */
export function Flow({ a, b, t, color = '#e8834d', label, speed = 0.6, both = false }: { a: Pt; b: Pt; t: number; color?: string; label?: string; speed?: number; both?: boolean }) {
  const p = (t * speed) % 1
  const x = a[0] + (b[0] - a[0]) * p, y = a[1] + (b[1] - a[1]) * p
  return (
    <g>
      <Link pts={[a, b]} kind="flow" color="o" arrow={both ? 'both' : 'end'} />
      <circle cx={x} cy={y} r={4.5} fill={color} stroke="#211e1b" strokeWidth="1.4" />
      {label && <Txt x={(a[0] + b[0]) / 2} y={(a[1] + b[1]) / 2 - 8} size={9.5} w={800}>{label}</Txt>}
    </g>
  )
}

export { Ico }
