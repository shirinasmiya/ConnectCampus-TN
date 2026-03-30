import { useNavigate } from "react-router-dom"
import { useApp } from "../context/AppContext"
import { isToday, isYesterday, format } from "date-fns"
import { CheckCheck } from "lucide-react"

const typeColors: Record<string, string> = { confirmed: "#16A34A", reminder: "#D97706", info: "#2563EB", cancelled: "#DC2626" }
const typeLabels: Record<string, string> = { confirmed: "Confirmed", reminder: "Reminder", info: "Update", cancelled: "Cancelled" }

export default function Notifications() {
  const { notifications, markNotificationRead, markAllRead } = useApp()
  const navigate = useNavigate()

  const grouped = notifications.reduce((acc, n) => {
    const d = new Date(n.timestamp)
    const key = isToday(d) ? "Today" : isYesterday(d) ? "Yesterday" : format(d, "MMMM d, yyyy")
    if (!acc[key]) acc[key] = []
    acc[key].push(n)
    return acc
  }, {} as Record<string, typeof notifications>)

  const handleClick = (n: typeof notifications[0]) => {
    markNotificationRead(n.id)
    if (n.eventId) navigate(`/events/${n.eventId}`)
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: "Syne, sans-serif" }}>Notifications</h1>
          <p className="text-gray-500 text-sm mt-1">{notifications.filter(n => !n.read).length} unread</p>
        </div>
        <button onClick={markAllRead} className="flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors">
          <CheckCheck size={16} />Mark all read
        </button>
      </div>

      {Object.entries(grouped).map(([day, items]) => (
        <div key={day} className="mb-6">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">{day}</p>
          <div className="space-y-2">
            {items.map(n => (
              <div key={n.id} onClick={() => handleClick(n)}
                className={`bg-white rounded-xl p-4 border cursor-pointer hover:shadow-sm transition-all flex gap-4 ${!n.read ? "border-blue-100 bg-blue-50/30" : "border-gray-100"}`}>
                <div className="w-1 rounded-full flex-shrink-0 self-stretch" style={{ backgroundColor: typeColors[n.type] }} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full text-white mr-2" style={{ backgroundColor: typeColors[n.type] }}>{typeLabels[n.type]}</span>
                      <span className="text-sm font-semibold text-gray-900">{n.title}</span>
                    </div>
                    {!n.read && <div className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0 mt-1" />}
                  </div>
                  <p className="text-sm text-gray-500 mt-1">{n.body}</p>
                  <p className="text-xs text-gray-400 mt-1">{format(new Date(n.timestamp), "h:mm a")}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
