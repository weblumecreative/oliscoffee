import { useEffect } from "react"
import { Routes, Route, useLocation } from "react-router-dom"
import { AnimatePresence, motion } from "motion/react"
import { config } from "@/config"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import ScrollProgress from "@/components/ScrollProgress"
import Home from "@/pages/Home"
import MenuPage from "@/pages/MenuPage"
import StoryPage from "@/pages/StoryPage"
import GalleryPage from "@/pages/GalleryPage"
import ReservePage from "@/pages/ReservePage"

const SMOOTH_SCROLL = false // set to false for normal browser scrolling

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  const location = useLocation()

  useEffect(() => {
    document.title = `${config.site.name} | ${config.site.tagline}`
    document.querySelector('meta[name="description"]')?.setAttribute("content", config.site.description)
  }, [])

  return (
    <>
      <ScrollProgress />
      <ScrollToTop />
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/story" element={<StoryPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/reserve" element={<ReservePage />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
      <Footer />
    </>
  )
}