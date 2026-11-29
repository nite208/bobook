import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import OwnerPhone from './components/OwnerPhone.jsx'
import CustomerPhone from './components/CustomerPhone.jsx'
import MicButton from './components/MicButton.jsx'
import Transcript from './components/Transcript.jsx'

const phones = ['Owner phone', 'Customer phone']

export default function App() {
  const [phone, setPhone] = useState(phones[0])
  const [messages, setMessages] = useState({ 'Owner phone': [], 'Customer phone': [] })
  const [interim, setInterim] = useState('')
  const Phone = phone === phones[0] ? OwnerPhone : CustomerPhone
  const pageWidth = phone === phones[0] ? 'max-w-2xl lg:max-w-4xl' : 'max-w-2xl'

  function selectPhone(next) {
    if (next === phone) return
    setInterim('')
    setPhone(next)
  }

  function navigate(event, index) {
    const targets = { ArrowRight: 1 - index, ArrowLeft: 1 - index, Home: 0, End: 1 }
    if (!Object.hasOwn(targets, event.key)) return
    event.preventDefault()
    const target = targets[event.key]
    selectPhone(phones[target])
    document.getElementById(`tab-${target}`).focus()
  }

  function append(text) {
    setMessages(previous => ({ ...previous, [phone]: [...previous[phone], text] }))
  }

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-teal-950">
      <header className="border-b border-stone-200 bg-white">
        <div className={`mx-auto flex w-full items-center gap-3 px-4 py-5 sm:px-6 ${pageWidth}`}>
          <span aria-hidden="true" className="flex size-9 items-center justify-center gap-1 rounded-xl bg-teal-950">
            <i className="h-3 w-1 rounded-full bg-lime-200" />
            <i className="h-5 w-1 rounded-full bg-lime-200" />
            <i className="h-4 w-1 rounded-full bg-lime-200" />
          </span>
          <span className="text-2xl font-bold tracking-tight">BoBook</span>
        </div>
      </header>
      <main className={`mx-auto w-full px-4 py-7 sm:px-6 sm:py-10 ${pageWidth}`}>
        <div role="tablist" aria-label="Phone" className="inline-flex rounded-full border border-stone-200 bg-white p-1">
          {phones.map((name, index) => (
            <button key={name} id={`tab-${index}`} role="tab" aria-selected={phone === name}
              aria-controls={`panel-${index}`} tabIndex={phone === name ? 0 : -1}
              onClick={() => selectPhone(name)} onKeyDown={event => navigate(event, index)}
              className={`min-h-11 rounded-full px-5 text-sm font-medium ${phone === name ? 'bg-teal-950 text-white' : 'hover:bg-stone-100'}`}>
              {name}
            </button>
          ))}
        </div>
        {phones.map((name, index) => (
          <section key={name} role="tabpanel" id={`panel-${index}`} aria-labelledby={`tab-${index}`} hidden={phone !== name}>
            {phone === name && <>
              <h1 className="my-6 text-4xl font-semibold tracking-tight sm:my-8">{name}</h1>
              <Phone>
                <MicButton onMessage={append} onInterim={setInterim} />
                <Transcript messages={messages[phone]} interim={interim} />
              </Phone>
            </>}
          </section>
        ))}
      </main>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
