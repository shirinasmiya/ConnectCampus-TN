import { useState } from "react"
import { BarChart2, Clock, Users, Building2, CalendarCheck } from "lucide-react"
import { events } from "../data/events"
import KpiCard from "../components/admin/KpiCard"
import ApprovalRow from "../components/admin/ApprovalRow"
import ActivityChart from "../components/admin/ActivityChart"

const initialPending = [
  { id: "p1", title: "Robotics Workshop 2026", college: "kongu", submittedDate: new Date(Date.now() - 86400000).toISOString() },
  { id: "p2", title: "Data Science Bootcamp", college: "srec", submittedDate: new Date(Date.now() - 2 * 86400000).toISOString() },
  { id: "p3", title: "Cultural Night 2026", college: "thiagarajar", submittedDate: new Date(Date.now() - 3 * 86400000).toISOString() },
  { id: "p4", title: "Inter-College Debate", college: "skcet", submittedDate: new Date(Date.now() - 4 * 86400000).toISOString() },
]

export default function Admin() {
  const [pending, setPending] = useState(initialPending)
  const approve = (id: string) => setPending(p => p.filter(e => e.id !== id))
  const reject = (id: string) => setPending(p => p.filter(e => e.id !== id))

  const kpis = [
    { label: "Total Events", value: events.length, icon: CalendarCheck, color: "#2563EB" },
    { label: "Pending Approvals", value: pending.length, icon: Clock, color: "#D97706" },
    { label: "Registered Students", value: events.reduce((s, e) => s + e.registered, 0), icon: Users, color: "#16A34A" },
    { label: "Active Colleges", value: 10, icon: Building2, color: "#7C3AED" },
  ]

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-1" style={{ fontFamily: "Syne, sans-serif" }}>Admin Dashboard</h1>
        <p className="text-gray-500">Platform overview and event management</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {kpis.map(k => <KpiCard key={k.label} {...k} />)}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Clock size={18} className="text-amber-500" />
            <h2 className="text-lg font-bold text-gray-900" style={{ fontFamily: "Syne, sans-serif" }}>Pending Approvals</h2>
            <span className="ml-auto px-2 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-700">{pending.length}</span>
          </div>
          {pending.length === 0
            ? <p className="text-gray-400 text-sm py-4 text-center">All caught up! No pending approvals.</p>
            : <div className="divide-y divide-gray-50">{pending.map(e => <ApprovalRow key={e.id} event={e} onApprove={approve} onReject={reject} />)}</div>
          }
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-4">
            <BarChart2 size={18} className="text-blue-500" />
            <h2 className="text-lg font-bold text-gray-900" style={{ fontFamily: "Syne, sans-serif" }}>7-Day Registrations</h2>
          </div>
          <ActivityChart />
        </div>
      </div>
    </div>
  )
}
