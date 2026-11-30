import { useEffect, useState } from "react"
import { Link, NavLink } from "react-router-dom"
import { Menu } from "lucide-react"
import { config } from "@/config"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const linkClass = ({ isActive }) =>
    `relative py-1 text-sm tracking-wide transition-colors hover:text-primary after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-primary after:transition-transform hover:after:scale-x-100 ${
      isActive ? "text-primary after:scale-x-100" : ""
    }`

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-base-300 bg-base-100/80 py-3 backdrop-blur-md" : "py-5"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
        <Link to="/" className="font-display text-2xl font-semibold">
  {config.site.name.split(" ")[0]}
  <span className="text-primary"> {config.site.name.split(" ").slice(1).join(" ")}</span>
</Link>

        <nav className="hidden items-center gap-8 md:flex">
          {config.nav.map((n) => (
            <NavLink key={n.to} to={n.to} end className={linkClass}>{n.label}</NavLink>
          ))}
          <Link to="/reserve" className="btn btn-primary btn-sm rounded-full px-5">Reserve</Link>
        </nav>

        <Sheet>
          <SheetTrigger className="md:hidden" aria-label="Open menu"><Menu /></SheetTrigger>
          <SheetContent className="bg-base-100">
            <div className="mt-12 flex flex-col gap-6 px-6 text-2xl font-display">
              {config.nav.map((n) => (
                <Link key={n.to} to={n.to} className="hover:text-primary">{n.label}</Link>
              ))}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}