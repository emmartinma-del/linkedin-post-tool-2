import { useState } from 'react'
import { Sparkles, RotateCcw } from 'lucide-react'

const EXAMPLES = ['Uber', 'Instagram', 'Google Maps', 'Spotify', 'Airbnb', 'Duolingo', 'WhatsApp']

export default function AppInput({ onGenerate, onReset, status }) {
  const [value, setValue] = useState('')
  const isLoading = status === 'streaming'

  function handleSubmit(e) {
    e.preventDefault()
    if (!value.trim() || isLoading) return
    onGenerate(value.trim())
  }

  function handlePill(app) {
    setValue(app)
    if (!isLoading) onGenerate(app)
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-white mb-1">LinkedIn Post Genius</h1>
        <p className="text-gray-400 text-sm">
          Enter any mobile app — get a viral "out of the box" concept post + interactive prototype.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          value={value}
          onChange={e => setValue(e.target.value)}
          placeholder="e.g. Uber, Instagram, Google Maps..."
          className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={!value.trim() || isLoading}
          className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-white px-5 py-3 rounded-xl font-semibold flex items-center gap-2 transition"
        >
          <Sparkles size={16} />
          {isLoading ? 'Generating…' : 'Generate'}
        </button>
        {status !== 'idle' && (
          <button
            type="button"
            onClick={onReset}
            title="Reset"
            className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-3 rounded-xl transition"
          >
            <RotateCcw size={16} />
          </button>
        )}
      </form>

      <div className="flex flex-wrap gap-2">
        {EXAMPLES.map(app => (
          <button
            key={app}
            onClick={() => handlePill(app)}
            disabled={isLoading}
            className="text-xs bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-300 px-3 py-1.5 rounded-full transition disabled:opacity-40 cursor-pointer"
          >
            {app}
          </button>
        ))}
      </div>
    </div>
  )
}
