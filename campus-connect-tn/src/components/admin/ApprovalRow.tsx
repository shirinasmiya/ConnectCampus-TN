import { Check, X } from "lucide-react"
import { getCollege } from "../../data/colleges"
import { format } from "date-fns"
interface PendingEvent { id: string; title: string; college: string; submittedDate: string }
interface Props { event: PendingEvent; onApprove: (id: string) => void; onReject: (id: string) => void }
export default function ApprovalRow({ event, onApprove, onReject }: Props) {
  const college = getCollege(event.college)
  return (
    <div className="flex items-center justify-between py-3 px-4 hover:bg-gray-50 rounded-xl transition-colors">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold" style={{ backgroundColor: college?.accentColor || "#2563EB" }}>{college?.logoText}</div>
        <div>
          <p className="text-sm font-semibold text-gray-900">{event.title}</p>
          <p className="text-xs text-gray-500">{college?.name} • Submitted {format(new Date(event.submittedDate), "MMM d")}</p>
        </div>
      </div>
      <div className="flex gap-2">
        <button onClick={() => onApprove(event.id)} className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-green-50 text-green-700 hover:bg-green-100 transition-colors"><Check size={12} />Approve</button>
        <button onClick={() => onReject(event.id)} className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-red-50 text-red-700 hover:bg-red-100 transition-colors"><X size={12} />Reject</button>
      </div>
    </div>
  )
}
