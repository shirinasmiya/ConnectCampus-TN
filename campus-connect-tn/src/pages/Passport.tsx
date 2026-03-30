import { useApp } from "../context/AppContext"
import { getCollege } from "../data/colleges"
import { events } from "../data/events"
import BadgeCard from "../components/passport/BadgeCard"
import EventHistoryTable from "../components/passport/EventHistoryTable"

const BADGES = [
  { id: "first-event", name: "First Event", description: "Registered for your first event", icon: "🎯", color: "#2563EB" },
  { id: "explorer", name: "Multi-College Explorer", description: "Attended events at 3+ different colleges", icon: "🗺️", color: "#16A34A" },
  { id: "hackathon-vet", name: "Hackathon Veteran", description: "Registered for 3+ hackathon events", icon: "💻", color: "#7C3AED" },
  { id: "social", name: "Social Butterfly", description: "Attended 5+ events", icon: "🦋", color: "#F97316" },
  { id: "national", name: "National Contender", description: "Registered for a national-level event", icon: "🏆", color: "#B45309" },
]

export default function Passport() {
  const { currentUser, registrations } = useApp()
  const college = currentUser ? getCollege(currentUser.college) : null
  const regIds = currentUser?.registrations || []
  const regEvents = regIds.map(id => events.find(e => e.id === id)).filter(Boolean) as typeof events

  const uniqueColleges = new Set(regEvents.map(e => e.college)).size
  const hackathons = regEvents.filter(e => e.category === "Hackathon").length
  const hasNational = regEvents.some(e => e.national)
  const upcoming = regEvents.filter(e => e.status === "upcoming" || e.status === "ongoing").length

  const earnedBadges = {
    "first-event": regIds.length >= 1,
    "explorer": uniqueColleges >= 3,
    "hackathon-vet": hackathons >= 3,
    "social": regIds.length >= 5,
    "national": hasNational,
  }

  const stats = [
    { label: "Events Registered", value: regIds.length },
    { label: "Colleges Visited", value: uniqueColleges },
    { label: "Badges Earned", value: Object.values(earnedBadges).filter(Boolean).length },
    { label: "Upcoming Events", value: upcoming },
  ]

  return (
    <div>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-white text-2xl font-bold flex-shrink-0" style={{ backgroundColor: college?.accentColor || "#2563EB" }}>
            {currentUser?.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Syne, sans-serif" }}>{currentUser?.name}</h1>
            <p className="text-gray-500">{college?.name}</p>
            <p className="text-sm text-gray-400">{currentUser?.department} • {currentUser?.year}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map(({ label, value }) => (
          <div key={label} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 text-center">
            <p className="text-3xl font-bold text-gray-900" style={{ fontFamily: "Syne, sans-serif" }}>{value}</p>
            <p className="text-sm text-gray-500 mt-1">{label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4" style={{ fontFamily: "Syne, sans-serif" }}>🏅 Badges</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {BADGES.map(b => <BadgeCard key={b.id} badge={b} earned={earnedBadges[b.id as keyof typeof earnedBadges]} />)}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4" style={{ fontFamily: "Syne, sans-serif" }}>📋 Event History</h2>
        <EventHistoryTable registrationIds={regIds} />
      </div>
    </div>
  )
}
