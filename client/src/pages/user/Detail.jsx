import { useEffect, useState } from "react"
import { Link, Navigate, useNavigate, useParams } from "react-router-dom"
import {
  AlertCircle,
  Archive,
  ArchiveRestore,
  ArrowLeft,
  Calendar,
  Check,
  Clock,
  Copy,
  Pencil,
  Pin,
  Trash2,
} from "lucide-react"
import AppNavbar from "../../components/AppNavbar"
import ConfirmModal from "../../components/ConfirmModal"
import api from "../../api/axiosInstance"
import { useAuth } from "../../context/AuthContext"
import { useToast } from "../../context/ToastContext"
import { getColorLabel } from "../../constants/notes"

const Detail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user, accessToken, loading: authLoading } = useAuth()
  const { showToast } = useToast()

  const [note, setNote] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState("")
  const [isUpdating, setIsUpdating] = useState(false)
  const [copied, setCopied] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (authLoading || !accessToken) return

    const fetchNote = async () => {
      setIsLoading(true)
      setErrorMessage("")

      try {
        const response = await api.get(`/note/list/${id}`, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        })

        setNote(response.data.note)
      } catch (error) {
        setErrorMessage(
          error.response?.data?.message ||
            "Could not load this note. It may have been deleted."
        )
      } finally {
        setIsLoading(false)
      }
    }

    fetchNote()
  }, [id, accessToken, authLoading])

  const handleTogglePin = async () => {
    if (!note) return
    setIsUpdating(true)

    try {
      const response = await api.patch(
        `/note/pin/${note._id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      )

      setNote(response.data.note)
      showToast(
        response.data.note.isPinned ? "Note pinned." : "Note unpinned.",
        "success"
      )
    } catch (error) {
      showToast(
        error.response?.data?.message || "Could not update pin status.",
        "error"
      )
    } finally {
      setIsUpdating(false)
    }
  }

  const handleToggleArchive = async () => {
    if (!note) return
    setIsUpdating(true)

    try {
      const response = await api.patch(
        `/note/archive/${note._id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      )

      setNote(response.data.note)
      showToast(
        response.data.note.isArchived
          ? "Note moved to archive."
          : "Note restored from archive.",
        "success"
      )
    } catch (error) {
      showToast(
        error.response?.data?.message || "Could not update archive status.",
        "error"
      )
    } finally {
      setIsUpdating(false)
    }
  }

  const handleCopy = async () => {
    if (!note) return
    try {
      await navigator.clipboard.writeText(`${note.title}\n\n${note.content}`)
      setCopied(true)
      showToast("Note copied to clipboard.", "success")
      setTimeout(() => setCopied(false), 2000)
    } catch {
      showToast("Could not copy note content.", "error")
    }
  }

  const handleConfirmDelete = async () => {
    if (!note) return
    setIsDeleting(true)

    try {
      await api.delete(`/note/delete/${note._id}`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })

      showToast("Note deleted permanently.", "success")
      navigate(note.isArchived ? "/archive" : "/list", { replace: true })
    } catch (error) {
      showToast(
        error.response?.data?.message || "Could not delete note.",
        "error"
      )
      setIsDeleting(false)
    }
  }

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

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-900">
      <AppNavbar />

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to={note?.isArchived ? "/archive" : "/list"}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-600 transition-colors hover:text-stone-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to {note?.isArchived ? "archive" : "notes"}
          </Link>

          {note && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 text-xs font-semibold text-stone-700 transition-colors hover:bg-stone-100"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleTogglePin}
                disabled={isUpdating}
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 text-xs font-semibold text-stone-700 transition-colors hover:bg-stone-100 disabled:opacity-60"
              >
                <Pin
                  className="h-3.5 w-3.5"
                  fill={note.isPinned ? "currentColor" : "none"}
                />
                {note.isPinned ? "Unpin" : "Pin"}
              </button>

              <button
                type="button"
                onClick={handleToggleArchive}
                disabled={isUpdating}
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 text-xs font-semibold text-stone-700 transition-colors hover:bg-stone-100 disabled:opacity-60"
              >
                {note.isArchived ? (
                  <>
                    <ArchiveRestore className="h-3.5 w-3.5" />
                    Unarchive
                  </>
                ) : (
                  <>
                    <Archive className="h-3.5 w-3.5" />
                    Archive
                  </>
                )}
              </button>

              <Link
                to={`/edit/${note._id}`}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-stone-900 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-stone-800"
              >
                <Pencil className="h-3.5 w-3.5" />
                Edit note
              </Link>

              <button
                type="button"
                onClick={() => setShowDeleteModal(true)}
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-100"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </button>
            </div>
          )}
        </header>

        {isLoading && (
          <div className="mt-7 h-80 animate-pulse rounded-3xl border border-stone-200 bg-white p-8" />
        )}

        {errorMessage && (
          <div
            role="alert"
            className="mt-7 flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3.5 text-sm text-rose-800"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
            <span>{errorMessage}</span>
          </div>
        )}

        {!isLoading && note && (
          <article
            style={{ backgroundColor: note.color || "#FFFFFF" }}
            className="mt-7 rounded-3xl border border-stone-900/10 p-6 text-stone-900 shadow-lg shadow-stone-900/5 sm:p-10"
          >
            {/* Status badges */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-900/10 px-3 py-1 text-xs font-semibold text-stone-900">
                <Pin
                  className="h-3.5 w-3.5"
                  fill={note.isPinned ? "currentColor" : "none"}
                />
                {note.isPinned ? "Pinned" : "Not pinned"}
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-900/10 px-3 py-1 text-xs font-semibold text-stone-900">
                {note.isArchived ? (
                  <Archive className="h-3.5 w-3.5" />
                ) : (
                  <Check className="h-3.5 w-3.5" />
                )}
                {note.isArchived ? "Archived" : "Active"}
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-900/10 px-3 py-1 text-xs font-medium text-stone-800">
                Color: {getColorLabel(note.color)}
              </span>
            </div>

            <h1 className="mt-6 break-words text-3xl font-extrabold leading-tight tracking-tight text-stone-900 sm:text-4xl">
              {note.title}
            </h1>

            <div className="mt-5 whitespace-pre-wrap break-words text-base leading-relaxed text-stone-800/90 sm:text-[17px]">
              {note.content}
            </div>

            {note.tags?.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-2">
                {note.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg bg-stone-900/10 px-3 py-1 text-xs font-semibold capitalize text-stone-900"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            <footer className="mt-8 flex flex-col gap-3 border-t border-stone-900/10 pt-5 text-xs font-medium text-stone-800/75 sm:flex-row sm:items-center sm:justify-between">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                Created: {new Date(note.createdAt).toLocaleString()}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                Updated: {new Date(note.updatedAt).toLocaleString()}
              </span>
            </footer>
          </article>
        )}
      </main>

      <ConfirmModal
        open={showDeleteModal}
        title="Delete note permanently?"
        message={
          note
            ? `Are you sure you want to delete "${note.title}"? This action cannot be undone.`
            : ""
        }
        confirmLabel="Delete permanently"
        isProcessing={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setShowDeleteModal(false)}
      />
    </div>
  )
}

export default Detail
