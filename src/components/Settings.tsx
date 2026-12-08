import { useEffect, useState, type ReactNode } from 'react'
import { CardRanking, PlayingCard, type Card } from './CardRanking'
import { MatchBox } from './MatchBox'
import { ShareApp } from './ShareApp'
import { SkinsTab, Toggle } from './SkinsTab'
import { backgroundFor, presetFor, setSkin, stickColor, useSkin } from '../lib/skins'
import { setLang, skinName, useLang, useT, type Lang } from '../lib/i18n'

// Full screen settings: one short list where every option is a labelled row,
// with the card order as the big tile on top. Skins, sharing and the home
// screen steps open as their own pages, with a back button to the list.

type Page = 'home' | 'skins' | 'share' | 'install'

// The four best cards, fanned on the card order tile
const TOP_CARDS: Card[] = [
  { n: 1, suit: 'espada' },
  { n: 1, suit: 'basto' },
  { n: 7, suit: 'espada' },
  { n: 7, suit: 'oro' },
]

interface SettingsProps {
  onClose: () => void
  threePlayerMode: boolean
  onToggleThreePlayer: () => void
}

export function Settings({ onClose, threePlayerMode, onToggleThreePlayer }: SettingsProps) {
  const [page, setPage] = useState<Page>('home')
  const [showRanking, setShowRanking] = useState(false)
  const skin = useSkin()
  const preset = presetFor(skin)
  const t = useT()
  const lang = useLang()
  const tap = () => navigator.vibrate?.(8)

  // Escape (or a keyboard back) steps out one level at a time
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (showRanking) setShowRanking(false)
      else if (page !== 'home') setPage('home')
      else onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [page, showRanking, onClose])

  return (
    <div className="settings-in fixed inset-0 z-50 bg-green-900 text-white flex flex-col" role="dialog" aria-label={t.settings}>
      <header
        className="flex-shrink-0 grid grid-cols-[1fr_auto_1fr] items-center gap-2 border-b border-green-700/70 px-3 pb-2"
        style={{
          paddingTop: 'max(0.75rem, env(safe-area-inset-top))',
          paddingLeft: 'max(0.75rem, env(safe-area-inset-left))',
          paddingRight: 'max(0.75rem, env(safe-area-inset-right))',
        }}
      >
        <div>
          {page !== 'home' && (
            <button
              onClick={() => setPage('home')}
              className="-ml-1 flex items-center gap-0.5 py-1.5 pr-2 text-yellow-400 font-semibold active:opacity-60"
            >
              <Chevron className="w-5 h-5 rotate-180" /> {t.pages.home}
            </button>
          )}
        </div>
        <h2 className="text-lg font-bold truncate">{t.pages[page]}</h2>
        <button
          onClick={onClose}
          className="justify-self-end py-1.5 pl-3 text-yellow-400 font-bold active:opacity-60"
        >
          {t.done}
        </button>
      </header>

      <div
        className="flex-1 min-h-0 overflow-y-auto overscroll-contain"
        style={{
          paddingLeft: 'env(safe-area-inset-left)',
          paddingRight: 'env(safe-area-inset-right)',
          paddingBottom: 'calc(env(safe-area-inset-bottom) + 1.5rem)',
        }}
      >
        <div key={page} className={`mx-auto max-w-md px-4 pt-4 ${page === 'home' ? '' : 'panel-slide-in'}`}>
          {page === 'home' && (
            <div className="flex flex-col gap-6">
              {/* Card order: the thing people come looking for */}
              <button
                onClick={() => { tap(); setShowRanking(true) }}
                className="w-full rounded-2xl bg-yellow-500 active:bg-yellow-400 text-green-950 pl-3 pr-3 py-3 flex items-center gap-3 shadow-lg transition active:scale-[0.98] text-left"
              >
                <CardFan />
                <span className="flex-1 min-w-0">
                  <span className="block text-lg font-black leading-tight">{t.cardOrder}</span>
                  <span className="block text-sm font-medium leading-snug text-green-950/75">
                    {t.cardOrderHint}
                  </span>
                </span>
                <Chevron className="w-5 h-5 flex-shrink-0 opacity-70" />
              </button>

              <Group title={t.groupGame}>
                <ToggleRow
                  icon="👥"
                  title={t.threeTeams}
                  hint={t.threeTeamsHint}
                  checked={threePlayerMode}
                  onChange={() => { tap(); onToggleThreePlayer() }}
                />
                <ToggleRow
                  icon="🔥"
                  title={t.streaks}
                  hint={t.streaksHint}
                  checked={skin.streaks}
                  onChange={v => { tap(); setSkin({ streaks: v }) }}
                />
                <ToggleRow
                  icon="🫴"
                  title={t.crazy67}
                  hint={t.crazy67Hint}
                  checked={skin.crazy67}
                  onChange={v => { tap(); setSkin({ crazy67: v }) }}
                />
              </Group>

              <Group title={t.groupLook}>
                <LinkRow
                  icon={
                    <span className="flex items-center justify-center w-full h-full rounded-lg" style={{ backgroundColor: backgroundFor(skin).swatch }}>
                      <MatchBox points={5} active stick={skin.stick} color={stickColor(skin)} size={24} />
                    </span>
                  }
                  title="Skins"
                  hint={preset ? `${preset.emoji} ${skinName(t, preset)}` : t.custom}
                  onClick={() => setPage('skins')}
                />
              </Group>

              <Group title={t.groupLanguage}>
                <LanguagePicker value={lang} onChange={l => { tap(); setLang(l) }} />
              </Group>

              <Group title={t.groupShare}>
                <LinkRow icon="📲" title={t.shareApp} hint={t.shareAppHint} onClick={() => setPage('share')} />
                <LinkRow icon="🏠" title={t.install} hint={t.installHint} onClick={() => setPage('install')} />
              </Group>
            </div>
          )}

          {page === 'skins' && <SkinsTab />}
          {page === 'share' && <ShareApp />}
          {page === 'install' && <InstallSteps />}
        </div>
      </div>

      {showRanking && <CardRanking onClose={() => setShowRanking(false)} />}
    </div>
  )
}

function CardFan() {
  return (
    <span
      className="relative flex-shrink-0 w-[5.5rem] h-16"
      style={{ ['--card-w' as string]: '2.1rem' }}
      aria-hidden="true"
    >
      {TOP_CARDS.map((card, i) => (
        <span
          key={i}
          className="absolute bottom-0"
          style={{ left: `${i * 1.1}rem`, transform: `rotate(${(i - 1.5) * 9}deg)`, transformOrigin: 'bottom center' }}
        >
          <PlayingCard card={card} top={false} />
        </span>
      ))}
    </span>
  )
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h3 className="px-1 mb-1.5 text-xs font-bold uppercase tracking-wider text-green-300">{title}</h3>
      <div className="rounded-2xl bg-green-800/80 divide-y divide-green-700/60 overflow-hidden">{children}</div>
    </section>
  )
}

function RowIcon({ icon }: { icon: ReactNode }) {
  return (
    <span className="flex-shrink-0 w-9 h-9 rounded-lg bg-green-950/50 flex items-center justify-center text-lg overflow-hidden">
      {icon}
    </span>
  )
}

function RowText({ title, hint }: { title: string; hint?: string }) {
  return (
    <span className="flex-1 min-w-0">
      <span className="block font-semibold leading-tight">{title}</span>
      {hint && <span className="block text-xs text-green-200 leading-snug mt-0.5 truncate">{hint}</span>}
    </span>
  )
}

function ToggleRow({ icon, title, hint, checked, onChange }: {
  icon: ReactNode
  title: string
  hint?: string
  checked: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <label className="flex items-center gap-3 px-3 py-2.5 cursor-pointer">
      <RowIcon icon={icon} />
      <RowText title={title} hint={hint} />
      <Toggle checked={checked} onChange={onChange} label={title} />
    </label>
  )
}

function LinkRow({ icon, title, hint, onClick }: { icon: ReactNode; title: string; hint?: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className="w-full flex items-center gap-3 px-3 py-2.5 text-left active:bg-green-700/60 transition-colors">
      <RowIcon icon={icon} />
      <RowText title={title} hint={hint} />
      <Chevron className="w-4 h-4 flex-shrink-0 text-green-300" />
    </button>
  )
}

// Each language named in itself, so anyone can find theirs
const LANGUAGES: { id: Lang; flag: string; name: string }[] = [
  { id: 'es', flag: '🇦🇷', name: 'Español' },
  { id: 'en', flag: '🇬🇧', name: 'English' },
]

function LanguagePicker({ value, onChange }: { value: Lang; onChange: (l: Lang) => void }) {
  return (
    <div className="grid grid-cols-2 gap-1.5 p-1.5" role="radiogroup">
      {LANGUAGES.map(l => {
        const selected = l.id === value
        return (
          <button
            key={l.id}
            role="radio"
            aria-checked={selected}
            lang={l.id}
            onClick={() => onChange(l.id)}
            className={`flex items-center justify-center gap-2 rounded-xl py-2.5 font-semibold transition active:scale-[0.97] ${
              selected ? 'bg-yellow-500 text-green-950 shadow' : 'text-green-100 active:bg-green-700/60'
            }`}
          >
            <span className="text-lg leading-none">{l.flag}</span>
            {l.name}
          </button>
        )
      })}
    </div>
  )
}

function Chevron({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 5l7 7-7 7" />
    </svg>
  )
}

function InstallSteps() {
  const t = useT()
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent)
  const isAndroid = /Android/.test(navigator.userAgent)
  // Each step is [before, bold part, after]
  const render = (steps: string[][]) => steps.map(([before, bold, after]) => <>{before}<strong>{bold}</strong>{after}</>)
  const iphone = <Steps key="ios" title={t.iphoneTitle} steps={render(t.iphoneSteps)} />
  const android = <Steps key="android" title={t.androidTitle} steps={render(t.androidSteps)} />
  const list = isIOS ? [iphone] : isAndroid ? [android] : [iphone, android]

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm text-green-200">{t.installIntro}</p>
      {list}
    </div>
  )
}

function Steps({ title, steps }: { title: string; steps: ReactNode[] }) {
  return (
    <section>
      <h3 className="px-1 mb-1.5 text-xs font-bold uppercase tracking-wider text-green-300">{title}</h3>
      <ol className="rounded-2xl bg-green-800/80 divide-y divide-green-700/60">
        {steps.map((step, i) => (
          <li key={i} className="flex items-center gap-3 px-3 py-3">
            <span className="flex-shrink-0 w-7 h-7 rounded-full bg-yellow-500 text-green-950 text-sm font-black flex items-center justify-center">
              {i + 1}
            </span>
            <span className="text-green-50">{step}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}
