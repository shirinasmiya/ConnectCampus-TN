import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { AppProvider, useApp } from "./context/AppContext"
import Login from "./pages/Login"
import Home from "./pages/Home"
import Explore from "./pages/Explore"
import EventDetail from "./pages/EventDetail"
import Passport from "./pages/Passport"
import Notifications from "./pages/Notifications"
import Admin from "./pages/Admin"
import AppShell from "./components/layout/AppShell"

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { currentUser } = useApp()
  if (!currentUser) return <Navigate to="/" replace />
  return <>{children}</>
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/home" element={<ProtectedRoute><AppShell><Home /></AppShell></ProtectedRoute>} />
      <Route path="/explore" element={<ProtectedRoute><AppShell><Explore /></AppShell></ProtectedRoute>} />
      <Route path="/events/:id" element={<ProtectedRoute><AppShell><EventDetail /></AppShell></ProtectedRoute>} />
      <Route path="/passport" element={<ProtectedRoute><AppShell><Passport /></AppShell></ProtectedRoute>} />
      <Route path="/notifications" element={<ProtectedRoute><AppShell><Notifications /></AppShell></ProtectedRoute>} />
      <Route path="/admin" element={<ProtectedRoute><AppShell><Admin /></AppShell></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  )
}
