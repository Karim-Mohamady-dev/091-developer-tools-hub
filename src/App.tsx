import { useEffect, useMemo, useRef, useState } from 'react'
import { BracketsCurly, Check, ClipboardText, Copy, Eraser, Palette, TextAa } from '@phosphor-icons/react'
import { LangProvider, LangSwitcher, useI18n } from './i18n'

type Tab = 'json' | 'base64' | 'text' | 'color'

function useCopy() {
  const [copied, setCopied] = useState('')
  const copy = async (key: string, text: string) => {
    try { await navigator.clipboard.writeText(text) } catch {
      const ta = document.createElement('textarea')
      ta.value = text; document.body.appendChild(ta); ta.select()
      try { document.execCommand('copy') } catch { /* ignore */ }
      ta.remove()
    }
    setCopied(key)
    setTimeout(() => setCopied(''), 2000)
  }
  return { copied, copy }
}

function CopyBtn({ id, text, label }: { id: string; text: string; label: string }) {
  const { t } = useI18n()
  const { copied, copy } = useCopy()
  return (
    <button type="button" onClick={() => copy(id, text)} disabled={!text}
      className="button-sm motion-hover flex items-center gap-1 rounded-xl border border-line px-3 py-2 disabled:opacity-40 active:scale-[0.98]">
      {copied === id ? <Check size={16} className="text-green-600" /> : <Copy size={16} />}
      {copied === id ? t('common.copied') : label}
    </button>
  )
}

function JsonTool() {
  const { t } = useI18n()
  const [input, setInput] = useState('{"name": "devkit", "version": 1, "tools": ["json", "base64"]}')
  const [mode, setMode] = useState<'format' | 'minify'>('format')
  const result = useMemo(() => {
    if (!input.trim()) return { ok: null as boolean | null, out: '', err: '' }
    try {
      const parsed: unknown = JSON.parse(input)
      return { ok: true, out: mode === 'format' ? JSON.stringify(parsed, null, 2) : JSON.stringify(parsed), err: '' }
    } catch (e) {
      return { ok: false, out: '', err: e instanceof Error ? e.message : t('json.error') }
    }
  }, [input, mode, t])
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <label className="flex flex-col gap-2">
        <span className="title-4">{t('json.input')}</span>
        <textarea value={input} onChange={(e) => setInput(e.target.value)} rows={12} dir="ltr" spellCheck={false}
          placeholder={t('json.placeholder')} className="w-full rounded-xl border border-line bg-[#181818] p-4 font-mono text-sm text-neutral-100" />
      </label>
      <div className="flex flex-col gap-2">
        <span className="title-4">{t('json.output')}</span>
        <div className="flex gap-2">
          <button type="button" onClick={() => setMode('format')} aria-pressed={mode === 'format'} className={`button-sm rounded-full border px-3 py-2 ${mode === 'format' ? 'border-accent bg-accent text-white' : 'border-line'}`}>{t('json.format')}</button>
          <button type="button" onClick={() => setMode('minify')} aria-pressed={mode === 'minify'} className={`button-sm rounded-full border px-3 py-2 ${mode === 'minify' ? 'border-accent bg-accent text-white' : 'border-line'}`}>{t('json.minify')}</button>
          <CopyBtn id="json" text={result.out} label={t('common.copy')} />
          <button type="button" onClick={() => setInput('')} className="button-sm motion-hover flex items-center gap-1 rounded-xl border border-line px-3 py-2"><Eraser size={16} /> {t('common.clear')}</button>
        </div>
        {result.ok === true && <p role="status" className="caption-2 flex items-center gap-1 text-green-600"><Check size={16} /> {t('json.valid')}</p>}
        {result.ok === false && <p role="alert" className="caption-2 text-[#b91c1c]">{t('json.error')}: {result.err}</p>}
        <pre dir="ltr" className="min-h-48 overflow-auto rounded-xl border border-line bg-[#181818] p-4 font-mono text-sm text-neutral-100">{result.out || '—'}</pre>
      </div>
    </div>
  )
}

function Base64Tool() {
  const { t } = useI18n()
  const [input, setInput] = useState('Hello, DevKit')
  const [mode, setMode] = useState<'encode' | 'decode'>('encode')
  const [err, setErr] = useState('')
  const [out, setOut] = useState('')
  useEffect(() => {
    try {
      setErr('')
      if (!input) { setOut(''); return }
      if (mode === 'encode') setOut(btoa(unescape(encodeURIComponent(input))))
      else setOut(decodeURIComponent(escape(atob(input.trim()))))
    } catch { setOut(''); setErr(t('base64.error')) }
  }, [input, mode, t])
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <label className="flex flex-col gap-2">
        <span className="title-4">{t('base64.input')}</span>
        <textarea value={input} onChange={(e) => setInput(e.target.value)} rows={8} dir="ltr" spellCheck={false} className="w-full rounded-xl border border-line bg-[#181818] p-4 font-mono text-sm text-neutral-100" />
        <span className="title-4">{t('base64.mode')}</span>
        <span className="flex gap-2">
          <button type="button" onClick={() => setMode('encode')} aria-pressed={mode === 'encode'} className={`button-sm rounded-full border px-3 py-2 ${mode === 'encode' ? 'border-accent bg-accent text-white' : 'border-line'}`}>{t('base64.encode')}</button>
          <button type="button" onClick={() => setMode('decode')} aria-pressed={mode === 'decode'} className={`button-sm rounded-full border px-3 py-2 ${mode === 'decode' ? 'border-accent bg-accent text-white' : 'border-line'}`}>{t('base64.decode')}</button>
        </span>
      </label>
      <div className="flex flex-col gap-2">
        <span className="title-4">{t('base64.output')}</span>
        <CopyBtn id="b64" text={out} label={t('common.copy')} />
        {err && <p role="alert" className="caption-2 text-[#b91c1c]">{err}</p>}
        <pre dir="ltr" className="min-h-32 overflow-auto break-all rounded-xl border border-line bg-[#181818] p-4 font-mono text-sm whitespace-pre-wrap text-neutral-100">{out || '—'}</pre>
      </div>
    </div>
  )
}

function TextTool() {
  const { t } = useI18n()
  const [input, setInput] = useState('Hello DevKit, this is a sample sentence.')
  const [out, setOut] = useState('')
  const stats = useMemo(() => ({
    words: input.trim() ? input.trim().split(/\s+/).length : 0,
    chars: input.length,
    lines: input ? input.split('\n').length : 0,
  }), [input])
  const apply = (fn: (s: string) => string) => setOut(fn(input))
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="flex flex-col gap-2">
        <label className="flex flex-col gap-2">
          <span className="title-4">{t('base64.input')}</span>
          <textarea value={input} onChange={(e) => setInput(e.target.value)} rows={8} className="w-full rounded-xl border border-line p-4 font-mono text-sm" />
        </label>
        <div className="flex flex-wrap gap-2">
          <span className="caption-2 rounded-full bg-surface px-3 py-1">{stats.words} {t('text.words')}</span>
          <span className="caption-2 rounded-full bg-surface px-3 py-1">{stats.chars} {t('text.chars')}</span>
          <span className="caption-2 rounded-full bg-surface px-3 py-1">{stats.lines} {t('text.lines')}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => apply((s) => s.toUpperCase())} className="button-sm motion-hover rounded-xl border border-line px-3 py-2">{t('text.upper')}</button>
          <button type="button" onClick={() => apply((s) => s.toLowerCase())} className="button-sm motion-hover rounded-xl border border-line px-3 py-2">{t('text.lower')}</button>
          <button type="button" onClick={() => apply((s) => s.replace(/\s+/g, ' ').trim())} className="button-sm motion-hover rounded-xl border border-line px-3 py-2">{t('text.removeExtra')}</button>
          <button type="button" onClick={() => apply((s) => s.toLowerCase().trim().replace(/[^a-z0-9\u0600-\u06FF\s-]/gi, '').replace(/\s+/g, '-'))} className="button-sm motion-hover rounded-xl border border-line px-3 py-2">{t('text.slug')}</button>
          <button type="button" onClick={() => apply((s) => s.replace(/\b\w/g, (c) => c.toUpperCase()))} className="button-sm motion-hover rounded-xl border border-line px-3 py-2">{t('text.title')}</button>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <span className="title-4">{t('text.output')}</span>
        <CopyBtn id="text" text={out} label={t('common.copy')} />
        <pre className="min-h-32 overflow-auto rounded-xl border border-line bg-surface p-4 font-mono text-sm whitespace-pre-wrap">{out || '—'}</pre>
      </div>
    </div>
  )
}

function hexToRgb(hex: string): [number, number, number] | null {
  const m = hex.replace('#', '').match(/^([0-9a-f]{3}|[0-9a-f]{6})$/i)
  if (!m) return null
  let h = m[1]
  if (h.length === 3) h = h.split('').map((c) => c + c).join('')
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]
}
function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255, gn = g / 255, bn = b / 255
  const max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn)
  const l = (max + min) / 2
  if (max === min) return [0, 0, Math.round(l * 100)]
  const d = max - min
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
  let h = 0
  if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0)
  else if (max === gn) h = (bn - rn) / d + 2
  else h = (rn - gn) / d + 4
  return [Math.round(h * 60), Math.round(s * 100), Math.round(l * 100)]
}
function parseColor(v: string): [number, number, number] | null {
  const t = v.trim()
  if (t.startsWith('#')) return hexToRgb(t)
  const m = t.match(/^rgba?\((\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})/)
  if (m) { const [r, g, b] = [+m[1], +m[2], +m[3]]; return r <= 255 && g <= 255 && b <= 255 ? [r, g, b] : null }
  const h = t.match(/^hsla?\((\d{1,3})\s*,\s*(\d{1,3})%\s*,\s*(\d{1,3})%/)
  if (h) {
    const hh = +h[1] / 360, s = +h[2] / 100, l = +h[3] / 100
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s
    const p = 2 * l - q
    const f = (tc: number) => {
      let c = tc; if (c < 0) c += 1; if (c > 1) c -= 1
      if (c < 1 / 6) return p + (q - p) * 6 * c
      if (c < 1 / 2) return q
      if (c < 2 / 3) return p + (q - p) * (2 / 3 - c) * 6
      return p
    }
    return [Math.round(f(hh + 1 / 3) * 255), Math.round(f(hh) * 255), Math.round(f(hh - 1 / 3) * 255)]
  }
  return null
}

function ColorTool() {
  const { t } = useI18n()
  const [input, setInput] = useState('#3b82f6')
  const rgb = useMemo(() => parseColor(input), [input])
  const hsl = rgb ? rgbToHsl(...rgb) : null
  const hex = rgb ? `#${rgb.map((n) => n.toString(16).padStart(2, '0')).join('')}` : ''
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="flex flex-col gap-4">
        <label className="flex flex-col gap-2">
          <span className="title-4">{t('color.input')}</span>
          <input value={input} onChange={(e) => setInput(e.target.value)} dir="ltr" className="body-3 w-full rounded-xl border border-line px-4 py-2 font-mono" />
          {!rgb && <span role="alert" className="caption-2 text-[#b91c1c]">{t('color.error')}</span>}
        </label>
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-2xl border border-line" style={{ backgroundColor: rgb ? hex : '#ffffff' }} aria-hidden="true" />
          <input type="color" value={rgb ? hex : '#3b82f6'} onChange={(e) => setInput(e.target.value)} aria-label={t('color.input')} className="h-12 w-16 cursor-pointer rounded-xl border border-line bg-white p-1" />
        </div>
        {rgb && (
          <div className="flex flex-col gap-2">
            {([
              [t('color.red'), rgb[0]], [t('color.green'), rgb[1]], [t('color.blue'), rgb[2]],
              [t('color.hue'), hsl![0]], [t('color.saturation'), `${hsl![1]}%`], [t('color.lightness'), `${hsl![2]}%`],
            ] as const).map(([label, val]) => (
              <div key={label} className="flex items-center justify-between rounded-xl bg-surface px-4 py-2">
                <span className="caption-2">{label}</span><span className="body-5 font-mono" dir="ltr">{val}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="flex flex-col gap-2">
        <span className="title-4">{t('color.convert')}</span>
        {rgb ? (
          <>
            {([
              ['hex', hex], ['rgb', `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`], ['hsl', `hsl(${hsl![0]}, ${hsl![1]}%, ${hsl![2]}%)`],
            ] as const).map(([label, val]) => (
              <div key={label} className="flex items-center justify-between gap-2 rounded-xl border border-line p-3">
                <span className="caption-4 uppercase">{label}</span>
                <code dir="ltr" className="font-mono text-sm">{val}</code>
                <CopyBtn id={`color-${label}`} text={val} label={t('common.copy')} />
              </div>
            ))}
          </>
        ) : <p className="caption-2 text-neutral-500">{t('color.error')}</p>}
      </div>
    </div>
  )
}

function Tagline() {
  const { t } = useI18n()
  const ref = useRef<HTMLParagraphElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); ob.disconnect() } }, { threshold: 0.3 })
    ob.observe(el)
    return () => ob.disconnect()
  }, [])
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 text-center">
      <p ref={ref} className="heading-3" aria-label={t('tagline')}>
        {t('tagline').split(' ').map((w, i) => (
          <span key={i} className="motion-base inline-block me-2" style={{ opacity: visible ? 1 : 0.3, transitionDelay: `${Math.min(i * 60, 600)}ms` }}>{w}</span>
        ))}
      </p>
    </section>
  )
}

const TABS: { id: Tab; icon: typeof BracketsCurly }[] = [
  { id: 'json', icon: BracketsCurly },
  { id: 'base64', icon: ClipboardText },
  { id: 'text', icon: TextAa },
  { id: 'color', icon: Palette },
]

function AppInner() {
  const { t } = useI18n()
  const [tab, setTab] = useState<Tab>('json')
  const [loading, setLoading] = useState(true)
  useEffect(() => { const id = setTimeout(() => setLoading(false), 400); return () => clearTimeout(id) }, [])
  return (
    <div className="min-h-screen bg-white text-ink">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-4">Skip to content</a>
      <header className="sticky top-4 z-40 mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 rounded-2xl border border-line bg-white/90 px-4 py-2 shadow-sm backdrop-blur">
        <a href="#" className="title-1 font-semibold text-accent">{t('app.name')}</a>
        <nav className="hidden items-center gap-4 md:flex" aria-label="Main">
          <a href="#tools" className="title-4">{t('nav.tools')}</a>
          <a href="#how" className="title-4">{t('nav.how')}</a>
          <a href="#faq" className="title-4">{t('nav.faq')}</a>
        </nav>
        <LangSwitcher />
      </header>

      <main id="main">
        <section className="mx-auto max-w-3xl px-4 pt-16 pb-8 text-center sm:pt-24">
          <p className="caption-4 inline-block rounded-full bg-accent-soft px-3 py-1 text-accent">{t('hero.proof')}</p>
          <h1 className="heading-1 hero-gradient-light mx-auto mt-6 max-w-[680px]">{t('hero.title')}</h1>
          <p className="body-3 mx-auto mt-6 max-w-[680px] text-neutral-600">{t('hero.subtitle')}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href="#tools" className="button-md motion-hover rounded-xl bg-accent px-3 py-2 text-white active:scale-[0.98]">{t('hero.cta')}</a>
            <a href="#how" className="button-md motion-hover rounded-xl border border-line px-3 py-2 active:scale-[0.98]">{t('hero.ctaSecondary')}</a>
          </div>
        </section>

        <Tagline />

        <section id="tools" className="mx-auto max-w-6xl px-4 pb-16">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label={t('nav.tools')}>
            {TABS.map(({ id, icon: Icon }) => (
              <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)}
                className={`button-sm motion-hover flex items-center gap-2 rounded-full border px-4 py-2 ${tab === id ? 'border-accent bg-accent text-white' : 'border-line bg-white'}`}>
                <Icon size={18} /> {t(`tabs.${id}`)}
              </button>
            ))}
          </div>
          <div className="mt-4 rounded-2xl border border-line bg-white p-4 sm:p-6">
            {loading ? (
              <div className="h-64 animate-pulse rounded-2xl bg-surface" aria-busy="true" />
            ) : tab === 'json' ? <JsonTool /> : tab === 'base64' ? <Base64Tool /> : tab === 'text' ? <TextTool /> : <ColorTool />}
          </div>
          <p className="caption-2 mt-4 text-neutral-500">{t('common.demo')}</p>
        </section>

        <section id="how" className="bg-surface py-16">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="heading-3 text-center">{t('how.title')}</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {(['s1', 's2', 's3'] as const).map((s, i) => (
                <article key={s} className="rounded-2xl border border-line bg-white p-6">
                  <p className="heading-5 text-accent">{i + 1}</p>
                  <h3 className="title-1 mt-4">{t(`how.${s}t`)}</h3>
                  <p className="body-3 mt-2 text-neutral-600">{t(`how.${s}d`)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-3xl px-4 pb-16 pt-16">
          <h2 className="heading-3 text-center">{t('faq.title')}</h2>
          <div className="mt-8 flex flex-col gap-4">
            {(['q1', 'q2', 'q3'] as const).map((q, i) => (
              <details key={q} className="rounded-2xl border border-line p-4">
                <summary className="title-3 cursor-pointer">{t(`faq.${q}`)}</summary>
                <p className="body-3 mt-2 text-neutral-600">{t(`faq.a${i + 1}`)}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 text-center sm:flex-row sm:justify-between">
          <p className="caption-2 text-neutral-500">{t('footer.note')}</p>
          <div className="flex gap-4">
            <a href="#" className="caption-2">{t('footer.privacy')}</a>
            <a href="#" className="caption-2">{t('footer.terms')}</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default function App() {
  return <LangProvider storageKey="devkit-lang"><AppInner /></LangProvider>
}
