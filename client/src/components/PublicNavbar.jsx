import { useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { ArrowRight, Menu, StickyNote, X } from "lucide-react"
import { useAuth } from "../context/AuthContext"

const PublicNavbar = () => {
  const { user, loading } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleSectionClick = (sectionId) => {
    setMenuOpen(false)

    if (location.pathname === "/") {
      const element = document.getElementById(sectionId)
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
      }
      return
    }

    navigate("/", { state: { scrollTo: sectionId } })
  }

  const isLogin = location.pathname === "/login"
  const isRegister = location.pathname === "/register"

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-[#FAF9F6]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-stone-900 text-amber-300 shadow-sm transition-transform duration-200 group-hover:-rotate-3">
            <StickyNote className="h-5 w-5" strokeWidth={2.1} />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-stone-900">
            Notes Keeper
          </span>
        </Link>

        {/* Desktop nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          <button
            type="button"
            onClick={() => handleSectionClick("features")}
            className="cursor-pointer rounded-lg px-3.5 py-2 text-sm font-medium text-stone-600 transition-colors hover:bg-stone-200/60 hover:text-stone-900"
          >
            Features
          </button>
          <button
            type="button"
            onClick={() => handleSectionClick("palette")}
            className="cursor-pointer rounded-lg px-3.5 py-2 text-sm font-medium text-stone-600 transition-colors hover:bg-stone-200/60 hover:text-stone-900"
          >
            Colors
          </button>
          <button
            type="button"
            onClick={() => handleSectionClick("how-it-works")}
            className="cursor-pointer rounded-lg px-3.5 py-2 text-sm font-medium text-stone-600 transition-colors hover:bg-stone-200/60 hover:text-stone-900"
          >
            How it works
          </button>
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2.5 md:flex">
          {!loading && user ? (
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-1.5 rounded-xl bg-stone-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-stone-800"
            >
              Go to Dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                  isLogin
                    ? "bg-stone-200/80 text-stone-900"
                    : "text-stone-700 hover:bg-stone-200/60 hover:text-stone-900"
                }`}
              >
                Log in
              </Link>
              <Link
                to="/register"
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold shadow-sm transition-all ${
                  isRegister
                    ? "bg-amber-400 text-stone-900 hover:bg-amber-300"
                    : "bg-stone-900 text-white hover:bg-stone-800"
                }`}
              >
                Get started
                <ArrowRight className="h-4 w-4" />
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-700 transition-colors hover:bg-stone-100 md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="border-t border-stone-200/80 bg-[#FAF9F6] px-4 pb-5 pt-3 shadow-lg md:hidden">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col gap-1"
          >
            <button
              type="button"
              onClick={() => handleSectionClick("features")}
              className="flex min-h-[44px] w-full items-center rounded-xl px-3.5 text-left text-sm font-medium text-stone-700 transition-colors hover:bg-stone-200/60"
            >
              Features
            </button>
            <button
              type="button"
              onClick={() => handleSectionClick("palette")}
              className="flex min-h-[44px] w-full items-center rounded-xl px-3.5 text-left text-sm font-medium text-stone-700 transition-colors hover:bg-stone-200/60"
            >
              Colors
            </button>
            <button
              type="button"
              onClick={() => handleSectionClick("how-it-works")}
              className="flex min-h-[44px] w-full items-center rounded-xl px-3.5 text-left text-sm font-medium text-stone-700 transition-colors hover:bg-stone-200/60"
            >
              How it works
            </button>
          </nav>

          <div className="mt-3 flex flex-col gap-2 border-t border-stone-200/80 pt-3">
            {!loading && user ? (
              <Link
                to="/dashboard"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-stone-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-stone-800"
              >
                Go to Dashboard
                <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center justify-center rounded-xl border border-stone-300 bg-white px-4 text-sm font-semibold text-stone-800 transition-colors hover:bg-stone-100"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-stone-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-stone-800"
                >
                  Get started free
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}

export default PublicNavbar
