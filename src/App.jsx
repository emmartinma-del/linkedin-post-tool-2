import { Routes, Route } from 'react-router-dom'
import { useGenerate } from './hooks/useGenerate'
import AppInput from './components/AppInput'
import PostPreview from './components/PostPreview'
import PhoneFrame from './components/PhoneFrame'
import ViewPage from './pages/ViewPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MainPage />} />
      <Route path="/view" element={<ViewPage />} />
    </Routes>
  )
}

function MainPage() {
  const { status, streamText, result, error, generate, reset } = useGenerate()

  const isStreaming = status === 'streaming'
  const isSuccess = status === 'success'

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      <header className="border-b border-gray-800 px-6 py-4 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-sm">
            LI
          </div>
          <span className="font-semibold text-white">Post Genius</span>
          <span className="text-xs text-gray-500 bg-gray-800 px-2 py-0.5 rounded-full">
            for Mobile Apps
          </span>
        </div>
        <span className="text-xs text-gray-600">Powered by Claude</span>
      </header>

      <main className="flex-1 flex overflow-hidden">
        <div className="w-[460px] flex-shrink-0 flex flex-col border-r border-gray-800 overflow-y-auto scrollbar-thin p-6 space-y-6">
          <AppInput onGenerate={generate} onReset={reset} status={status} />

          {status === 'error' && error && (
            <div className="bg-red-950 border border-red-800 rounded-xl p-4 text-red-300 text-sm">
              <strong className="block mb-1">Error</strong>
              {error}
            </div>
          )}

          {(isStreaming || isSuccess) && (
            <PostPreview
              post={isSuccess ? result?.linkedinPost : null}
              streaming={isStreaming}
              streamText={streamText}
              concept={isSuccess ? result?.concept : null}
            />
          )}
        </div>

        <div className="flex-1 bg-gray-950 p-6 flex items-center justify-center overflow-hidden">
          <PhoneFrame
            prototype={isSuccess ? result?.prototype : null}
            streaming={isStreaming}
          />
        </div>
      </main>
    </div>
  )
}
