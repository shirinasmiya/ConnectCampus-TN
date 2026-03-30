import { LucideIcon } from "lucide-react"
interface Props { label: string; value: number | string; icon: LucideIcon; color: string }
export default function KpiCard({ label, value, icon: Icon, color }: Props) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: color + "20" }}>
          <Icon size={20} style={{ color }} />
        </div>
      </div>
      <p className="text-3xl font-bold text-gray-900" style={{ fontFamily: "Syne, sans-serif" }}>{value}</p>
      <p className="text-sm text-gray-500 mt-1">{label}</p>
    </div>
  )
}
