import { useState, useMemo } from "react"
import { Calendar, Users, Bookmark, Building2, ChevronRight } from "lucide-react"
import { useApp } from "../context/AppContext"
import { events, EventCategory } from "../data/events"
import { getCollege } from "../data/colleges"
import EventGrid from "../components/events/EventGrid"
import { useNavigate } from "react-router-dom"
import { format } from "date-fns"

const categories: (EventCategory | "All")[] = ["All", "Technical", "Cultural", "Sports", "Workshop", "Hackathon"]

export default function Home() {
  const { currentUser, bookmarks, registrations } = useApp()
  const [view, setView] = useState<"my" | "all">("all")
  const [activeCategory, setActiveCategory] = useState<EventCategory | "All">("All")
  const navigate = useNavigate()
  const college = currentUser ? getCollege(currentUser.college) : null

  const filtered = useMemo(() => {
    let list = events.filter(e => e.status !== "past")
    if (view === "my" && currentUser) list = list.filter(e => e.college === currentUser.college)
    if (activeCategory !== "All") list = list.filter(e => e.category === activeCategory)
    return list
  }, [view, activeCategory, currentUser])

  const national = events.filter(e => e.national && e.status !== "past")
  const upcoming7 = events.filter(e => { const d = new Date(e.registrationDeadline); const now = new Date(); return d > now && (d.getTime() - now.getTime()) < 7 * 86400000 })

  const kpis = [
    { label: "Events Available", value: events.filter(e => e.status !== "past").length, icon: Calendar, color: "#2563EB" },
    { label: "Registered", value: registrations.size, icon: Users, color: "#16A34A" },
    { label: "Bookmarked", value: bookmarks.size, icon: Bookmark, color: "#F97316" },
    { label: "Deadlines This Week", value: upcoming7.length, icon: Building2, color: "#DC2626" },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-1" style={{ fontFamily: "Syne, sans-serif" }}>
          Welcome back, {currentUser?.name.split(" ")[0]} 👋
        </h1>
        <p className="text-gray-500">{college?.name} • {format(new Date(), "EEEE, MMMM d, yyyy")}</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {kpis.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: color + "20" }}>
              <Icon size={20} style={{ color }} />
            </div>
            <p className="text-3xl font-bold text-gray-900" style={{ fontFamily: "Syne, sans-serif" }}>{value}</p>
            <p className="text-sm text-gray-500 mt-1">{label}</p>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <div className="flex bg-gray-100 rounded-xl p-1">
          {(["all", "my"] as const).map(v => (
            <button key={v} onClick={() => setView(v)} className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${view === v ? "bg-white shadow-sm text-gray-900" : "text-gray-500 hover:text-gray-700"}`}>
              {v === "all" ? "All TN" : "My College"}
            </button>
          ))}
        </div>
        <div className="flex gap-2 flex-wrap">
          {categories.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${activeCategory === cat ? "text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
              style={activeCategory === cat ? { backgroundColor: "#2563EB" } : {}}>
              {cat}
            </button>
          ))}
        </div>
      </div>
      <EventGrid events={filtered} />
      {national.length > 0 && (
        <div className="mt-12">
          <h2 className="text-xl font-bold text-gray-900 mb-4" style={{ fontFamily: "Syne, sans-serif" }}>🏆 National Competitions</h2>
          <div className="flex gap-4 overflow-x-auto pb-4">
            {national.map(event => {
              const c = getCollege(event.college)
              return (
                <div key={event.id} onClick={() => navigate(`/events/${event.id}`)}
                  className="flex-shrink-0 w-72 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer hover:shadow-md transition-all"
                  style={{ borderTop: `3px solid ${c?.accentColor || "#2563EB"}` }}>
                  <img src={event.coverImage} alt={event.title} className="w-full h-32 object-cover" />
                  <div className="p-4">
                    <span className="text-xs font-medium px-2 py-0.5 rounded-md text-white" style={{ backgroundColor: c?.accentColor || "#2563EB" }}>{c?.shortName}</span>
                    <h3 className="font-bold text-gray-900 mt-2 text-sm" style={{ fontFamily: "Syne, sans-serif" }}>{event.title}</h3>
                    <p className="text-xs text-gray-500 mt-1">{format(new Date(event.date), "MMM d, yyyy")}</p>
                    {event.prize && <p className="text-xs font-semibold text-green-600 mt-1">Prize: {event.prize}</p>}
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-xs text-gray-400">{event.registered}/{event.capacity} registered</span>
                      <ChevronRight size={14} className="text-gray-400" />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}