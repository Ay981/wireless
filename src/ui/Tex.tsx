import katex from 'katex'
import { useMemo } from 'react'
export function Tex({ m, block = false }: { m: string; block?: boolean }) {
  const html = useMemo(() => {
    try { return katex.renderToString(m, { throwOnError: false, displayMode: block, strict: false }) } catch { return m }
  }, [m, block])
  return <span dangerouslySetInnerHTML={{ __html: html }} />
}
export const F = ({ m, big }: { m: string; big?: boolean }) => (
  <div className={'formula' + (big ? ' formula--big' : '')}><Tex m={m} block /></div>
)
