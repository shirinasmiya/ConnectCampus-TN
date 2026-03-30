import { Link, useNavigate, useLocation } from "react-router-dom"
import { Bell, Home, Compass, Award, LogOut, Shield } from "lucide-react"
import { useApp } from "../../context/AppContext"
import { getCollege } from "../../data/colleges"

export default function Navbar() {
  const { currentUser, logout, unreadCount } = useApp()
  const navigate = useNavigate()
  const location = useLocation()
  const college = currentUser ? getCollege(currentUser.college) : null

  const handleLogout = () => { logout(); navigate("/") }

  const navLinks = [
    { to: "/home", icon: Home, label: "Home" },
    { to: "/explore", icon: Compass, label: "Explore" },
    { to: "/passport", icon: Award, label: "Passport" },
    { to: "/admin", icon: Shield, label: "Admin" },
  ]

  return (
    <nav style={{ backgroundColor: "#1E2A4A" }} className="text-white px-6 py-3 flex items-center justify-between shadow-lg sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm" style={{ backgroundColor: "#2563EB" }}>CC</div>
        <span className="font-bold text-lg" style={{ fontFamily: "Syne, sans-serif" }}>CampusConnect TN</span>
      </div>
      <div className="hidden md:flex items-center gap-1">
        {navLinks.map(({ to, icon: Icon, label }) => (
          <Link key={to} to={to} className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${location.pathname === to ? "bg-white/20 text-white" : "text-white/70 hover:text-white hover:bg-white/10"}`}>
            <Icon size={16} />{label}
          </Link>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <Link to="/notifications" className="relative p-2 rounded-lg hover:bg-white/10 transition-colors">
          <Bell size={20} />
          {unreadCount > 0 && <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-xs flex items-center justify-center font-bold" style={{ backgroundColor: "#EF4444" }}>{unreadCount}</span>}
        </Link>
        {currentUser && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ backgroundColor: college?.accentColor || "#2563EB" }}>
              {currentUser.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
            </div>
            <span className="hidden md:block text-sm text-white/80">{currentUser.name.split(" ")[0]}</span>
          </div>
        )}
        <button onClick={handleLogout} className="p-2 rounded-lg hover:bg-white/10 transition-colors text-white/70 hover:text-white">
          <LogOut size={18} />
        </button>
      </div>
    </nav>
  )
}
