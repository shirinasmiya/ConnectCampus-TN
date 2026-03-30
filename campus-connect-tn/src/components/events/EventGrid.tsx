import { Event } from "../../data/events"
import EventCard from "./EventCard"

interface Props { events: Event[]; emptyMessage?: string }

export default function EventGrid({ events, emptyMessage = "No events found" }: Props) {
  if (events.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-5xl mb-4">🎓</div>
        <p className="text-gray-500 text-lg">{emptyMessage}</p>
        <p className="text-gray-400 text-sm mt-1">Try adjusting your filters</p>
      </div>
    )
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {events.map(event => <EventCard key={event.id} event={event} />)}
    </div>
  )
}
