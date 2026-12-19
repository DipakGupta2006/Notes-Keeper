import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  Pin,
} from "lucide-react"
import PublicNavbar from "../../components/PublicNavbar"
import api from "../../api/axiosInstance"
import { useAuth } from "../../context/AuthContext"

const Login = () => {
  const navigate = useNavigate()
  const { setUser, setAccessToken } = useAuth()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setErrorMessage("")
    setIsSubmitting(true)

    try {
      const response = await api.post("/auth/login", {
        email,
        password,
      })

      setAccessToken(response.data.accessToken)
      setUser(response.data.user)
      navigate("/dashboard")
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Login failed. Please try again."
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-stone-900">
      <PublicNavbar />

      <main className="relative flex flex-1 items-center justify-center overflow-hidden bg-paper-dots px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-amber-200/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-8 h-72 w-72 rounded-full bg-sky-200/35 blur-3xl"
        />

        <div className="relative grid w-full max-w-4xl overflow-hidden rounded-3xl border border-stone-200/90 bg-white shadow-xl shadow-stone-900/5 lg:grid-cols-12">
          {/* Left editorial panel (desktop) */}
          <aside className="hidden flex-col justify-between bg-stone-900 p-10 text-white lg:col-span-5 lg:flex">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-amber-200">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
                Welcome back
              </span>
              <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight">
                Pick up right where you left off.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-stone-300">
                Your pinned priorities, color-coded notes, and archived ideas
                are waiting inside your workspace.
              </p>
            </div>

            {/* Decorative note cards */}
            <div className="mt-10 space-y-3">
              <div className="rotate-[-1.5deg] rounded-2xl bg-[#FFF475] p-4 text-stone-900 shadow-md">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold">Weekly focus</span>
                  <Pin className="h-3.5 w-3.5" fill="currentColor" />
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-stone-800">
                  Review sprint goals, finish draft notes, and organize reading
                  tags.
                </p>
              </div>
              <div className="translate-x-3 rotate-[1.2deg] rounded-2xl bg-[#CBF0F8] p-4 text-stone-900 shadow-md">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold">Quick reminder</span>
                  <span className="rounded bg-stone-900/10 px-1.5 py-0.5 text-[10px] font-semibold">
                    #personal
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-stone-800">
                  Everything stays synced and neatly sorted by tags and colors.
                </p>
              </div>
            </div>
          </aside>

          {/* Right form panel */}
          <section className="p-6 sm:p-10 lg:col-span-7">
            <div className="mx-auto w-full max-w-sm">
              <h1 className="text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl">
                Sign in
              </h1>
              <p className="mt-2 text-sm text-stone-600">
                Enter your email and password to access your notes.
              </p>

              {errorMessage && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-3 text-sm text-rose-800"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-sm font-medium text-stone-800"
                  >
                    Email address
                  </label>
                  <div className="relative">
                    <Mail
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
                    />
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      required
                      className="block h-11 w-full rounded-xl border border-stone-300 bg-stone-50/60 pl-10 pr-3.5 text-sm text-stone-900 placeholder:text-stone-400 transition-colors focus:border-stone-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-stone-900/10"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="password"
                    className="mb-1.5 block text-sm font-medium text-stone-800"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <Lock
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
                    />
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      required
                      className="block h-11 w-full rounded-xl border border-stone-300 bg-stone-50/60 pl-10 pr-11 text-sm text-stone-900 placeholder:text-stone-400 transition-colors focus:border-stone-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-stone-900/10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-stone-500 transition-colors hover:bg-stone-200/70 hover:text-stone-800"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-2 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-stone-900 px-4 text-sm font-semibold text-white shadow-sm transition-all hover:bg-stone-800 disabled:cursor-not-allowed disabled:opacity-65"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Signing in...
                    </>
                  ) : (
                    <>
                      Sign in
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>

              <p className="mt-6 text-center text-sm text-stone-600">
                Don&apos;t have an account?{" "}
                <Link
                  to="/register"
                  className="font-semibold text-stone-900 underline decoration-amber-400 decoration-2 underline-offset-4 transition-colors hover:text-amber-700"
                >
                  Create one
                </Link>
              </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

export default Login
