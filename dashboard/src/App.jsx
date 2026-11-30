import { useState } from "react"
import { Routes, Route, Navigate } from "react-router-dom"
import { auth } from "./lib/api"
import { ContentProvider } from "./lib/ContentContext"
import Login from "./pages/Login"
import Layout from "./components/Layout"
import MenuManager from "./pages/MenuManager"
import SectionsEditor from "./pages/SectionsEditor"
import ImagesManager from "./pages/ImagesManager"
import Reservations from "./pages/Reservations"
import SettingsPage from "./pages/SettingsPage"

export default function App() {
  const [authed, setAuthed] = useState(!!auth.get())
  if (!authed) return <Login onLogin={() => setAuthed(true)} />

  return (
    <ContentProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Navigate to="/menu" replace />} />
          <Route path="/menu" element={<MenuManager />} />
          <Route path="/sections" element={<SectionsEditor />} />
          <Route path="/images" element={<ImagesManager />} />
          <Route path="/reservations" element={<Reservations />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </ContentProvider>
  )
}