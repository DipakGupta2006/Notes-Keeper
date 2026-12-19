import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react"
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react"

const ToastContext = createContext(null)

const TOAST_STYLES = {
  success: {
    container: "border-emerald-200 bg-white text-stone-900 shadow-lg shadow-emerald-900/10",
    badge: "bg-emerald-100 text-emerald-700",
    Icon: CheckCircle2,
  },
  error: {
    container: "border-rose-200 bg-white text-stone-900 shadow-lg shadow-rose-900/10",
    badge: "bg-rose-100 text-rose-700",
    Icon: AlertCircle,
  },
  info: {
    container: "border-stone-200 bg-white text-stone-900 shadow-lg shadow-stone-900/10",
    badge: "bg-amber-100 text-amber-800",
    Icon: Info,
  },
}

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([])
  const timersRef = useRef(new Map())
  const nextIdRef = useRef(1)

  const removeToast = useCallback((id) => {
    const existingTimer = timersRef.current.get(id)
    if (existingTimer) {
      clearTimeout(existingTimer)
      timersRef.current.delete(id)
    }
    setToasts((current) => current.filter((item) => item.id !== id))
  }, [])

  const showToast = useCallback(
    (message, type = "success", duration = 3500) => {
      const id = nextIdRef.current++
      setToasts((current) => [...current.slice(-3), { id, message, type }])

      const timer = setTimeout(() => {
        removeToast(id)
      }, duration)
      timersRef.current.set(id, timer)
    },
    [removeToast]
  )

  useEffect(() => {
    const timers = timersRef.current
    return () => {
      timers.forEach((timer) => clearTimeout(timer))
      timers.clear()
    }
  }, [])

  return (
    <ToastContext.Provider value={{ showToast, removeToast }}>
      {children}

      {/* Floating toast stack */}
      <div
        aria-live="polite"
        aria-atomic="false"
        className="pointer-events-none fixed bottom-4 right-4 z-[100] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2.5 sm:bottom-6 sm:right-6"
      >
        {toasts.map((toast) => {
          const style = TOAST_STYLES[toast.type] || TOAST_STYLES.info
          const Icon = style.Icon

          return (
            <div
              key={toast.id}
              role={toast.type === "error" ? "alert" : "status"}
              className={`toast-enter pointer-events-auto flex items-start gap-3 rounded-2xl border p-3.5 ${style.container}`}
            >
              <span
                className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${style.badge}`}
              >
                <Icon className="h-4 w-4" />
              </span>

              <p className="flex-1 pt-0.5 text-sm font-medium leading-snug text-stone-800">
                {toast.message}
              </p>

              <button
                type="button"
                onClick={() => removeToast(toast.id)}
                aria-label="Dismiss notification"
                className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useToast = () => {
  const ctx = useContext(ToastContext)
  if (!ctx) {
    throw new Error("useToast must be used within a ToastProvider")
  }
  return ctx
}
