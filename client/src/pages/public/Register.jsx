import { useEffect, useRef, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  User,
} from "lucide-react"
import PublicNavbar from "../../components/PublicNavbar"
import api from "../../api/axiosInstance"

const HIGHLIGHTS = [
  "15 pastel note colors to scan your board easily",
  "15 built-in tags for work, study, ideas, and more",
  "One-click pinning, archiving, search, and sorting",
  "Private workspace secured with encrypted auth",
]

const Register = () => {
  const navigate = useNavigate()
  const redirectTimerRef = useRef(null)

  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [message, setMessage] = useState({ type: "", text: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current)
      }
    }
  }, [])

  const passwordsMismatch =
    confirmPassword.length > 0 && password !== confirmPassword

  const handleSubmit = async (event) => {
    event.preventDefault()
    setMessage({ type: "", text: "" })
    setIsSubmitting(true)

    try {
      const response = await api.post("/auth/register", {
        username,
        email,
        password,
        confirmPassword,
      })

      const createdUsername = response.data.user?.username || username

      setMessage({
        type: "success",
        text: `${response.data.message}, ${createdUsername}! Redirecting to login...`,
      })

      redirectTimerRef.current = setTimeout(() => navigate("/login"), 2000)
    } catch (error) {
      setMessage({
        type: "error",
        text:
          error.response?.data?.message ||
          "Registration failed. Please try again.",
      })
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
          className="pointer-events-none absolute -right-24 top-12 h-72 w-72 rounded-full bg-emerald-200/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-8 h-72 w-72 rounded-full bg-amber-200/35 blur-3xl"
        />

        <div className="relative grid w-full max-w-4xl overflow-hidden rounded-3xl border border-stone-200/90 bg-white shadow-xl shadow-stone-900/5 lg:grid-cols-12">
          {/* Left editorial panel (desktop) */}
          <aside className="hidden flex-col justify-between bg-stone-900 p-10 text-white lg:col-span-5 lg:flex">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-emerald-200">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                Free personal workspace
              </span>
              <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight">
                A calm home for all your notes.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-stone-300">
                Set up your account in seconds and start organizing ideas with
                clarity.
              </p>

              <ul className="mt-8 space-y-3.5">
                {HIGHLIGHTS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-stone-200">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-300/20 text-amber-300">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 rounded-2xl bg-[#CCFF90] p-4 text-stone-900 shadow-md">
              <p className="text-xs font-bold uppercase tracking-wide text-stone-800/70">
                Note preview
              </p>
              <p className="mt-1 text-sm font-bold">
                Everything starts with a single note.
              </p>
              <div className="mt-3 flex gap-1.5">
                <span className="rounded-md bg-stone-900/10 px-2 py-0.5 text-[11px] font-semibold">
                  #ideas
                </span>
                <span className="rounded-md bg-stone-900/10 px-2 py-0.5 text-[11px] font-semibold">
                  #general
                </span>
              </div>
            </div>
          </aside>

          {/* Right form panel */}
          <section className="p-6 sm:p-10 lg:col-span-7">
            <div className="mx-auto w-full max-w-sm">
              <h1 className="text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl">
                Create your account
              </h1>
              <p className="mt-2 text-sm text-stone-600">
                Sign up to start organizing your notes.
              </p>

              {message.text && (
                <div
                  role={message.type === "error" ? "alert" : "status"}
                  className={`mt-5 flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-sm ${
                    message.type === "success"
                      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                      : "border-rose-200 bg-rose-50 text-rose-800"
                  }`}
                >
                  {message.type === "success" ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                  )}
                  <span>{message.text}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="username"
                    className="mb-1.5 block text-sm font-medium text-stone-800"
                  >
                    Username
                  </label>
                  <div className="relative">
                    <User
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
                    />
                    <input
                      id="username"
                      type="text"
                      autoComplete="username"
                      placeholder="Choose a username"
                      value={username}
                      onChange={(event) => setUsername(event.target.value)}
                      required
                      className="block h-11 w-full rounded-xl border border-stone-300 bg-stone-50/60 pl-10 pr-3.5 text-sm text-stone-900 placeholder:text-stone-400 transition-colors focus:border-stone-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-stone-900/10"
                    />
                  </div>
                </div>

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
                      autoComplete="new-password"
                      placeholder="Create a password"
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

                <div>
                  <label
                    htmlFor="confirmPassword"
                    className="mb-1.5 block text-sm font-medium text-stone-800"
                  >
                    Confirm password
                  </label>
                  <div className="relative">
                    <Lock
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
                    />
                    <input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder="Confirm your password"
                      value={confirmPassword}
                      onChange={(event) => setConfirmPassword(event.target.value)}
                      required
                      className={`block h-11 w-full rounded-xl border bg-stone-50/60 pl-10 pr-11 text-sm text-stone-900 placeholder:text-stone-400 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                        passwordsMismatch
                          ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/15"
                          : "border-stone-300 focus:border-stone-900 focus:ring-stone-900/10"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((prev) => !prev)}
                      aria-label={
                        showConfirmPassword
                          ? "Hide confirm password"
                          : "Show confirm password"
                      }
                      className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-stone-500 transition-colors hover:bg-stone-200/70 hover:text-stone-800"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  {passwordsMismatch && (
                    <p className="mt-1.5 text-xs font-medium text-rose-600">
                      Passwords do not match.
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || message.type === "success"}
                  className="mt-2 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-stone-900 px-4 text-sm font-semibold text-white shadow-sm transition-all hover:bg-stone-800 disabled:cursor-not-allowed disabled:opacity-65"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Creating account...
                    </>
                  ) : (
                    <>
                      Create account
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>

              <p className="mt-6 text-center text-sm text-stone-600">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-semibold text-stone-900 underline decoration-amber-400 decoration-2 underline-offset-4 transition-colors hover:text-amber-700"
                >
                  Sign in
                </Link>
              </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

export default Register
