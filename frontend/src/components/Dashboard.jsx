import { useEffect, useState } from 'react'
import { get } from '../lib/storage.js'

function readDashboard() {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  const today = `${now.getFullYear()}-${month}-${day}`
  return {
    bookings: get('bookings').filter(item => item?.date === today),
    blocked: get('slots').filter(item => item?.date === today && item.blocked === true),
    recovered: get('callLog').filter(item => item?.missed === true && item.recovered === true).length,
  }
}

export default function Dashboard() {
  const [data, setData] = useState(readDashboard)
  useEffect(() => {
    function refresh() { setData(readDashboard()) }
    window.addEventListener('storage', refresh)
    window.addEventListener('bobook-storage', refresh)
    window.addEventListener('focus', refresh)
    const timer = window.setInterval(refresh, 60000)
    return () => {
      window.removeEventListener('storage', refresh)
      window.removeEventListener('bobook-storage', refresh)
      window.removeEventListener('focus', refresh)
      window.clearInterval(timer)
    }
  }, [])

  return (
    <aside className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-8">
      <h2 className="mb-6 text-xl font-semibold">Shop dashboard</h2>
      {[
        ["Today's bookings", data.bookings, 'No bookings today.'],
        ["Today's blocked slots", data.blocked, 'No blocked slots today.'],
      ].map(([title, items, empty]) => (
        <section key={title} className="border-t border-stone-200 py-5">
          <div className="flex items-center justify-between">
            <h3 className="font-medium">{title}</h3>
            <span className="font-mono text-xl">{items.length}</span>
          </div>
          {items.length ? (
            <ul className="mt-2 space-y-1 text-sm text-stone-600">
              {items.map((item, index) => (
                <li key={index}>{[item.time, item.label].filter(value => typeof value === 'string' && value).join(' · ') || 'Time unspecified'}</li>
              ))}
            </ul>
          ) : <p className="mt-2 text-sm text-stone-500">{empty}</p>}
        </section>
      ))}
      <div className="flex items-center justify-between gap-3 border-t border-stone-200 pt-5">
        <h3 className="font-medium">Missed calls recovered</h3>
        <span className="font-mono text-xl">{data.recovered}</span>
      </div>
    </aside>
  )
}
