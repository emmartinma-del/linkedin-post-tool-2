import { useState } from 'react'
import { Copy, CheckCheck } from 'lucide-react'

export default function PostPreview({ post, streaming, streamText, concept }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    await navigator.clipboard.writeText(post)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (streaming) {
    return (
      <div className="bg-gray-800 border border-gray-700 rounded-2xl p-5 space-y-3">
        <div className="flex items-center gap-2 text-indigo-400 text-sm font-medium">
          <div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
          Generating your concept…
        </div>
        <pre className="text-gray-400 text-xs whitespace-pre-wrap font-mono leading-relaxed streaming-cursor max-h-48 overflow-hidden">
          {streamText.slice(0, 280)}{streamText.length > 280 ? '…' : ''}
        </pre>
      </div>
    )
  }

  if (!post) return null

  return (
    <div className="space-y-3">
      {concept && (
        <div className="bg-indigo-950 border border-indigo-800/60 rounded-xl p-4 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="text-indigo-300 font-semibold text-sm">{concept.title}</div>
              <div className="text-indigo-400/70 text-xs mt-0.5">{concept.tagline}</div>
            </div>
            <span className="text-[10px] bg-indigo-600/40 text-indigo-300 px-2 py-0.5 rounded-full whitespace-nowrap">
              Concept
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 pt-1">
            <div className="bg-black/20 rounded-lg p-2.5">
              <div className="text-gray-500 text-[10px] uppercase tracking-wide mb-1">Problem</div>
              <div className="text-gray-300 text-xs leading-snug">{concept.problem}</div>
            </div>
            <div className="bg-black/20 rounded-lg p-2.5">
              <div className="text-gray-500 text-[10px] uppercase tracking-wide mb-1">Solution</div>
              <div className="text-gray-300 text-xs leading-snug">{concept.solution}</div>
            </div>
          </div>
        </div>
      )}

      <div className="bg-gray-800 border border-gray-700 rounded-2xl overflow-hidden">
        {/* LinkedIn-style header */}
        <div className="bg-[#0a66c2] px-5 py-3 flex items-center gap-2">
          <svg className="w-4 h-4 text-white fill-current" viewBox="0 0 24 24">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
          </svg>
          <span className="text-white text-sm font-medium">LinkedIn Post Preview</span>
        </div>

        <div className="p-5">
          <pre className="text-gray-200 text-sm whitespace-pre-wrap leading-relaxed max-h-72 overflow-y-auto scrollbar-thin">
            {post}
          </pre>
        </div>

        <div className="border-t border-gray-700 px-5 py-3 flex justify-end">
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 text-sm bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition cursor-pointer"
          >
            {copied
              ? <><CheckCheck size={14} className="text-green-400" /> Copied!</>
              : <><Copy size={14} /> Copy Post</>
            }
          </button>
        </div>
      </div>
    </div>
  )
}
