import { useState } from 'react'
import { Share2, Check, AlertCircle } from 'lucide-react'

export default function ShareButton({ prototype }) {
  const [state, setState] = useState('idle') // idle | copied | error

  async function handleShare() {
    try {
      const encoded = btoa(encodeURIComponent(JSON.stringify(prototype)))
      const url = `${window.location.origin}/view?p=${encoded}`
      await navigator.clipboard.writeText(url)
      setState('copied')
      setTimeout(() => setState('idle'), 2500)
    } catch {
      setState('error')
      setTimeout(() => setState('idle'), 2500)
    }
  }

  const label =
    state === 'copied' ? 'Link kopiert!' :
    state === 'error'  ? 'Kopieren fehlgeschlagen' :
    'Prototype teilen'

  const Icon = state === 'copied' ? Check : state === 'error' ? AlertCircle : Share2

  return (
    <button
      onClick={handleShare}
      disabled={state !== 'idle'}
      className="flex items-center gap-2 text-xs px-4 py-2 rounded-xl border transition cursor-pointer
        border-indigo-500/50 text-indigo-400 hover:bg-indigo-500/10 hover:border-indigo-400
        disabled:opacity-60 disabled:cursor-default"
    >
      <Icon size={13} />
      {label}
    </button>
  )
}
