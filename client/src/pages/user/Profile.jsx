import { useEffect, useState } from "react"
import { Link, Navigate } from "react-router-dom"
import {
  AlertCircle,
  Archive,
  ArrowRight,
  Calendar,
  FileText,
  Mail,
  Plus,
  ShieldCheck,
} from "lucide-react"
import AppNavbar from "../../components/AppNavbar"
import api from "../../api/axiosInstance"
import { useAuth } from "../../context/AuthContext"

const Profile = () => {
  const { user, accessToken, loading: authLoading } = useAuth()
  const [profile, setProfile] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState("")

  useEffect(() => {
    if (authLoading || !accessToken) return

    const fetchProfile = async () => {
      setIsLoading(true)
      setErrorMessage("")

      try {
        const response = await api.get("/auth/me", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        })

        setProfile(response.data)
      } catch (error) {
        setErrorMessage(
          error.response?.data?.message ||
            "Could not load your profile. Please try again."
        )
      } finally {
        setIsLoading(false)
      }
    }

    fetchProfile()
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

  const profileUser = profile?.user || user
  const avatarLetter = profileUser.username?.charAt(0)?.toUpperCase() || "U"

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-900">
      <AppNavbar />

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
              Account
            </p>
            <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-stone-900">
              Your profile
            </h1>
            <p className="mt-1 text-sm text-stone-500">
              Manage your account details and jump straight into your notes.
            </p>
          </div>

          <Link
            to="/list"
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 self-start rounded-xl border border-stone-300 bg-white px-4 text-sm font-semibold text-stone-800 transition-colors hover:bg-stone-100 sm:self-auto"
          >
            View your notes
            <ArrowRight className="h-4 w-4" />
          </Link>
        </header>

        {errorMessage && (
          <div
            role="alert"
            className="mt-6 flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3.5 text-sm text-rose-800"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
            <span>{errorMessage}</span>
          </div>
        )}

        {isLoading ? (
          <div className="mt-8 h-64 animate-pulse rounded-3xl border border-stone-200 bg-white p-8" />
        ) : (
          <div className="mt-8 space-y-6">
            {/* Profile Hero Card */}
            <section
              aria-label="Profile information"
              className="overflow-hidden rounded-3xl border border-stone-200/80 bg-white shadow-xs"
            >
              <div className="h-24 bg-gradient-to-r from-stone-900 via-stone-800 to-stone-900 sm:h-28" />

              <div className="px-6 pb-7 sm:px-8">
                <div className="flex flex-col gap-4 pt-3 sm:flex-row sm:items-start sm:justify-between sm:pt-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-5">
                    <span className="-mt-14 flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl border-4 border-white bg-amber-300 font-display text-3xl font-extrabold text-stone-900 shadow-md sm:-mt-16">
                      {avatarLetter}
                    </span>
                    <div className="min-w-0 pt-0.5">
                      <h2 className="truncate text-2xl font-extrabold tracking-tight text-stone-900">
                        {profileUser.username}
                      </h2>
                      <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-stone-500">
                        <Mail className="h-4 w-4 shrink-0" />
                        <span className="truncate">{profileUser.email}</span>
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200 sm:mt-1">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Protected account
                  </span>
                </div>

                {/* Details Grid */}
                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-stone-200/80 bg-[#FAF9F6] p-5">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-500">
                      <FileText className="h-4 w-4 text-amber-700" />
                      Total notes created
                    </div>
                    <p className="mt-2 font-display text-3xl font-extrabold text-stone-900">
                      {profile?.stats ? profile.stats.totalNotes : "—"}
                    </p>
                    <p className="mt-1 text-xs text-stone-500">
                      Includes both active and archived notes.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-stone-200/80 bg-[#FAF9F6] p-5">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-500">
                      <Calendar className="h-4 w-4 text-sky-700" />
                      Member since
                    </div>
                    <p className="mt-2 font-display text-2xl font-extrabold text-stone-900">
                      {profileUser.createdAt
                        ? new Date(profileUser.createdAt).toLocaleDateString(
                            undefined,
                            {
                              month: "long",
                              day: "numeric",
                              year: "numeric",
                            }
                          )
                        : "—"}
                    </p>
                    <p className="mt-1 text-xs text-stone-500">
                      Account joined date.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Quick Links */}
            <section
              aria-label="Quick actions"
              className="grid grid-cols-1 gap-4 sm:grid-cols-3"
            >
              <Link
                to="/create"
                className="group flex items-center justify-between rounded-2xl border border-stone-200/80 bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
                    <Plus className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-bold text-stone-900">
                    New note
                  </span>
                </div>
                <ArrowRight className="h-4 w-4 text-stone-400 transition-transform group-hover:translate-x-0.5 group-hover:text-stone-700" />
              </Link>

              <Link
                to="/list"
                className="group flex items-center justify-between rounded-2xl border border-stone-200/80 bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-800">
                    <FileText className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-bold text-stone-900">
                    Active notes
                  </span>
                </div>
                <ArrowRight className="h-4 w-4 text-stone-400 transition-transform group-hover:translate-x-0.5 group-hover:text-stone-700" />
              </Link>

              <Link
                to="/archive"
                className="group flex items-center justify-between rounded-2xl border border-stone-200/80 bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
                    <Archive className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-bold text-stone-900">
                    Archive
                  </span>
                </div>
                <ArrowRight className="h-4 w-4 text-stone-400 transition-transform group-hover:translate-x-0.5 group-hover:text-stone-700" />
              </Link>
            </section>
          </div>
        )}
      </main>
    </div>
  )
}

export default Profile
