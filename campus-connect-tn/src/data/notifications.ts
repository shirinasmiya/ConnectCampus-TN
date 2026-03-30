export type NotificationType = "confirmed" | "reminder" | "info" | "cancelled"

export interface Notification {
  id: string
  type: NotificationType
  title: string
  body: string
  timestamp: string
  read: boolean
  eventId?: string
}

const now = new Date()
const hoursAgo = (h: number) => new Date(now.getTime() - h * 3600000).toISOString()
const daysAgo = (d: number) => new Date(now.getTime() - d * 86400000).toISOString()

export const mockNotifications: Notification[] = [
  { id: "n1", type: "confirmed", title: "Registration Confirmed", body: "You are registered for HackFest TN 2026. Check your email for details.", timestamp: hoursAgo(1), read: false, eventId: "hackfest-tn" },
  { id: "n2", type: "reminder", title: "Deadline Tomorrow", body: "Registration for Coimbatore Tech Summit closes tomorrow. Register now!", timestamp: hoursAgo(3), read: false, eventId: "coimbatore-tech-summit" },
  { id: "n3", type: "info", title: "Event Update", body: "Pragyan 2026 venue has been updated to NIT Trichy Main Campus.", timestamp: hoursAgo(6), read: false, eventId: "pragyan" },
  { id: "n4", type: "confirmed", title: "Registration Confirmed", body: "You have successfully registered for Pragyan 2026.", timestamp: daysAgo(1), read: true, eventId: "pragyan" },
  { id: "n5", type: "reminder", title: "Event Starting Soon", body: "VIT TechFest 2026 starts today at 8:00 AM. Do not miss it!", timestamp: daysAgo(1), read: true, eventId: "vit-techfest" },
  { id: "n6", type: "info", title: "New Event Added", body: "Designathon 2026 by SREC has been added. Early bird registrations open!", timestamp: daysAgo(2), read: true, eventId: "srec-designathon" },
  { id: "n7", type: "cancelled", title: "Event Cancelled", body: "The scheduled workshop on Blockchain has been cancelled due to unforeseen circumstances.", timestamp: daysAgo(2), read: true },
  { id: "n8", type: "reminder", title: "Registration Closing Soon", body: "Only 3 days left to register for Kurukshetra 2026. Secure your spot!", timestamp: daysAgo(3), read: true, eventId: "kurukshetra" },
  { id: "n9", type: "confirmed", title: "Team Registered", body: "Your team has been registered for CodeBlitz 2026. Team ID: CB-2026-089.", timestamp: daysAgo(4), read: true, eventId: "skcet-codeblitz" },
  { id: "n10", type: "info", title: "Results Announced", body: "Anna University National Symposium results are out. Check the leaderboard.", timestamp: daysAgo(5), read: true, eventId: "anna-symposium" },
]
