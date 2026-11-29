import { useEffect, useRef } from 'react'

export default function Transcript({ messages, interim }) {
  const log = useRef(null)
  useEffect(() => {
    log.current.scrollTop = log.current.scrollHeight
  }, [messages, interim])

  return (
    <section className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-8">
      <h2 className="mb-4 text-xl font-semibold">Live transcript</h2>
      <div ref={log} role="log" aria-label="Live transcript" tabIndex={0}
        className="h-36 space-y-2 overflow-y-auto break-words text-sm leading-6">
        {!messages.length && !interim && <p className="text-stone-500">Your messages will appear here.</p>}
        {messages.map((message, index) => <p key={index}>{message}</p>)}
        {interim && <p className="italic text-stone-600">{interim}</p>}
      </div>
    </section>
  )
}
