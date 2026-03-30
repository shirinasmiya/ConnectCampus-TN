import { useNavigate } from "react-router-dom"
import { Bookmark, BookmarkCheck, Calendar, MapPin, Users } from "lucide-react"
import { Event } from "../../data/events"
import { getCollege } from "../../data/colleges"
import { useApp } from "../../context/AppContext"
import { format } from "date-fns"

export default function EventCard({ event }: { event: Event }) {
  const navigate = useNavigate()
  const { bookmarks, toggleBookmark, registrations } = useApp()
  const college = getCollege(event.college)
  const isBookmarked = bookmarks.has(event.id)
  const isRegistered = registrations.has(event.id)
  const isFull = event.registered >= event.capacity
  const statusColors: Record<string, string> = { upcoming: "bg-blue-100 text-blue-700", ongoing: "bg-green-100 text-green-700", past: "bg-gray-100 text-gray-600", closed: "bg-red-100 text-red-700" }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all cursor-pointer group"
      style={{ borderTop: `3px solid ${college?.accentColor || "#2563EB"}` }}>
      <div className="relative h-44 overflow-hidden" onClick={() => navigate(`/events/${event.id}`)}>
        <img src={event.coverImage} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusColors[event.status]}`}>{event.status.charAt(0).toUpperCase() + event.status.slice(1)}</span>
          {event.national && <span className="px-2 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-700">National</span>}
        </div>
        <button onClick={e => { e.stopPropagation(); toggleBookmark(event.id) }}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/90 hover:bg-white transition-colors shadow-sm">
          {isBookmarked ? <BookmarkCheck size={16} className="text-blue-600" /> : <Bookmark size={16} className="text-gray-500" />}
        </button>
      </div>
      <div className="p-4" onClick={() => navigate(`/events/${event.id}`)}>
        <div className="flex items-center gap-2 mb-2">
          <span className="px-2 py-0.5 rounded-md text-xs font-medium text-white" style={{ backgroundColor: college?.accentColor || "#2563EB" }}>{college?.shortName}</span>
          <span className="px-2 py-0.5 rounded-md text-xs font-medium bg-gray-100 text-gray-600">{event.category}</span>
        </div>
        <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors" style={{ fontFamily: "Syne, sans-serif" }}>{event.title}</h3>
        <div className="space-y-1.5 text-sm text-gray-500">
          <div className="flex items-center gap-1.5"><Calendar size={13} /><span>{format(new Date(event.date), "MMM d, yyyy")}</span></div>
          <div className="flex items-center gap-1.5"><MapPin size={13} /><span className="truncate">{event.venue}</span></div>
          <div className="flex items-center gap-1.5"><Users size={13} />
            <span>{event.registered}/{event.capacity}</span>
            {isFull && <span className="text-orange-500 font-medium">• Full</span>}
          </div>
        </div>
        {isRegistered && <div className="mt-3 text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-md inline-block">Registered ✓</div>}
      </div>
    </div>
  )
}
