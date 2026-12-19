import { StickyNote } from "lucide-react"

const LoadingScreen = ({ message = "Loading your workspace..." }) => {
  return (
    <div
      role="status"
      aria-live="polite"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#FAF9F6] bg-paper-dots px-4 text-stone-900"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-72 w-72 rounded-full bg-amber-200/35 blur-3xl"
      />

      <div className="relative flex flex-col items-center text-center">
        {/* Brand mark with subtle pulse ring */}
        <div className="relative flex h-16 w-16 items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute inset-0 animate-ping rounded-2xl bg-amber-300/35 [animation-duration:1.8s]"
          />
          <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-stone-900 text-amber-300 shadow-lg shadow-stone-900/15">
            <StickyNote className="h-8 w-8" strokeWidth={2.1} />
          </span>
        </div>

        <p className="mt-5 font-display text-lg font-extrabold tracking-tight text-stone-900">
          Notes Keeper
        </p>
        <p className="mt-1 text-sm font-medium text-stone-500">{message}</p>

        {/* Indeterminate sleek progress bar */}
        <div className="mt-5 h-1.5 w-44 overflow-hidden rounded-full bg-stone-200/90">
          <div className="loading-bar-slide h-full w-1/2 rounded-full bg-gradient-to-r from-amber-300 via-amber-400 to-stone-900" />
        </div>
      </div>
    </div>
  )
}

export default LoadingScreen
