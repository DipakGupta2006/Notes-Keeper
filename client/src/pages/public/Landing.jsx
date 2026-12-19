import { useEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import {
  Archive,
  ArrowRight,
  Check,
  Palette,
  Pin,
  Plus,
  Search,
  ShieldCheck,
  StickyNote,
  Tag,
} from "lucide-react"
import PublicNavbar from "../../components/PublicNavbar"
import { useAuth } from "../../context/AuthContext"

const NOTE_PALETTE = [
  { hex: "#FFFFFF", name: "White" },
  { hex: "#F28B82", name: "Coral Red" },
  { hex: "#FBBC04", name: "Warm Yellow" },
  { hex: "#FFF475", name: "Soft Lemon" },
  { hex: "#CCFF90", name: "Mint Green" },
  { hex: "#A7FFEB", name: "Teal" },
  { hex: "#CBF0F8", name: "Sky Blue" },
  { hex: "#AECBFA", name: "Periwinkle Blue" },
  { hex: "#D7AEFB", name: "Lavender" },
  { hex: "#FDCFE8", name: "Soft Pink" },
  { hex: "#E6C9A8", name: "Warm Sand" },
  { hex: "#E8EAED", name: "Light Gray" },
  { hex: "#FFD180", name: "Peach" },
  { hex: "#B9F6CA", name: "Pastel Green" },
  { hex: "#FF8A80", name: "Salmon" },
]

const SAMPLE_NOTES = [
  {
    id: "n1",
    title: "Product launch checklist",
    content: "Finalize onboarding copy, verify mobile layouts, and share staging link with the team.",
    tags: ["work", "important"],
    color: "#FFF475",
    pinned: true,
    updated: "Today",
  },
  {
    id: "n2",
    title: "Weekend reading list",
    content: "The Design of Everyday Things, Show Your Work, and two bookmarked essays on clarity.",
    tags: ["personal", "study"],
    color: "#CBF0F8",
    pinned: false,
    updated: "2d ago",
  },
  {
    id: "n3",
    title: "App idea: Habit streaks",
    content: "Lightweight daily check-in with calm color blocks and zero noisy notifications.",
    tags: ["ideas", "projects"],
    color: "#CCFF90",
    pinned: true,
    updated: "Yesterday",
  },
  {
    id: "n4",
    title: "Groceries & errands",
    content: "Oat milk, avocados, roasted coffee beans, notebooks, and pick up dry cleaning.",
    tags: ["todo", "shopping"],
    color: "#FDCFE8",
    pinned: false,
    updated: "Today",
  },
]

const PREVIEW_TAGS = ["all", "work", "ideas", "study", "todo"]

const FEATURES = [
  {
    icon: Palette,
    title: "15 curated note colors",
    description:
      "Color-code thoughts from Soft Lemon to Lavender so your board is easy to scan at a single glance.",
    accent: "bg-amber-100 text-amber-800",
  },
  {
    icon: Tag,
    title: "Built-in smart tags",
    description:
      "Categorize every note across 15 everyday tags including Work, Study, Ideas, Todo, Finance, and Travel.",
    accent: "bg-sky-100 text-sky-800",
  },
  {
    icon: Pin,
    title: "Pin top priorities",
    description:
      "Keep critical notes anchored right where you need them with one-click pinning and unpinning.",
    accent: "bg-rose-100 text-rose-800",
  },
  {
    icon: Search,
    title: "Fast search & sorting",
    description:
      "Find notes by title, filter by tag, and sort by newest, oldest, recently updated, A–Z, or pinned first.",
    accent: "bg-emerald-100 text-emerald-800",
  },
  {
    icon: Archive,
    title: "Effortless archiving",
    description:
      "Move finished notes out of your active workspace and restore them whenever you want — nothing is lost.",
    accent: "bg-purple-100 text-purple-800",
  },
  {
    icon: ShieldCheck,
    title: "Private & protected",
    description:
      "Your notes belong only to your account, secured with encrypted passwords and token-based sessions.",
    accent: "bg-stone-200 text-stone-800",
  },
]

const STEPS = [
  {
    step: "01",
    title: "Create your free account",
    description: "Sign up in under a minute with your username and email. No clutter or complicated setup.",
    bg: "#FFF475",
  },
  {
    step: "02",
    title: "Capture & color-code",
    description: "Write notes, pick from 15 pastel colors, attach relevant tags, and pin what matters most.",
    bg: "#CBF0F8",
  },
  {
    step: "03",
    title: "Stay organized effortlessly",
    description: "Search by title, filter by tag, sort your way, and archive completed notes anytime.",
    bg: "#CCFF90",
  },
]

const Landing = () => {
  const { user, loading } = useAuth()
  const location = useLocation()

  const [previewNotes, setPreviewNotes] = useState(SAMPLE_NOTES)
  const [activeTag, setActiveTag] = useState("all")
  const [selectedSwatch, setSelectedSwatch] = useState(NOTE_PALETTE[3])

  useEffect(() => {
    const scrollToId = location.state?.scrollTo
    if (!scrollToId) return

    const timer = setTimeout(() => {
      const target = document.getElementById(scrollToId)
      if (target) {
        target.scrollIntoView({ behavior: "smooth" })
      }
    }, 60)

    return () => clearTimeout(timer)
  }, [location.state])

  const toggleSamplePin = (id) => {
    setPreviewNotes((current) =>
      current.map((note) =>
        note.id === id ? { ...note, pinned: !note.pinned } : note
      )
    )
  }

  const visiblePreviewNotes = previewNotes
    .filter((note) => activeTag === "all" || note.tags.includes(activeTag))
    .sort((a, b) => Number(b.pinned) - Number(a.pinned))

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-900">
      <PublicNavbar />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-stone-200/70 bg-paper-dots">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-amber-200/40 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-sky-200/35 blur-3xl"
          />

          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-24">
            {/* Hero Copy */}
            <div className="text-center lg:col-span-6 lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-stone-700 shadow-xs">
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                Calm, color-coded note taking
              </div>

              <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-stone-900 sm:text-5xl lg:text-[3.5rem]">
                Capture every thought.{" "}
                <span className="relative inline-block">
                  <span className="relative z-10">Keep what matters.</span>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 left-0 right-0 z-0 h-3 rounded-sm bg-amber-300/70 sm:bottom-1.5 sm:h-3.5"
                  />
                </span>
              </h1>

              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg lg:mx-0">
                A clean personal space for ideas, meeting notes, and daily plans.
                Color-code your notes, organize them with tags, pin priorities,
                and find anything in seconds.
              </p>

              <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">
                {!loading && user ? (
                  <Link
                    to="/dashboard"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-stone-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-stone-800 hover:shadow-md"
                  >
                    Open your dashboard
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                ) : (
                  <>
                    <Link
                      to="/register"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-stone-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-stone-800 hover:shadow-md"
                    >
                      Start taking notes free
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      to="/login"
                      className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-800 transition-colors hover:bg-stone-100"
                    >
                      Sign in
                    </Link>
                  </>
                )}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 text-sm text-stone-600 lg:justify-start">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-emerald-600" />
                  15 note colors
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-emerald-600" />
                  Pin &amp; archive workflow
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-emerald-600" />
                  Private account
                </span>
              </div>
            </div>

            {/* Interactive Preview Board */}
            <div className="lg:col-span-6">
              <div className="mx-auto max-w-xl rounded-3xl border border-stone-200/90 bg-white/90 p-4 shadow-xl shadow-stone-900/5 backdrop-blur-sm sm:p-5">
                {/* Preview Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-3.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
                    <span className="ml-2 text-xs font-semibold text-stone-500">
                      Interactive preview
                    </span>
                  </div>
                  <Link
                    to="/register"
                    className="inline-flex items-center gap-1 rounded-lg bg-stone-900 px-2.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-stone-800"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    New note
                  </Link>
                </div>

                {/* Tag Filter Chips */}
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {PREVIEW_TAGS.map((tag) => {
                    const isActive = activeTag === tag
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => setActiveTag(tag)}
                        className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium capitalize transition-all ${
                          isActive
                            ? "bg-stone-900 text-white shadow-xs"
                            : "bg-stone-100 text-stone-600 hover:bg-stone-200 hover:text-stone-900"
                        }`}
                      >
                        {tag === "all" ? "All notes" : `#${tag}`}
                      </button>
                    )
                  })}
                </div>

                {/* Sample Notes Grid */}
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {visiblePreviewNotes.map((note) => (
                    <article
                      key={note.id}
                      style={{ backgroundColor: note.color }}
                      className="group flex flex-col justify-between rounded-2xl border border-stone-900/10 p-4 text-stone-900 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-bold leading-snug text-stone-900">
                            {note.title}
                          </h3>
                          <button
                            type="button"
                            onClick={() => toggleSamplePin(note.id)}
                            aria-label={note.pinned ? `Unpin ${note.title}` : `Pin ${note.title}`}
                            title={note.pinned ? "Unpin note" : "Pin note"}
                            className={`cursor-pointer rounded-lg p-1.5 transition-colors ${
                              note.pinned
                                ? "bg-stone-900/15 text-stone-900"
                                : "text-stone-700/60 hover:bg-stone-900/10 hover:text-stone-900"
                            }`}
                          >
                            <Pin
                              className="h-3.5 w-3.5"
                              fill={note.pinned ? "currentColor" : "none"}
                            />
                          </button>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-stone-800/85">
                          {note.content}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-1">
                          {note.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md bg-stone-900/10 px-2 py-0.5 text-[11px] font-medium text-stone-800"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <span className="shrink-0 text-[11px] font-medium text-stone-700/75">
                          {note.updated}
                        </span>
                      </div>
                    </article>
                  ))}
                </div>

                <p className="mt-3.5 text-center text-xs text-stone-500">
                  Tip: Click a tag to filter or tap the pin icon on any note.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-700">
              Everything you need
            </p>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
              Simple tools that keep your mind clear
            </h2>
            <p className="mt-3.5 text-base text-stone-600">
              Built around speed and clarity — no cluttered toolbars, just the
              essentials to capture, sort, and revisit your notes.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => {
              const Icon = feature.icon
              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-stone-200/80 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-md"
                >
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${feature.accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-stone-900">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </section>

        {/* Color Palette Showcase */}
        <section
          id="palette"
          className="border-y border-stone-200/70 bg-white py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-bold uppercase tracking-widest text-amber-700">
                  Visual organization
                </p>
                <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
                  15 calm colors to match every mood
                </h2>
                <p className="mt-3.5 text-base leading-relaxed text-stone-600">
                  Give urgent tasks a warm Coral Red, brainstorms a Soft Lemon,
                  or study guides a crisp Sky Blue. Click any swatch to preview
                  how it looks on a note card.
                </p>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {NOTE_PALETTE.map((swatch) => {
                    const isSelected = selectedSwatch.hex === swatch.hex
                    return (
                      <button
                        key={swatch.hex}
                        type="button"
                        onClick={() => setSelectedSwatch(swatch)}
                        title={swatch.name}
                        aria-label={`Preview ${swatch.name}`}
                        style={{ backgroundColor: swatch.hex }}
                        className={`h-9 w-9 cursor-pointer rounded-full border transition-all duration-150 sm:h-10 sm:w-10 ${
                          isSelected
                            ? "scale-110 border-stone-900 ring-2 ring-stone-900/20"
                            : "border-stone-300 hover:scale-105 hover:border-stone-500"
                        }`}
                      />
                    )
                  })}
                </div>
              </div>

              <div className="lg:col-span-7">
                <div
                  style={{ backgroundColor: selectedSwatch.hex }}
                  className="rounded-3xl border border-stone-900/10 p-6 text-stone-900 shadow-lg shadow-stone-900/5 transition-colors duration-300 sm:p-8"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-900/10 px-3 py-1 text-xs font-semibold text-stone-900">
                      <Pin className="h-3.5 w-3.5" fill="currentColor" />
                      Pinned note
                    </span>
                    <span className="font-mono text-xs font-semibold text-stone-800/80">
                      {selectedSwatch.name} · {selectedSwatch.hex}
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
                    Design your week with intention
                  </h3>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-stone-800/90 sm:text-base">
                    Pick a shade that makes your notes effortless to spot. Pair
                    colors with tags like Work, Personal, Study, or Ideas to
                    keep your entire board calm and readable.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    <span className="rounded-lg bg-stone-900/10 px-2.5 py-1 text-xs font-semibold text-stone-900">
                      #ideas
                    </span>
                    <span className="rounded-lg bg-stone-900/10 px-2.5 py-1 text-xs font-semibold text-stone-900">
                      #projects
                    </span>
                    <span className="rounded-lg bg-stone-900/10 px-2.5 py-1 text-xs font-semibold text-stone-900">
                      #important
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section
          id="how-it-works"
          className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-700">
              How it works
            </p>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
              From scattered ideas to a tidy board
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {STEPS.map((item) => (
              <div
                key={item.step}
                className="relative flex flex-col rounded-2xl border border-stone-200/80 bg-white p-6 shadow-xs"
              >
                <span
                  style={{ backgroundColor: item.bg }}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone-900/10 font-display text-sm font-extrabold text-stone-900"
                >
                  {item.step}
                </span>
                <h3 className="mt-5 text-lg font-bold text-stone-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-stone-900 px-6 py-14 text-center text-white shadow-xl sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-amber-400/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-sky-400/15 blur-3xl"
            />

            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Ready to organize your notes?
              </h2>
              <p className="mt-3.5 text-base text-stone-300">
                Create your free Notes Keeper account and keep every idea, list,
                and reminder neatly in one place.
              </p>

              <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                <Link
                  to={user ? "/dashboard" : "/register"}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-amber-300 px-6 py-3 text-sm font-bold text-stone-900 transition-colors hover:bg-amber-200"
                >
                  {user ? "Go to Dashboard" : "Create free account"}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                {!user && (
                  <Link
                    to="/login"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-stone-700 bg-stone-800/70 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-stone-800"
                  >
                    Sign in to existing account
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-stone-200/80 bg-[#FAF9F6]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-stone-500 sm:flex-row sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2 font-semibold text-stone-900">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-stone-900 text-amber-300">
              <StickyNote className="h-4 w-4" />
            </span>
            Notes Keeper
          </Link>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <a href="#features" className="transition-colors hover:text-stone-900">
              Features
            </a>
            <a href="#palette" className="transition-colors hover:text-stone-900">
              Colors
            </a>
            <Link to="/login" className="transition-colors hover:text-stone-900">
              Log in
            </Link>
            <Link to="/register" className="transition-colors hover:text-stone-900">
              Register
            </Link>
          </div>

          <p className="text-xs text-stone-500">
            © {new Date().getFullYear()} Notes Keeper
          </p>
        </div>
      </footer>
    </div>
  )
}

export default Landing
