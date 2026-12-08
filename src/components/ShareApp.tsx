import { useMemo, useState } from 'react'
import qrcode from 'qrcode-generator'

const SHARE_TEXT = 'Anotador de truco: abrí el link y agregalo a tu pantalla de inicio'

function QRCode({ value }: { value: string }) {
  const { size, path } = useMemo(() => {
    const qr = qrcode(0, 'M')
    qr.addData(value)
    qr.make()
    const n = qr.getModuleCount()
    let d = ''
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (qr.isDark(r, c)) d += `M${c} ${r}h1v1h-1z`
      }
    }
    return { size: n, path: d }
  }, [value])

  const pad = 2
  return (
    <svg
      viewBox={`${-pad} ${-pad} ${size + pad * 2} ${size + pad * 2}`}
      className="w-56 h-56 max-w-full rounded-2xl bg-white shadow-lg"
      shapeRendering="crispEdges"
      role="img"
      aria-label="Código QR con el link de la app"
    >
      <path d={path} fill="#14532d" />
    </svg>
  )
}

export function ShareApp() {
  const url = `${window.location.origin}/`
  const [copied, setCopied] = useState(false)
  const canShare = typeof navigator.share === 'function'

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      const el = document.createElement('textarea')
      el.value = url
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      el.remove()
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  const share = async () => {
    try {
      await navigator.share({ title: 'Truco', text: SHARE_TEXT, url })
    } catch {
      // user dismissed the share sheet
    }
  }

  return (
    <div className="flex flex-col items-center text-center">
      <p className="text-sm text-green-200 mb-4">Que lo escaneen con la cámara del teléfono</p>
      <QRCode value={url} />
      <p className="mt-3 text-sm font-semibold text-green-100 break-all">{url.replace(/^https?:\/\//, '').replace(/\/$/, '')}</p>
      <div className="mt-6 w-full flex flex-col gap-2">
        {canShare && (
          <button
            onClick={share}
            className="w-full py-3 bg-yellow-500 hover:bg-yellow-400 active:bg-yellow-300 text-green-950 rounded-xl font-bold transition active:scale-[0.98]"
          >
            Compartir
          </button>
        )}
        <button
          onClick={copy}
          className={`w-full py-3 rounded-xl font-bold transition active:scale-[0.98] ${
            canShare
              ? 'bg-green-800 hover:bg-green-700 active:bg-green-600'
              : 'bg-yellow-500 hover:bg-yellow-400 active:bg-yellow-300 text-green-950'
          }`}
        >
          {copied ? 'Copiado ✓' : 'Copiar link'}
        </button>
      </div>
    </div>
  )
}
