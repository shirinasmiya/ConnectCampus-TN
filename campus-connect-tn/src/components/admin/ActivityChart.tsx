const data = [
  { day: "Mon", count: 12 }, { day: "Tue", count: 19 }, { day: "Wed", count: 8 },
  { day: "Thu", count: 25 }, { day: "Fri", count: 31 }, { day: "Sat", count: 22 }, { day: "Sun", count: 15 }
]
const max = Math.max(...data.map(d => d.count))
export default function ActivityChart() {
  return (
    <div>
      <div className="flex items-end gap-3 h-40">
        {data.map(({ day, count }) => (
          <div key={day} className="flex-1 flex flex-col items-center gap-1">
            <span className="text-xs text-gray-500 font-medium">{count}</span>
            <div className="w-full rounded-t-lg transition-all" style={{ height: `${(count / max) * 120}px`, backgroundColor: "#2563EB" }} />
            <span className="text-xs text-gray-400">{day}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
