import { createContext, useContext, useState, ReactNode } from "react"
import { User, users } from "../data/users"
import { Notification, mockNotifications } from "../data/notifications"

export interface Registration {
  eventId: string
  userId: string
  name: string
  dob: string
  college: string
  department: string
  city: string
  email: string
  phone: string
  status: "confirmed" | "waitlisted"
  registeredAt: string
}

interface AppContextType {
  currentUser: User | null
  bookmarks: Set<string>
  notifications: Notification[]
  registrations: Map<string, Registration>
  login: (collegeId: string, user?: User) => void
  logout: () => void
  toggleBookmark: (eventId: string) => void
  markNotificationRead: (id: string) => void
  markAllRead: () => void
  addRegistration: (reg: Registration) => void
  unreadCount: number
}

const AppContext = createContext<AppContextType | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [bookmarks, setBookmarks] = useState<Set<string>>(new Set())
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications)
  const [registrations, setRegistrations] = useState<Map<string, Registration>>(new Map())

  const login = (collegeId: string, user?: User) => {
    const found = user || users.find(u => u.college === collegeId) || users[0]
    setCurrentUser(found)
  }

  const logout = () => setCurrentUser(null)

  const toggleBookmark = (eventId: string) => {
    setBookmarks(prev => {
      const next = new Set(prev)
      if (next.has(eventId)) next.delete(eventId)
      else next.add(eventId)
      return next
    })
  }

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))
  }

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }

  const addRegistration = (reg: Registration) => {
    setRegistrations(prev => new Map(prev).set(reg.eventId, reg))
  }

  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <AppContext.Provider value={{ currentUser, bookmarks, notifications, registrations, login, logout, toggleBookmark, markNotificationRead, markAllRead, addRegistration, unreadCount }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error("useApp must be used within AppProvider")
  return ctx
}
