import { useState, useMemo } from "react"
import { Search, Filter, X } from "lucide-react"
import { events, EventCategory } from "../data/events"
import { colleges } from "../data/colleges"
import EventGrid from "../components/events/EventGrid"
import { useApp } from "../context/AppContext"

const categories: EventCategory[] = ["Technical", "Cultural", "Sports", "Workshop", "Hackathon"]
const statuses = ["All", "upcoming", "ongoing", "past", "closed"]

export default function Explore() {
  const { bookmarks } = useApp()
  const [search, setSearch] = useState("")
  const [selColleges, setSelColleges] = useState<string[]>([])
  const [selCategories, setSelCategories] = useState<EventCategory[]>([])
  const [selStatus, setSelStatus] = useState("All")
  const [showBookmarked, setShowBookmarked] = useState(false)
  const [showFilters, setShowFilters] = useState(false)

  const filtered = useMemo(() => {
    return events.filter(e => {
      const q = search.toLowerCase()
      const matchSearch = !q || e.title.toLowerCase().includes(q) || e.college.includes(q) || e.category.toLowerCase().includes(q)
      const matchCollege = selColleges.length === 0 || selColleges.includes(e.college)
      const matchCat = selCategories.length === 0 || selCategories.includes(e.category)
      const matchStatus = selStatus === "All" || e.status === selStatus
      const matchBookmark = !showBookmarked || bookmarks.has(e.id)
      return matchSearch && matchCollege && matchCat && matchStatus && matchBookmark
    })
  }, [search, selColleges, selCategories, selStatus, showBookmarked, bookmarks])

  const clearAll = () => { setSearch(""); setSelColleges([]); setSelCategories([]); setSelStatus("All"); setShowBookmarked(false) }
  const hasFilters = search || selColleges.length || selCategories.length || selStatus !== "All" || showBookmarked

  const toggleCollege = (id: string) => setSelColleges(p => p.includes(id) ? p.filter(c => c !== id) : [...p, id])
  const toggleCat = (c: EventCategory) => setSelCategories(p => p.includes(c) ? p.filter(x => x !== c) : [...p, c])

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-1" style={{ fontFamily: "Syne, sans-serif" }}>Explore Events</h1>
        <p className="text-gray-500">Discover events from colleges across Tamil Nadu</p>
      </div>

      <div className="flex gap-3 mb-4">
        <div className="flex-1 relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search events, colleges, categories..."
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 text-sm" />
        </div>
        <button onClick={() => setShowFilters(!showFilters)} className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-all ${showFilters ? "border-blue-500 text-blue-600 bg-blue-50" : "border-gray-200 text-gray-600 bg-white hover:bg-gray-50"}`}>
          <Filter size={16} />Filters
        </button>
        <button onClick={() => setShowBookmarked(!showBookmarked)} className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-all ${showBookmarked ? "border-blue-500 text-blue-600 bg-blue-50" : "border-gray-200 text-gray-600 bg-white hover:bg-gray-50"}`}>
          Bookmarked
        </button>
      </div>

      {showFilters && (
        <div className="bg-white rounded-2xl border border-gray-100 p-5 mb-4 shadow-sm">
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-2">College</p>
              <div className="space-y-1.5 max-h-40 overflow-y-auto">
                {colleges.map(c => (
                  <label key={c.id} className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={selColleges.includes(c.id)} onChange={() => toggleCollege(c.id)} className="rounded" />
                    <span className="text-sm text-gray-600">{c.shortName}</span>
                  </label>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-2">Category</p>
              <div className="flex flex-wrap gap-2">
                {categories.map(c => (
                  <button key={c} onClick={() => toggleCat(c)} className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${selCategories.includes(c) ? "text-white" : "bg-gray-100 text-gray-600"}`} style={selCategories.includes(c) ? { backgroundColor: "#2563EB" } : {}}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-2">Status</p>
              <div className="flex flex-wrap gap-2">
                {statuses.map(s => (
                  <button key={s} onClick={() => setSelStatus(s)} className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${selStatus === s ? "text-white" : "bg-gray-100 text-gray-600"}`} style={selStatus === s ? { backgroundColor: "#2563EB" } : {}}>
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-500"><span className="font-semibold text-gray-900">{filtered.length}</span> events found</p>
        {hasFilters && <button onClick={clearAll} className="flex items-center gap-1 text-sm text-red-500 hover:text-red-600"><X size={14} />Clear all</button>}
      </div>

      <EventGrid events={filtered} />
    </div>
  )
}
