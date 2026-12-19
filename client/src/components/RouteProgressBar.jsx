import { useEffect, useState } from "react"
import { useLocation } from "react-router-dom"

const RouteProgressBar = () => {
  const { pathname } = useLocation()
  const [visible, setVisible] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const startTimer = setTimeout(() => {
      setVisible(true)
      setProgress(28)
    }, 0)

    const midTimer = setTimeout(() => {
      setProgress(78)
    }, 110)

    const doneTimer = setTimeout(() => {
      setProgress(100)
    }, 260)

    const hideTimer = setTimeout(() => {
      setVisible(false)
      setProgress(0)
    }, 480)

    return () => {
      clearTimeout(startTimer)
      clearTimeout(midTimer)
      clearTimeout(doneTimer)
      clearTimeout(hideTimer)
    }
  }, [pathname])

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 right-0 top-0 z-[110] h-[3px] transition-opacity duration-200 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        className="h-full bg-gradient-to-r from-amber-400 via-amber-300 to-stone-900 transition-[width] duration-200 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}

export default RouteProgressBar
