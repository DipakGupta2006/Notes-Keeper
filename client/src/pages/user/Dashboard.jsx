import { useEffect, useState } from "react"
import { Link, Navigate } from "react-router-dom"
import {
  AlertCircle,
  Archive,
  ArrowRight,
  FileText,
  Pin,
  Plus,
  StickyNote,
} from "lucide-react"
import { useAuth } from "../../context/AuthContext"
import api from "../../api/axiosInstance"
import AppNavbar from "../../components/AppNavbar"

const Dashboard = () => {
  const { user, accessToken, loading: authLoading } = useAuth()

  const [dashboardData, setDashboardData] = useState(null)
  const [dataLoading, setDataLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState("")

  useEffect(() => {
    if (authLoading || !accessToken) return

    const fetchDashboard = async () => {
      setDataLoading(true)
      setErrorMessage("")

      try {
        const response = await api.get("/note", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        })

        setDashboardData(response.data.dashboard)
      } catch (error) {
        setErrorMessage(
          error.response?.data?.message ||
            "Could not load your dashboard. Please try again."
        )
      } finally {
        setDataLoading(false)
      }
    }

    fetchDashboard()
  }, [accessToken, authLoading])

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF9F6] text-stone-600">
        <p className="text-sm font-medium">Loading your workspace...</p>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  const statCards = dashboardData
    ? [
        {
          label: "Active notes",
          value: dashboardData.activeNotesCount,
          to: "/list",
          icon: FileText,
          accent: "bg-amber-100 text-amber-800",
          description: "Notes on your main board",
        },
        {
          label: "Pinned notes",
          value: dashboardData.pinnedNotesCount,
          to: "/list",
          icon: Pin,
          accent: "bg-sky-100 text-sky-800",
          description: "Priorities kept at hand",
        },
        {
          label: "Archived notes",
          value: dashboardData.archivedNotesCount,
          to: "/archive",
          icon: Archive,
          accent: "bg-emerald-100 text-emerald-800",
          description: "Saved safely for later",
        },
      ]
    : []

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-900">
      <AppNavbar />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {/* Welcome Header */}
        <header className="flex flex-col justify-between gap-5 rounded-3xl border border-stone-200/80 bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-stone-900 font-display text-xl font-extrabold text-amber-300 shadow-sm">
              {user.username?.charAt(0)?.toUpperCase() || "U"}
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
                Dashboard
              </p>
              <h1 className="truncate text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl">
                Welcome back, {user.username}
              </h1>
              <p className="truncate text-sm text-stone-500">{user.email}</p>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row">
            <Link
              to="/list"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-white px-4 text-sm font-semibold text-stone-800 transition-colors hover:bg-stone-100"
            >
              View all notes
            </Link>
            <Link
              to="/create"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-stone-900 px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-stone-800"
            >
              <Plus className="h-4 w-4" strokeWidth={2.5} />
              Create note
            </Link>
          </div>
        </header>

        {/* Loading Skeletons */}
        {dataLoading && (
          <div className="mt-8 space-y-8" aria-label="Loading dashboard">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-32 animate-pulse rounded-2xl border border-stone-200 bg-white p-6"
                />
              ))}
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-44 animate-pulse rounded-2xl border border-stone-200 bg-white p-5"
                />
              ))}
            </div>
          </div>
        )}

        {/* Error Alert */}
        {errorMessage && (
          <div
            role="alert"
            className="mt-8 flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3.5 text-sm text-rose-800"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Dashboard Content */}
        {!dataLoading && dashboardData && (
          <>
            {/* Stats */}
            <section
              aria-label="Note statistics"
              className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3"
            >
              {statCards.map((card) => {
                const Icon = card.icon
                return (
                  <Link
                    key={card.label}
                    to={card.to}
                    className="group flex flex-col justify-between rounded-2xl border border-stone-200/80 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${card.accent}`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <ArrowRight className="h-4 w-4 text-stone-400 transition-transform group-hover:translate-x-0.5 group-hover:text-stone-700" />
                    </div>
                    <div className="mt-5">
                      <p className="font-display text-3xl font-extrabold tracking-tight text-stone-900">
                        {card.value}
                      </p>
                      <h2 className="mt-1 text-sm font-semibold text-stone-800">
                        {card.label}
                      </h2>
                      <p className="text-xs text-stone-500">
                        {card.description}
                      </p>
                    </div>
                  </Link>
                )
              })}
            </section>

            {/* Recent Notes */}
            <section aria-label="Recent notes" className="mt-10">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="text-xl font-extrabold tracking-tight text-stone-900 sm:text-2xl">
                    Recent notes
                  </h2>
                  <p className="mt-1 text-sm text-stone-500">
                    Your latest updated active notes.
                  </p>
                </div>
                {dashboardData.recentNotes?.length > 0 && (
                  <Link
                    to="/list"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-stone-700 transition-colors hover:text-stone-900"
                  >
                    See all notes
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </div>

              {dashboardData.recentNotes?.length > 0 ? (
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {dashboardData.recentNotes.map((note) => (
                    <Link
                      key={note._id}
                      to={`/detail/${note._id}`}
                      style={{ backgroundColor: note.color || "#FFFFFF" }}
                      className="group flex flex-col justify-between rounded-2xl border border-stone-900/10 p-5 text-stone-900 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="line-clamp-2 text-base font-bold leading-snug text-stone-900">
                            {note.title}
                          </h3>
                          {note.isPinned && (
                            <span
                              title="Pinned"
                              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-stone-900/15 text-stone-900"
                            >
                              <Pin className="h-3.5 w-3.5" fill="currentColor" />
                            </span>
                          )}
                        </div>
                        <p className="mt-2 line-clamp-3 whitespace-pre-wrap break-words text-sm leading-relaxed text-stone-800/85">
                          {note.content}
                        </p>
                      </div>

                      <div className="mt-5 space-y-3 border-t border-stone-900/10 pt-3">
                        {note.tags?.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {note.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-md bg-stone-900/10 px-2 py-0.5 text-[11px] font-semibold capitalize text-stone-800"
                              >
                                #{tag}
                              </span>
                            ))}
                          </div>
                        )}
                        <div className="flex items-center justify-between text-xs font-medium text-stone-800/75">
                          <span>
                            Updated{" "}
                            {new Date(note.updatedAt).toLocaleDateString(
                              undefined,
                              {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              }
                            )}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-stone-900 opacity-80 transition-transform group-hover:translate-x-0.5">
                            Open
                            <ArrowRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="mt-5 flex flex-col items-center justify-center rounded-3xl border border-dashed border-stone-300 bg-white px-6 py-14 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-800">
                    <StickyNote className="h-7 w-7" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-stone-900">
                    No notes yet
                  </h3>
                  <p className="mt-1.5 max-w-sm text-sm text-stone-500">
                    Capture your first idea, checklist, or reminder to see it
                    appear here.
                  </p>
                  <Link
                    to="/create"
                    className="mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-stone-900 px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-stone-800"
                  >
                    <Plus className="h-4 w-4" />
                    Create your first note
                  </Link>
                </div>
              )}
            </section>
          </>
        )}
      </main>
    </div>
  )
}

export default Dashboard
