// Renders the end-of-game result as a 1080x1920 story image (Instagram,
// WhatsApp status) and shares it through the phone's share sheet. Drawn on a
// plain canvas so it needs no extra libraries; colours follow the active skin
// by reading the --color-green-* variables the skins override.

import { teamColor } from './teamColors'
import { strings } from './i18n'

export interface ShareTeam {
  name: string
  score: number
}

export interface ShareStat {
  label: string
  value: string
  color?: string
}

export interface ShareCardInput {
  teams: ShareTeam[]
  winner: number
  headline: string
  taunt?: string | null
  timeline: number[][]
  stats: ShareStat[]
}

const W = 1080
const H = 1920
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'

// Canvas ignores colours it can't parse, so set the fallback first and let the
// CSS value (oklch on the default skin) override it when the browser knows it
function themeColor(ctx: CanvasRenderingContext2D, shade: number, fallback: string): string {
  const value = getComputedStyle(document.documentElement).getPropertyValue(`--color-green-${shade}`).trim()
  ctx.fillStyle = fallback
  if (value) ctx.fillStyle = value
  const parsed = ctx.fillStyle
  return typeof parsed === 'string' ? parsed : fallback
}

function font(size: number, weight = 700) {
  return `${weight} ${size}px ${FONT}`
}

// Largest size up to `max` at which the text fits `width`
function fitFont(ctx: CanvasRenderingContext2D, text: string, width: number, max: number, weight = 800): number {
  let size = max
  ctx.font = font(size, weight)
  while (size > 24 && ctx.measureText(text).width > width) {
    size -= 4
    ctx.font = font(size, weight)
  }
  return size
}

function ellipsize(ctx: CanvasRenderingContext2D, text: string, width: number): string {
  if (ctx.measureText(text).width <= width) return text
  let t = text
  while (t.length > 1 && ctx.measureText(`${t}…`).width > width) t = t.slice(0, -1)
  return `${t}…`
}

function wrap(ctx: CanvasRenderingContext2D, text: string, width: number, maxLines: number): string[] {
  const words = text.split(/\s+/)
  const lines: string[] = []
  let line = ''
  for (const word of words) {
    const next = line ? `${line} ${word}` : word
    if (ctx.measureText(next).width <= width || !line) line = next
    else {
      lines.push(line)
      line = word
    }
  }
  if (line) lines.push(line)
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines)
    kept[maxLines - 1] = ellipsize(ctx, `${kept[maxLines - 1]} ${lines.slice(maxLines).join(' ')}`, width)
    return kept
  }
  return lines
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function drawChart(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  timeline: number[][],
  winner: number,
  muted: string,
) {
  const n = timeline.length
  const padL = 56
  const px = (i: number) => x + padL + (i / (n - 1)) * (w - padL - 16)
  const py = (score: number) => y + 16 + (1 - score / 30) * (h - 32)

  ctx.font = font(26, 600)
  ctx.textBaseline = 'middle'
  ctx.textAlign = 'left'
  for (const v of [0, 15, 30]) {
    ctx.strokeStyle = 'rgba(255,255,255,' + (v === 15 ? 0.25 : 0.1) + ')'
    ctx.lineWidth = 2
    ctx.setLineDash(v === 15 ? [12, 9] : [])
    ctx.beginPath()
    ctx.moveTo(x + padL, py(v))
    ctx.lineTo(x + w - 16, py(v))
    ctx.stroke()
    ctx.fillStyle = muted
    ctx.fillText(String(v), x, py(v))
  }
  ctx.setLineDash([])

  const trace = (ti: number) => {
    timeline.forEach((s, i) => (i ? ctx.lineTo(px(i), py(s[ti])) : ctx.moveTo(px(i), py(s[ti]))))
  }

  if (winner >= 0) {
    const grad = ctx.createLinearGradient(0, y, 0, y + h)
    grad.addColorStop(0, teamColor(winner) + '59')
    grad.addColorStop(1, teamColor(winner) + '00')
    ctx.beginPath()
    trace(winner)
    ctx.lineTo(px(n - 1), py(0))
    ctx.lineTo(px(0), py(0))
    ctx.closePath()
    ctx.fillStyle = grad
    ctx.fill()
  }

  const order = timeline[0].map((_, i) => i).sort((a, b) => (a === winner ? 1 : b === winner ? -1 : a - b))
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  for (const ti of order) {
    ctx.beginPath()
    trace(ti)
    ctx.strokeStyle = teamColor(ti)
    ctx.globalAlpha = ti === winner ? 1 : 0.8
    ctx.lineWidth = ti === winner ? 9 : 6
    ctx.stroke()
    ctx.globalAlpha = 1
    ctx.beginPath()
    ctx.arc(px(n - 1), py(timeline[n - 1][ti]), ti === winner ? 12 : 9, 0, Math.PI * 2)
    ctx.fillStyle = teamColor(ti)
    ctx.fill()
  }
}

export function renderShareCard(input: ShareCardInput): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')!
  const t = strings()

  const c950 = themeColor(ctx, 950, '#052e16')
  const c900 = themeColor(ctx, 900, '#14532d')
  const c800 = themeColor(ctx, 800, '#166534')
  const c300 = themeColor(ctx, 300, '#86efac')
  const c200 = themeColor(ctx, 200, '#bbf7d0')
  const winColor = input.winner >= 0 ? teamColor(input.winner) : '#fbbf24'

  // Felt background with a soft glow in the winner's colour
  const bg = ctx.createLinearGradient(0, 0, 0, H)
  bg.addColorStop(0, c800)
  bg.addColorStop(0.55, c900)
  bg.addColorStop(1, c950)
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, W, H)
  const glow = ctx.createRadialGradient(W / 2, 520, 0, W / 2, 520, 620)
  glow.addColorStop(0, winColor + '40')
  glow.addColorStop(1, winColor + '00')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, W, H)

  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'

  // Measure first so the block sits centred in the part stories leave free
  // (they cover roughly the top 250px and the bottom 250px with their own UI)
  ctx.font = font(44, 700)
  const tauntLines = input.taunt ? wrap(ctx, input.taunt, 900, 2) : []
  const showChart = input.timeline.length >= 3
  const stats = input.stats.slice(0, 4)
  const statRows = Math.ceil(stats.length / 2)
  const contentH =
    300 + tauntLines.length * 56 + 270 + (showChart ? 420 : 0) + (statRows ? statRows * 134 - 16 : 0)
  let y = 250 + Math.max(0, (1360 - contentH) / 2)

  ctx.fillStyle = c300
  ctx.font = font(40, 800)
  ctx.letterSpacing = '12px'
  ctx.fillText('TRUCO', W / 2 + 6, y + 36)
  ctx.letterSpacing = '0px'

  ctx.font = font(110, 400)
  ctx.fillText('🏆', W / 2, y + 160)

  fitFont(ctx, input.headline, 940, 92)
  ctx.fillStyle = winColor
  ctx.fillText(input.headline, W / 2, y + 272)
  y += 300

  ctx.font = font(44, 700)
  ctx.fillStyle = '#fde047'
  for (const line of tauntLines) {
    y += 56
    ctx.fillText(line, W / 2, y - 8)
  }

  // Final score: one column per team
  const cols = input.teams.length
  const colW = 960 / cols
  input.teams.forEach((team, i) => {
    const cx = 60 + colW * (i + 0.5)
    ctx.globalAlpha = i === input.winner ? 1 : 0.65
    ctx.fillStyle = teamColor(i)
    ctx.font = font(cols > 2 ? 160 : 190, 900)
    ctx.fillText(String(team.score), cx, y + 185)
    ctx.font = font(40, 700)
    ctx.fillText(ellipsize(ctx, team.name, colW - 40), cx, y + 238)
    ctx.globalAlpha = 1
  })
  y += 270

  // How the game went, when there's enough of it to draw
  if (showChart) {
    const boxH = 392
    roundRect(ctx, 60, y, 960, boxH, 36)
    ctx.fillStyle = c950
    ctx.globalAlpha = 0.6
    ctx.fill()
    ctx.globalAlpha = 1
    ctx.textAlign = 'left'
    ctx.font = font(32, 700)
    ctx.fillStyle = c300
    ctx.fillText(t.howItWent, 100, y + 58)
    drawChart(ctx, 100, y + 84, 880, boxH - 110, input.timeline, input.winner, c300)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'alphabetic'
    y += boxH + 28
  }

  // Up to four highlight cards in a 2x2 grid
  stats.forEach((s, i) => {
    const cx = 60 + (i % 2) * 492
    const cy = y + Math.floor(i / 2) * 134
    roundRect(ctx, cx, cy, 468, 118, 28)
    ctx.fillStyle = c800
    ctx.globalAlpha = 0.7
    ctx.fill()
    ctx.globalAlpha = 1
    ctx.textAlign = 'left'
    ctx.font = font(28, 600)
    ctx.fillStyle = c300
    ctx.fillText(ellipsize(ctx, s.label, 420), cx + 26, cy + 44)
    ctx.font = font(40, 800)
    ctx.fillStyle = s.color ?? '#ffffff'
    ctx.fillText(ellipsize(ctx, s.value, 420), cx + 26, cy + 94)
  })

  // Footer, kept above the story reply bar
  ctx.textAlign = 'center'
  ctx.font = font(32, 600)
  ctx.fillStyle = c200
  const date = new Date().toLocaleDateString(t.locale, { day: 'numeric', month: 'long', year: 'numeric' })
  ctx.fillText(date, W / 2, H - 250)
  ctx.font = font(36, 800)
  ctx.fillStyle = '#fbbf24'
  ctx.fillText(t.shareFooter(window.location.host), W / 2, H - 198)

  return canvas
}

export function canvasToFile(canvas: HTMLCanvasElement): Promise<File | null> {
  return new Promise(resolve => {
    canvas.toBlob(blob => {
      resolve(blob ? new File([blob], strings().shareFileName, { type: 'image/png' }) : null)
    }, 'image/png')
  })
}

// Shares the image when the browser can share files (phones), otherwise
// downloads it.
export async function shareResult(file: File, text: string): Promise<'shared' | 'downloaded' | 'cancelled'> {
  const data: ShareData = { files: [file], text }
  if (typeof navigator.canShare === 'function' && navigator.canShare(data)) {
    try {
      await navigator.share(data)
      return 'shared'
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return 'cancelled'
      // Some apps reject text next to files; retry with the image alone
      try {
        await navigator.share({ files: [file] })
        return 'shared'
      } catch {
        return 'cancelled'
      }
    }
  }
  const url = URL.createObjectURL(file)
  const a = document.createElement('a')
  a.href = url
  a.download = file.name
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
  return 'downloaded'
}
