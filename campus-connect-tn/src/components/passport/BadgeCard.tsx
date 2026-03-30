import { Lock } from "lucide-react"

interface Badge { id: string; name: string; description: string; icon: string; color: string }
interface Props { badge: Badge; earned: boolean }

export default function BadgeCard({ badge, earned }: Props) {
  return (
    <div className={`relative bg-white rounded-2xl p-5 border text-center transition-all ${earned ? "border-gray-100 shadow-sm" : "border-gray-100 opacity-50 grayscale"}`}>
      {!earned && <div className="absolute top-2 right-2"><Lock size={14} className="text-gray-400" /></div>}
      <div className="text-4xl mb-3">{badge.icon}</div>
      <h3 className="font-bold text-sm text-gray-900 mb-1" style={{ fontFamily: "Syne, sans-serif" }}>{badge.name}</h3>
      <p className="text-xs text-gray-500">{badge.description}</p>
      {earned && <div className="mt-3 text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full inline-block">Earned</div>}
    </div>
  )
}
