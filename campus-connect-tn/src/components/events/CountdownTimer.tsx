import { useState, useEffect } from "react"
import { differenceInSeconds } from "date-fns"

export default function CountdownTimer({ targetDate }: { targetDate: string }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  const [expired, setExpired] = useState(false)

  useEffect(() => {
    const calc = () => {
      const diff = differenceInSeconds(new Date(targetDate), new Date())
      if (diff <= 0) { setExpired(true); return }
      setTimeLeft({ days: Math.floor(diff / 86400), hours: Math.floor((diff % 86400) / 3600), minutes: Math.floor((diff % 3600) / 60), seconds: diff % 60 })
    }
    calc()
    const id = setInterval(calc, 1000)
    return () => clearInterval(id)
  }, [targetDate])

  if (expired) return null

  return (
    <div className="flex gap-3">
      {[["Days", timeLeft.days], ["Hours", timeLeft.hours], ["Mins", timeLeft.minutes], ["Secs", timeLeft.seconds]].map(([label, val]) => (
        <div key={label as string} className="text-center">
          <div className="w-16 h-16 rounded-xl flex items-center justify-center text-2xl font-bold text-white" style={{ backgroundColor: "#1E2A4A" }}>
            {String(val).padStart(2, "0")}
          </div>
          <p className="text-xs text-gray-500 mt-1 font-medium">{label}</p>
        </div>
      ))}
    </div>
  )
}
