import { useState, useRef, useCallback } from 'react'
import { generateContent } from '../api/claude'

export function useGenerate() {
  const [status, setStatus] = useState('idle') // idle | streaming | success | error
  const [streamText, setStreamText] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const abortRef = useRef(null)

  const generate = useCallback(async (appName) => {
    if (abortRef.current) abortRef.current.abort()
    const controller = new AbortController()
    abortRef.current = controller

    setStatus('streaming')
    setStreamText('')
    setResult(null)
    setError(null)

    try {
      const parsed = await generateContent(
        appName,
        (delta) => setStreamText(delta),
        controller.signal
      )
      setResult(parsed)
      setStatus('success')
    } catch (err) {
      if (err.name === 'AbortError') return
      setError(err.message || 'Generation failed. Check your API key and try again.')
      setStatus('error')
    }
  }, [])

  const reset = useCallback(() => {
    if (abortRef.current) abortRef.current.abort()
    setStatus('idle')
    setStreamText('')
    setResult(null)
    setError(null)
  }, [])

  return { status, streamText, result, error, generate, reset }
}
