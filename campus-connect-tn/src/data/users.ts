export interface User {
  id: string
  name: string
  college: string
  department: string
  studentId: string
  email: string
  avatar?: string
  registrations: string[]
  year: string
}

export const users: User[] = [
  { id: "u1", name: "Arun Kumar", college: "nit-trichy", department: "Computer Science", studentId: "NIT2023CS001", email: "arun@nit.ac.in", year: "3rd Year", registrations: ["hackfest-tn", "pragyan", "anna-symposium"] },
  { id: "u2", name: "Priya Sharma", college: "psg-tech", department: "Electronics", studentId: "PSG2023EC042", email: "priya@psgtech.ac.in", year: "2nd Year", registrations: ["coimbatore-tech-summit", "psg-cultural-fest", "psg-sports-meet"] },
  { id: "u3", name: "Karthik Rajan", college: "vit-vellore", department: "Information Technology", studentId: "VIT2022IT108", email: "karthik@vit.ac.in", year: "4th Year", registrations: ["vit-techfest", "kurukshetra", "skcet-codeblitz", "thiagarajar-sports"] },
  { id: "u4", name: "Divya Lakshmi", college: "anna-university", department: "Civil Engineering", studentId: "AU2024CE015", email: "divya@annauniv.edu", year: "1st Year", registrations: ["anna-symposium"] },
  { id: "u5", name: "Surya Prakash", college: "ceg-chennai", department: "Mechanical Engineering", studentId: "CEG2023ME077", email: "surya@ceg.ac.in", year: "3rd Year", registrations: ["kurukshetra", "hackfest-tn", "kongu-robowar"] },
]

export const getUser = (id: string) => users.find(u => u.id === id)
export const defaultUser = users[0]
