import Dashboard from './Dashboard.jsx'

export default function OwnerPhone({ children }) {
  return (
    <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[3fr_2fr]">
      <div className="min-w-0 space-y-5">{children}</div>
      <Dashboard />
    </div>
  )
}
