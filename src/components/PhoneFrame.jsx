import { Smartphone } from 'lucide-react'
import PrototypeRenderer from './PrototypeRenderer'
import ShareButton from './ShareButton'

export default function PhoneFrame({ prototype, streaming }) {
  return (
    <div className="flex flex-col items-center justify-center h-full select-none">
      <div className="relative phone-glow">
        {/* Phone shell */}
        <div
          className="relative bg-gray-900 rounded-[44px] border-2 border-gray-700 overflow-hidden"
          style={{ width: 300, height: 620 }}
        >
          {/* Status bar */}
          <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-6 pt-3 pb-1 pointer-events-none">
            <span className="text-white text-[10px] font-semibold">9:41</span>
            <div className="absolute left-1/2 -translate-x-1/2 w-20 h-5 bg-black rounded-full" />
            <div className="flex items-center gap-0.5">
              <span className="text-white text-[10px] font-semibold">●●●</span>
            </div>
          </div>

          {/* Dynamic island */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-5 bg-black rounded-full z-30 pointer-events-none" />

          {/* Screen */}
          <div className="absolute inset-0 pt-10 bg-gray-950 flex flex-col overflow-hidden">
            {streaming ? (
              <LoadingState />
            ) : prototype ? (
              <PrototypeRenderer prototype={prototype} />
            ) : (
              <EmptyState />
            )}
          </div>
        </div>

        {/* Home indicator */}
        <div className="mt-2 mx-auto w-24 h-1 rounded-full bg-gray-600" />
      </div>

      {prototype && !streaming && (
        <div className="mt-4 flex flex-col items-center gap-2">
          <p className="text-gray-600 text-xs text-center">
            Auf Buttons tippen zum Navigieren
          </p>
          <ShareButton prototype={prototype} />
        </div>
      )}
    </div>
  )
}

function LoadingState() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-4 px-8">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-4 border-indigo-500/30 animate-ping" />
        <div className="absolute inset-2 rounded-full border-4 border-indigo-500/50 animate-ping animation-delay-200" />
        <div className="absolute inset-0 flex items-center justify-center">
          <Smartphone size={28} className="text-indigo-400" />
        </div>
      </div>
      <div className="text-center">
        <p className="text-white font-semibold text-sm">Building prototype…</p>
        <p className="text-gray-500 text-xs mt-1">AI is designing your app</p>
      </div>
    </div>
  )
}

function EmptyState() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-3 px-8 text-center">
      <Smartphone size={36} className="text-gray-700" />
      <p className="text-gray-600 text-sm leading-snug">
        Your interactive prototype<br />will appear here
      </p>
    </div>
  )
}
