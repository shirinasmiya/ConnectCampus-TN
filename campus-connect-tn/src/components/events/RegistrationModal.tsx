import { useState } from "react"
import { X, CheckCircle } from "lucide-react"
import { useApp } from "../../context/AppContext"
import { Event } from "../../data/events"
import { colleges } from "../../data/colleges"

interface Props { event: Event; isWaitlist?: boolean; onClose: () => void }

export default function RegistrationModal({ event, isWaitlist, onClose }: Props) {
  const { addRegistration, currentUser } = useApp()
  const [form, setForm] = useState({ name: currentUser?.name || "", dob: "", college: currentUser?.college || "", department: currentUser?.department || "", city: "", email: currentUser?.email || "", phone: "" })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [success, setSuccess] = useState(false)

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.name.trim()) e.name = "Name is required"
    if (!form.dob) e.dob = "Date of birth is required"
    if (!form.college) e.college = "College is required"
    if (!form.department.trim()) e.department = "Department is required"
    if (!form.city.trim()) e.city = "City is required"
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = "Valid email is required"
    if (!form.phone.match(/^\d{10}$/)) e.phone = "Valid 10-digit phone is required"
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    addRegistration({ eventId: event.id, userId: currentUser?.id || "guest", ...form, status: isWaitlist ? "waitlisted" : "confirmed", registeredAt: new Date().toISOString() })
    setSuccess(true)
  }

  if (success) return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center shadow-2xl">
        <CheckCircle size={64} className="mx-auto mb-4 text-green-500" />
        <h3 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "Syne, sans-serif" }}>{isWaitlist ? "Added to Waitlist!" : "Registration Confirmed!"}</h3>
        <p className="text-gray-500 mb-6">{isWaitlist ? "You are on the waitlist for" : "You are registered for"} <strong>{event.title}</strong>. Check your email for details.</p>
        <button onClick={onClose} className="px-6 py-3 rounded-xl text-white font-semibold" style={{ backgroundColor: "#2563EB" }}>Done</button>
      </div>
    </div>
  )

  const fields = [
    { key: "name", label: "Full Name", type: "text", placeholder: "Your full name" },
    { key: "dob", label: "Date of Birth", type: "date", placeholder: "" },
    { key: "department", label: "Department", type: "text", placeholder: "e.g. Computer Science" },
    { key: "city", label: "City", type: "text", placeholder: "Your city" },
    { key: "email", label: "Email Address", type: "email", placeholder: "your@email.com" },
    { key: "phone", label: "Phone Number", type: "tel", placeholder: "10-digit mobile number" },
  ]

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <div>
            <h3 className="text-xl font-bold text-gray-900" style={{ fontFamily: "Syne, sans-serif" }}>{isWaitlist ? "Join Waitlist" : "Register for Event"}</h3>
            <p className="text-sm text-gray-500 mt-0.5">{event.title}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors"><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">College</label>
            <select value={form.college} onChange={e => setForm(f => ({ ...f, college: e.target.value }))} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2">
              <option value="">Select college</option>
              {colleges.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            {errors.college && <p className="mt-1 text-xs text-red-500">{errors.college}</p>}
          </div>
          {fields.map(({ key, label, type, placeholder }) => (
            <div key={key}>
              <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
              <input type={type} value={form[key as keyof typeof form]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} placeholder={placeholder}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2" />
              {errors[key] && <p className="mt-1 text-xs text-red-500">{errors[key]}</p>}
            </div>
          ))}
          <button type="submit" className="w-full py-3 rounded-xl text-white font-semibold transition-all hover:opacity-90" style={{ backgroundColor: "#2563EB" }}>
            {isWaitlist ? "Join Waitlist" : "Confirm Registration"}
          </button>
        </form>
      </div>
    </div>
  )
}
