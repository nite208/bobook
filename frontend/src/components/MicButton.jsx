import { useEffect, useRef, useState } from 'react'
import { startListening, supportsListening } from '../lib/speech.js'

export default function MicButton({ onMessage, onInterim }) {
  const session = useRef(null)
  const [lang, setLang] = useState('en-IN')
  const [draft, setDraft] = useState('')
  const [listening, setListening] = useState(false)
  const [notice, setNotice] = useState('')
  const available = supportsListening()

  useEffect(() => () => {
    const current = session.current
    if (current) {
      current.onresult = current.onerror = current.onend = null
      current.abort()
    }
  }, [])

  function toggleMic() {
    if (session.current) {
      session.current.stop()
      return
    }
    setNotice('')
    try {
      const current = startListening(({ final, interim }) => {
        final.forEach(onMessage)
        onInterim(interim)
      }, lang)
      if (!current) return
      session.current = current
      setListening(true)
      current.onerror = ({ error }) => {
        const messages = {
          'not-allowed': 'Microphone access was denied.',
          'audio-capture': 'No microphone is available.',
          'no-speech': 'No speech was detected.',
          'network': 'The speech service could not connect.',
        }
        setNotice(`${messages[error] || 'Listening was interrupted.'} You can type below.`)
      }
      current.onend = () => {
        session.current = null
        setListening(false)
        onInterim('')
      }
    } catch (error) {
      if (!(error instanceof DOMException)) throw error
      setNotice('The microphone could not start. You can type below.')
    }
  }

  function submit(event) {
    event.preventDefault()
    if (!draft.trim()) return
    onMessage(draft.trim())
    setDraft('')
  }

  return (
    <section className="rounded-3xl bg-teal-950 p-6 text-white sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold">Voice input</h2>
        {available && (
          <select aria-label="Recognition language" value={lang} disabled={listening}
            onChange={event => setLang(event.target.value)}
            className="rounded-lg border border-teal-700 bg-teal-950 px-3 py-2 text-sm">
            <option value="en-IN">English (India)</option>
            <option value="hi-IN">Hindi</option>
            <option value="mr-IN">Marathi</option>
          </select>
        )}
      </div>
      {available && (
        <div className="flex flex-col items-center gap-4 py-9">
          <button type="button" onClick={toggleMic} aria-pressed={listening}
            aria-label={listening ? 'Stop listening' : 'Start listening'}
            className="grid size-24 place-items-center rounded-full bg-lime-200 text-teal-950 ring-8 ring-teal-900 hover:bg-lime-100">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="1.8" strokeLinecap="round" className="size-10">
              <rect x="9" y="2" width="6" height="13" rx="3" />
              <path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3m-3 0h6" />
            </svg>
          </button>
          <span className="text-sm text-teal-100">{listening ? 'Listening, tap to stop' : 'Tap to speak'}</span>
        </div>
      )}
      {notice && <p role="status" className="mb-3 text-sm text-amber-200">{notice}</p>}
      <form onSubmit={submit} className="mt-4 flex items-end gap-2">
        <label className="min-w-0 flex-1 text-sm text-teal-100">
          {available ? 'Or type a message' : 'Type a message'}
          <input value={draft} onChange={event => setDraft(event.target.value)}
            className="mt-2 block min-h-12 w-full rounded-xl bg-white px-4 text-base text-teal-950" />
        </label>
        <button disabled={!draft.trim()} className="min-h-12 rounded-xl bg-lime-200 px-4 font-semibold text-teal-950 disabled:opacity-60">
          Send
        </button>
      </form>
    </section>
  )
}
