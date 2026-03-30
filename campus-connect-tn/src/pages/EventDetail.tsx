import { useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { ArrowLeft, MapPin, Clock, Users, Calendar, Bookmark, BookmarkCheck, Trophy } from "lucide-react"
import { getEvent } from "../data/events"
import { getCollege } from "../data/colleges"
import { useApp } from "../context/AppContext"
import CountdownTimer from "../components/events/CountdownTimer"
import RegistrationModal from "../components/events/RegistrationModal"
import { format } from "date-fns"

export default function EventDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { bookmarks, toggleBookmark, registrations } = useApp()
  const [showModal, setShowModal] = useState(false)
  const [waitlistDone, setWaitlistDone] = useState(false)

  const event = getEvent(id || "")
  if (!event) return <div className="text-center py-20"><p className="text-gray-500">Event not found</p></div>

  const college = getCollege(event.college)
  const isBookmarked = bookmarks.has(event.id)
  const isRegistered = registrations.has(event.id)
  const isFull = event.registered >= event.capacity
  const isClosed = event.status === "closed" || new Date(event.registrationDeadline) < new Date()
  const isPast = event.status === "past"
  const regEntry = registrations.get(event.id)

  const renderRegButton = () => {
    if (isPast) return null
    if (isRegistered) return <button disabled className="px-8 py-3 rounded-xl text-white font-semibold bg-green-500 cursor-default">Registered ✓</button>
    if (regEntry?.status === "waitlisted" || waitlistDone) return <button disabled className="px-8 py-3 rounded-xl text-white font-semibold bg-orange-400 cursor-default">On Waitlist</button>
    if (isClosed) return <button disabled className="px-8 py-3 rounded-xl text-white font-semibold bg-gray-400 cursor-default">Registration Closed</button>
    if (isFull) return <button onClick={() => setShowModal(true)} className="px-8 py-3 rounded-xl text-white font-semibold transition-all hover:opacity-90" style={{ backgroundColor: "#F97316" }}>Join Waitlist</button>
    return <button onClick={() => setShowModal(true)} className="px-8 py-3 rounded-xl text-white font-semibold transition-all hover:opacity-90" style={{ backgroundColor: "#2563EB" }}>Register Now</button>
  }

  return (
    <div className="max-w-4xl mx-auto">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6 transition-colors">
        <ArrowLeft size={18} />Back to events
      </button>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="relative h-72 md:h-96">
          <img src={event.coverImage} alt={event.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <div className="flex gap-2 mb-3">
              <span className="px-3 py-1 rounded-full text-sm font-semibold text-white" style={{ backgroundColor: college?.accentColor }}>{college?.shortName}</span>
              <span className="px-3 py-1 rounded-full text-sm font-semibold bg-white/20 text-white">{event.category}</span>
              {event.national && <span className="px-3 py-1 rounded-full text-sm font-semibold bg-yellow-400/90 text-yellow-900">National</span>}
            </div>
            <h1 className="text-3xl font-bold text-white" style={{ fontFamily: "Syne, sans-serif" }}>{event.title}</h1>
          </div>
          <button onClick={() => toggleBookmark(event.id)} className="absolute top-4 right-4 p-3 rounded-full bg-white/90 hover:bg-white transition-colors shadow-md">
            {isBookmarked ? <BookmarkCheck size={20} className="text-blue-600" /> : <Bookmark size={20} className="text-gray-600" />}
          </button>
        </div>

        <div className="p-6 md:p-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="grid grid-cols-2 gap-4 mb-6">
                {[
                  { icon: Calendar, label: "Date", value: format(new Date(event.date), "MMM d, yyyy") },
                  { icon: Clock, label: "Time", value: event.time },
                  { icon: MapPin, label: "Venue", value: event.venue },
                  { icon: Users, label: "Capacity", value: `${event.registered}/${event.capacity}` },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="bg-gray-50 rounded-xl p-3">
                    <div className="flex items-center gap-2 text-gray-500 mb-1"><Icon size={14} /><span className="text-xs font-medium">{label}</span></div>
                    <p className="text-sm font-semibold text-gray-900 truncate">{value}</p>
                  </div>
                ))}
              </div>
              {event.prize && (
                <div className="flex items-center gap-2 bg-yellow-50 rounded-xl p-3 mb-4">
                  <Trophy size={16} className="text-yellow-600" />
                  <span className="text-sm font-semibold text-yellow-800">Prize Pool: {event.prize}</span>
                </div>
              )}
              <div className="flex items-center gap-4">
                {renderRegButton()}
              </div>
            </div>

            <div>
              {!isPast && (event.status === "upcoming" || event.status === "ongoing") && (
                <div className="mb-6">
                  <p className="text-sm font-semibold text-gray-500 mb-3 uppercase tracking-wide">Event Starts In</p>
                  <CountdownTimer targetDate={`${event.date}T${event.time.includes("AM") || event.time.includes("PM") ? "00:00:00" : "00:00:00"}`} />
                </div>
              )}
              <div>
                <p className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">About</p>
                <p className="text-gray-600 leading-relaxed text-sm">{event.description}</p>
              </div>
              {event.teamSize && (
                <div className="mt-4 bg-blue-50 rounded-xl p-3">
                  <p className="text-xs text-blue-600 font-medium">Team Size: {event.teamSize}</p>
                </div>
              )}
            </div>
          </div>

          {isPast && event.gallery && event.gallery.length > 0 && (
            <div className="mt-8 border-t pt-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4" style={{ fontFamily: "Syne, sans-serif" }}>📸 Photo Gallery</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {event.gallery.map((img, i) => (
                  <div key={i} className="aspect-video rounded-xl overflow-hidden">
                    <img src={img} alt={`Gallery ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {showModal && <RegistrationModal event={event} isWaitlist={isFull} onClose={() => { setShowModal(false); if (isFull) setWaitlistDone(true) }} />}
    </div>
  )
}
