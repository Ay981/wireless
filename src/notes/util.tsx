import type { ReactNode } from 'react'
import { Tex } from '../ui/Tex'
export const Eq = ({ m }: { m: string }) => <div className="eqn"><Tex m={m} block /></div>
export const Q = ({ t = 'In plain words', children }: { t?: string; children: ReactNode }) => <blockquote><b>{t}</b>{children}</blockquote>
export const M = ({ m }: { m: string }) => <Tex m={m} />
