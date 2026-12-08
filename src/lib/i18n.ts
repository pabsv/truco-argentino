import { useSyncExternalStore } from 'react'

// App language: Spanish or English, picked in Settings > Idioma. Stored per
// device; the first visit follows the phone's language (Spanish phones get
// Spanish, everyone else English). Every user facing string lives here, so
// adding a line of UI means adding it to both dictionaries.

export type Lang = 'es' | 'en'
export type TeamKey = 'nosotros' | 'ellos' | 'otros'

const STORAGE_KEY = 'truco-lang'

const es = {
  locale: 'es-AR',
  teams: { nosotros: 'Nosotros', ellos: 'Ellos', otros: 'Otros' } as Record<TeamKey, string>,
  // Joins saved players into a team name ("Pablo y Juan")
  and: ' y ',

  // Header and scoreboard
  cardOrder: 'Orden de las cartas',
  settings: 'Ajustes',
  logoAlt: 'Ancho de Basto',
  switchSides: '⇄ Cambiar de lado',
  moveToOtherSide: 'Mover al otro lado',
  tapOutsideToCancel: 'Tocá afuera para cancelar',
  backToGame: '↩ Volver a la partida',
  discardLastGame: 'Descartar partida anterior',
  newGame: 'Nueva Partida',
  wins: (name: string) => `¡${name} ganan!`,
  seeSummary: 'Ver resumen',
  taunt: (loser: string, taunt: string) => `¡${loser}, ${taunt}!`,
  taunts: [
    'a lavar los platos 🧽',
    'paga el asado 🍖',
    'paga las birras 🍺',
    'a practicar al solitario 🃏',
    'qué baile te pegaron 💃',
    'mejor jugá a la escoba 🧹',
    'ni con el ancho te salvás 😂',
  ],
  streak: {
    legend: '👑 ¡Leyenda!',
    unstoppable: '⚡ ¡Imparables!',
    hurricane: '🌪️ ¡Huracán!',
    beating: '🚀 ¡Qué paliza!',
    sixSeven: '🫴 ¡SEIS SIETE! 🫴',
    six: '6️⃣… ¿y? 👀',
    letsGo: '💥 ¡Vamooo!',
  },
  sixSevenStreakOf: '★ RACHA DE ★',
  sixSevenShout: '¡¡SEIS SIETEEEEE!!',
  sixSevenShrug: '¿Es mucho? ¿Es poco? Sí. 🤷',
  sixSevenMelons: (team: string) => `${team} anda pesando melones 🍈🍈`,
  buenasShout: '⚡ ¡A LAS BUENAS! ⚡',
  buenasTeam: (team: string) => `${team} ya está en las buenas`,
  winner: '★ ★ ★ ¡GANADOR! ★ ★ ★',
  strike: '¡STRIKE!',
  tapToContinue: 'toca para continuar',

  // Game summary and the share image
  comeback: '💪 Remontada',
  comebackValue: (n: number) => `de ${n} abajo`,
  duration: '⏱ Duración',
  bestRun: '🔥 Mejor racha',
  leadChanges: '🔄 Cambios de líder',
  maxLead: '📈 Máx. ventaja',
  howItWent: 'Cómo fue la partida',
  chartLabel: 'Progresión de puntos',
  leadChange: 'cambio de líder',
  shareResult: '📤 Compartir resultado',
  imageSaved: 'Imagen guardada',
  fixScores: 'Corregir puntos',
  scoreJoin: ' a ',
  shareText: (headline: string, score: string, url: string) => `${headline} ${score} al truco 🏆 ${url}`,
  shareFooter: (host: string) => `Anotá tus partidas en ${host}`,
  shareFileName: 'truco-resultado.png',

  // Team picker
  whoPlays: '¿Quién juega?',
  done: 'Listo',
  edit: 'Editar',
  noPlayersYet: 'Todavía no hay jugadores guardados. Agregá a tus amigos abajo y quedan guardados en este teléfono.',
  newPlayer: 'Nuevo jugador',
  savePlayer: '+ Guardar',
  teamName: 'Nombre del equipo',

  // Card order
  cardLabel: (n: number, suit: string) => `${n} de ${suit}`,
  suits: { espada: 'espada', basto: 'basto', oro: 'oro', copa: 'copa' } as Record<string, string>,

  // Settings
  pages: { home: 'Ajustes', skins: 'Skins', share: 'Compartir la app', install: 'Pantalla de inicio' },
  cardOrderHint: 'Qué carta le gana a cuál',
  groupGame: 'Partida',
  threeTeams: 'Tres equipos',
  threeTeamsHint: 'Agrega la columna Otros',
  streaks: 'Rachas',
  streaksHint: 'Carteles al encadenar 3 puntos',
  crazy67: '67 loco',
  crazy67Hint: 'Pantalla completa al encadenar 7 puntos',
  groupLook: 'Apariencia',
  custom: 'A medida',
  groupLanguage: 'Idioma · Language',
  groupShare: 'Compartir',
  shareApp: 'Compartir la app',
  shareAppHint: 'QR y link para tus amigos',
  install: 'Instalar en el teléfono',
  installHint: 'Ícono en la pantalla de inicio',
  installIntro: 'Queda como un ícono más, abre a pantalla completa y sin la barra del navegador.',
  iphoneTitle: 'iPhone (solo Safari)',
  iphoneSteps: [
    ['Abrí la app en ', 'Safari'],
    ['Tocá ', '⋯', ' (tres puntos)'],
    ['Tocá ', 'Compartir'],
    ['Tocá ', '⋯ Más'],
    ['Tocá ', 'Agregar a inicio'],
  ],
  androidTitle: 'Android (Chrome)',
  androidSteps: [
    ['Tocá el menú ', '⋮', ' arriba a la derecha'],
    ['Tocá ', 'Agregar a la pantalla principal'],
  ],

  // Share the app
  shareAppText: 'Anotador de truco: abrí el link y agregalo a tu pantalla de inicio',
  qrLabel: 'Código QR con el link de la app',
  scanHint: 'Que lo escaneen con la cámara del teléfono',
  share: 'Compartir',
  copied: 'Copiado ✓',
  copyLink: 'Copiar link',

  // Skins
  preview: 'Vista previa',
  background: 'Fondo',
  customBackground: 'Fondo a elección',
  sticks: 'Palitos',
  headColor: 'Color de la cabeza',
  color: 'Color',
  original: 'Original',
  originalColor: 'Color original',
  customColor: 'Color a elección',
  // Skin names by id; empty means the name in lib/skins.ts
  skinNames: {} as Record<string, string>,
  stickHints: {} as Record<string, string>,
}

export type Strings = typeof es

const en: Strings = {
  locale: 'en-US',
  teams: { nosotros: 'Us', ellos: 'Them', otros: 'Others' },
  and: ' & ',

  cardOrder: 'Card order',
  settings: 'Settings',
  logoAlt: 'Ace of clubs',
  switchSides: '⇄ Switch sides',
  moveToOtherSide: 'Move to the other side',
  tapOutsideToCancel: 'Tap outside to cancel',
  backToGame: '↩ Back to the game',
  discardLastGame: 'Discard the previous game',
  newGame: 'New Game',
  wins: (name: string) => `${name} won!`,
  seeSummary: 'See summary',
  taunt: (loser: string, taunt: string) => `${loser}, ${taunt}!`,
  taunts: [
    'go wash the dishes 🧽',
    'the barbecue is on you 🍖',
    'the beers are on you 🍺',
    'go practice solitaire 🃏',
    'what a beating 💃',
    'maybe try Go Fish 🧹',
    'not even the ace of clubs can save you 😂',
  ],
  streak: {
    legend: '👑 Legend!',
    unstoppable: '⚡ Unstoppable!',
    hurricane: '🌪️ Hurricane!',
    beating: '🚀 What a beating!',
    sixSeven: '🫴 SIX SEVEN! 🫴',
    six: '6️⃣… and? 👀',
    letsGo: "💥 Let's gooo!",
  },
  sixSevenStreakOf: '★ STREAK OF ★',
  sixSevenShout: 'SIX SEVENNNNN!!',
  sixSevenShrug: 'Is it a lot? Is it a little? Yes. 🤷',
  sixSevenMelons: (team: string) => `${team} is weighing melons 🍈🍈`,
  buenasShout: '⚡ HALFWAY THERE! ⚡',
  buenasTeam: (team: string) => `${team} made it to the good half`,
  winner: '★ ★ ★ WINNER! ★ ★ ★',
  strike: 'STRIKE!',
  tapToContinue: 'tap to continue',

  comeback: '💪 Comeback',
  comebackValue: (n: number) => `from ${n} down`,
  duration: '⏱ Duration',
  bestRun: '🔥 Best streak',
  leadChanges: '🔄 Lead changes',
  maxLead: '📈 Biggest lead',
  howItWent: 'How the game went',
  chartLabel: 'Score progression',
  leadChange: 'lead change',
  shareResult: '📤 Share result',
  imageSaved: 'Image saved',
  fixScores: 'Fix scores',
  scoreJoin: ' to ',
  shareText: (headline: string, score: string, url: string) => `${headline} ${score} at truco 🏆 ${url}`,
  shareFooter: (host: string) => `Keep score at ${host}`,
  shareFileName: 'truco-result.png',

  whoPlays: "Who's playing?",
  done: 'Done',
  edit: 'Edit',
  noPlayersYet: 'No saved players yet. Add your friends below and they stay saved on this phone.',
  newPlayer: 'New player',
  savePlayer: '+ Save',
  teamName: 'Team name',

  cardLabel: (n: number, suit: string) => `${n} of ${suit}`,
  suits: { espada: 'swords', basto: 'clubs', oro: 'coins', copa: 'cups' },

  pages: { home: 'Settings', skins: 'Skins', share: 'Share the app', install: 'Home screen' },
  cardOrderHint: 'Which card beats which',
  groupGame: 'Game',
  threeTeams: 'Three teams',
  threeTeamsHint: 'Adds the Others column',
  streaks: 'Streaks',
  streaksHint: 'Banners on a 3 point run',
  crazy67: 'Crazy 67',
  crazy67Hint: 'Full screen show on a 7 point streak',
  groupLook: 'Look',
  custom: 'Custom',
  groupLanguage: 'Idioma · Language',
  groupShare: 'Share',
  shareApp: 'Share the app',
  shareAppHint: 'QR code and link for your friends',
  install: 'Install on your phone',
  installHint: 'Icon on the home screen',
  installIntro: 'It sits there like any other app, opens full screen and without the browser bar.',
  iphoneTitle: 'iPhone (Safari only)',
  iphoneSteps: [
    ['Open the app in ', 'Safari'],
    ['Tap ', '⋯', ' (three dots)'],
    ['Tap ', 'Share'],
    ['Tap ', '⋯ More'],
    ['Tap ', 'Add to Home Screen'],
  ],
  androidTitle: 'Android (Chrome)',
  androidSteps: [
    ['Tap the ', '⋮', ' menu at the top right'],
    ['Tap ', 'Add to Home screen'],
  ],

  shareAppText: 'Truco scorekeeper: open the link and add it to your home screen',
  qrLabel: 'QR code with the app link',
  scanHint: 'Have them scan it with their phone camera',
  share: 'Share',
  copied: 'Copied ✓',
  copyLink: 'Copy link',

  preview: 'Preview',
  background: 'Background',
  customBackground: 'Custom background',
  sticks: 'Sticks',
  headColor: 'Head colour',
  color: 'Colour',
  original: 'Original',
  originalColor: 'Original colour',
  customColor: 'Custom colour',
  skinNames: {
    // Presets
    clasico: 'Classic',
    bar: 'Bar',
    pizarron: 'Blackboard',
    boliche: 'Nightclub',
    bodegon: 'Tavern',
    pecera: 'Fishbowl',
    // Backgrounds
    pano: 'Green felt',
    madera: 'Wood',
    pizarra: 'Slate',
    noche: 'Night',
    bordo: 'Burgundy',
    petroleo: 'Teal',
    carbon: 'Charcoal',
    custom: 'Custom',
    // Stick styles
    linea: 'Lines',
    fosforo: 'Matches',
    tiza: 'Chalk',
    neon: 'Neon',
  },
  stickHints: {
    linea: 'Yellow strokes, the usual',
    fosforo: 'Like on the bar table',
    tiza: 'By hand, on the blackboard',
    neon: 'Glows in the dark',
  },
}

const DICTS: Record<Lang, Strings> = { es, en }

function read(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'es' || saved === 'en') return saved
  } catch {
    // private mode: fall through to the phone's language
  }
  const langs = navigator.languages?.length ? navigator.languages : [navigator.language]
  return langs[0]?.toLowerCase().startsWith('es') ? 'es' : 'en'
}

let current: Lang = read()
const listeners = new Set<() => void>()

function applyLang(lang: Lang) {
  document.documentElement.lang = lang
}

export function setLang(lang: Lang) {
  current = lang
  try {
    localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    // private mode: the language still applies for this session
  }
  applyLang(lang)
  listeners.forEach(l => l())
}

export function getLang(): Lang {
  return current
}

export function useLang(): Lang {
  return useSyncExternalStore(
    cb => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    () => current,
  )
}

// Strings for the current language, re-rendering when it changes
export function useT(): Strings {
  return DICTS[useLang()]
}

// Same, outside React (the share image)
export function strings(): Strings {
  return DICTS[current]
}

// Display name for a skin, background or stick style
export function skinName(t: Strings, item: { id: string; name: string }): string {
  return t.skinNames[item.id] ?? item.name
}

// A team still on a default name ("Nosotros", "Them") gets the default of the
// current language; names people typed stay as they are
export function localizeTeamName(name: string, t: Strings): string {
  for (const dict of Object.values(DICTS)) {
    for (const key of Object.keys(dict.teams) as TeamKey[]) {
      if (dict.teams[key] === name) return t.teams[key]
    }
  }
  return name
}

applyLang(current)
