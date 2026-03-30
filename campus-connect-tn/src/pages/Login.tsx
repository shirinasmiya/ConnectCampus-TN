import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useApp } from "../context/AppContext"
import { colleges } from "../data/colleges"

export default function Login() {
  const [selectedCollege, setSelectedCollege] = useState("")
  const [studentId, setStudentId] = useState("")
  const [password, setPassword] = useState("")
  const [errors, setErrors] = useState<Record<string, string>>({})
  const { login } = useApp()
  const navigate = useNavigate()

  const college = colleges.find(c => c.id === selectedCollege)

  const validate = () => {
    const e: Record<string, string> = {}
    if (!selectedCollege) e.college = "Please select your college"
    if (!studentId.trim()) e.studentId = "Student ID is required"
    if (!password.trim()) e.password = "Password is required"
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    login(selectedCollege)
    navigate("/home")
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-2/5 flex-col items-center justify-center p-12 transition-all duration-500 relative overflow-hidden"
        style={{ backgroundColor: college?.accentColor || "#1E2A4A" }}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="relative z-10 text-center text-white">
          <div className="w-24 h-24 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-6 text-4xl font-bold" style={{ fontFamily: "Syne, sans-serif" }}>
            {college?.logoText || "CC"}
          </div>
          <h1 className="text-3xl font-bold mb-3" style={{ fontFamily: "Syne, sans-serif" }}>
            {college?.name || "CampusConnect TN"}
          </h1>
          <p className="text-white/80 text-lg">{college ? college.location : "Connecting Tamil Nadu Colleges"}</p>
          <div className="mt-8 flex gap-2 justify-center flex-wrap">
            {colleges.slice(0, 5).map(c => (
              <span key={c.id} className="px-3 py-1 rounded-full bg-white/20 text-sm text-white/90">{c.shortName}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold" style={{ backgroundColor: "#2563EB" }}>CC</div>
              <span className="text-xl font-bold text-gray-900" style={{ fontFamily: "Syne, sans-serif" }}>CampusConnect TN</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2" style={{ fontFamily: "Syne, sans-serif" }}>Welcome back</h2>
            <p className="text-gray-500">Sign in to discover events across Tamil Nadu</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">College</label>
              <select value={selectedCollege} onChange={e => setSelectedCollege(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-gray-900 bg-white focus:outline-none focus:ring-2 focus:border-transparent transition-all"
                style={{ focusRingColor: "#2563EB" }}>
                <option value="">Select your college</option>
                {colleges.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              {errors.college && <p className="mt-1 text-sm text-red-500">{errors.college}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Student ID</label>
              <input type="text" value={studentId} onChange={e => setStudentId(e.target.value)} placeholder="e.g. NIT2023CS001"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 transition-all" />
              {errors.studentId && <p className="mt-1 text-sm text-red-500">{errors.studentId}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 transition-all" />
              {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password}</p>}
            </div>

            <button type="submit" className="w-full py-3 px-6 rounded-xl text-white font-semibold text-base transition-all hover:opacity-90 active:scale-95"
              style={{ backgroundColor: "#2563EB" }}>
              Sign In
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-400">
            Demo: Select any college, enter any Student ID and Password
          </p>
        </div>
      </div>
    </div>
  )
}
