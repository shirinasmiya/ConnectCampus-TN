import { getCollege } from "../../data/colleges"
import { getEvent } from "../../data/events"
import { format } from "date-fns"

interface Props { registrationIds: string[] }

export default function EventHistoryTable({ registrationIds }: Props) {
  if (registrationIds.length === 0) return <p className="text-gray-400 text-sm py-4">No events yet</p>
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead><tr className="border-b border-gray-100">
          {["Event", "College", "Date", "Category", "Status"].map(h => <th key={h} className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>)}
        </tr></thead>
        <tbody>
          {registrationIds.map(id => {
            const event = getEvent(id)
            if (!event) return null
            const college = getCollege(event.college)
            const statusColors: Record<string, string> = { past: "bg-gray-100 text-gray-600", upcoming: "bg-blue-100 text-blue-700", ongoing: "bg-green-100 text-green-700", closed: "bg-red-100 text-red-700" }
            return (
              <tr key={id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="py-3 px-4 font-medium text-gray-900">{event.title}</td>
                <td className="py-3 px-4"><span className="px-2 py-0.5 rounded-md text-xs font-medium text-white" style={{ backgroundColor: college?.accentColor }}>{college?.shortName}</span></td>
                <td className="py-3 px-4 text-gray-500">{format(new Date(event.date), "MMM d, yyyy")}</td>
                <td className="py-3 px-4 text-gray-500">{event.category}</td>
                <td className="py-3 px-4"><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[event.status]}`}>{event.status.charAt(0).toUpperCase() + event.status.slice(1)}</span></td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
