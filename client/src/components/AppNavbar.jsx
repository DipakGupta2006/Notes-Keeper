import { useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import {
  Archive,
  FileText,
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  StickyNote,
  User,
  X,
} from "lucide-react"
import { useAuth } from "../context/AuthContext"
import { useToast } from "../context/ToastContext"
import api from "../api/axiosInstance"

const NAV_ITEMS = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/list", label: "Notes", icon: FileText },
  { to: "/archive", label: "Archive", icon: Archive },
  { to: "/profile", label: "Profile", icon: User },
]

const AppNavbar = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, setUser, setAccessToken } = useAuth()
  const { showToast } = useToast()

  const [menuOpen, setMenuOpen] = useState(false)
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const handleLogout = async () => {
    setIsLoggingOut(true)
    try {
      await api.post("/auth/logout")
    } catch (error) {
      console.error(error.response?.data || error.message)
    } finally {
      setUser(null)
      setAccessToken("")
      setMenuOpen(false)
      setIsLoggingOut(false)
      showToast("You have been signed out.", "info")
      navigate("/login", { replace: true })
    }
  }

  const isRouteActive = (to) => {
    if (to === "/list") {
      return (
        location.pathname === "/list" ||
        location.pathname.startsWith("/detail/") ||
        location.pathname.startsWith("/edit/")
      )
    }
    return location.pathname === to
  }

  const userInitial = user?.username?.charAt(0)?.toUpperCase() || "U"

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-[#FAF9F6]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          to="/dashboard"
          onClick={() => setMenuOpen(false)}
          className="group flex shrink-0 items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-stone-900 text-amber-300 shadow-sm transition-transform duration-200 group-hover:-rotate-3">
            <StickyNote className="h-5 w-5" strokeWidth={2.1} />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-stone-900">
            Notes Keeper
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Application navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const active = isRouteActive(item.to)
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-stone-900 text-white shadow-xs"
                    : "text-stone-600 hover:bg-stone-200/70 hover:text-stone-900"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Desktop right actions */}
        <div className="hidden items-center gap-2.5 md:flex">
          <Link
            to="/create"
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-300 px-3.5 py-2 text-sm font-semibold text-stone-900 shadow-xs transition-all hover:bg-amber-200"
          >
            <Plus className="h-4 w-4" strokeWidth={2.4} />
            New note
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoggingOut}
            title="Sign out"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm font-medium text-stone-700 transition-colors hover:border-stone-300 hover:bg-stone-100 hover:text-stone-900 disabled:opacity-60"
          >
            <LogOut className="h-4 w-4" />
            <span>{isLoggingOut ? "Signing out..." : "Logout"}</span>
          </button>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <Link
            to="/create"
            onClick={() => setMenuOpen(false)}
            aria-label="Create note"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-300 text-stone-900 shadow-xs transition-colors hover:bg-amber-200"
          >
            <Plus className="h-5 w-5" strokeWidth={2.4} />
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-700 transition-colors hover:bg-stone-100"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="border-t border-stone-200/80 bg-[#FAF9F6] px-4 pb-5 pt-3 shadow-lg md:hidden">
          {user && (
            <div className="mb-3 flex items-center gap-3 rounded-2xl border border-stone-200/80 bg-white px-3.5 py-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-stone-900 font-display text-sm font-bold text-amber-300">
                {userInitial}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-stone-900">
                  {user.username}
                </p>
                <p className="truncate text-xs text-stone-500">{user.email}</p>
              </div>
            </div>
          )}

          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon
              const active = isRouteActive(item.to)
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className={`flex min-h-[44px] items-center gap-2.5 rounded-xl px-3.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-stone-900 text-white"
                      : "text-stone-700 hover:bg-stone-200/70"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              )
            })}
            <Link
              to="/create"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[44px] items-center gap-2.5 rounded-xl bg-amber-300 px-3.5 text-sm font-semibold text-stone-900 transition-colors hover:bg-amber-200"
            >
              <Plus className="h-4 w-4" strokeWidth={2.4} />
              Create new note
            </Link>
          </nav>

          <div className="mt-3 border-t border-stone-200/80 pt-3">
            <button
              type="button"
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-4 text-sm font-semibold text-stone-800 transition-colors hover:bg-stone-100 disabled:opacity-60"
            >
              <LogOut className="h-4 w-4" />
              {isLoggingOut ? "Signing out..." : "Logout"}
            </button>
          </div>
        </div>
      )}
    </header>
  )
}

export default AppNavbar
