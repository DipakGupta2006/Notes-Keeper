import { useEffect, useState } from "react"
import { Link, Navigate, useNavigate, useParams } from "react-router-dom"
import {
  AlertCircle,
  Archive,
  ArrowLeft,
  Check,
  Loader2,
  Palette,
  Pin,
  Save,
  Tag,
} from "lucide-react"
import AppNavbar from "../../components/AppNavbar"
import { useAuth } from "../../context/AuthContext"
import { useToast } from "../../context/ToastContext"
import api from "../../api/axiosInstance"
import { getColorLabel, NOTE_COLORS, NOTE_TAGS } from "../../constants/notes"

const Edit = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const { user, accessToken, loading: authLoading } = useAuth()
  const { showToast } = useToast()

  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [tags, setTags] = useState([])
  const [color, setColor] = useState("#FFFFFF")
  const [isPinned, setIsPinned] = useState(false)
  const [isArchived, setIsArchived] = useState(false)

  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")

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

        const note = response.data.note
        setTitle(note.title)
        setContent(note.content)
        setTags(note.tags || [])
        setColor(note.color || "#FFFFFF")
        setIsPinned(Boolean(note.isPinned))
        setIsArchived(Boolean(note.isArchived))
      } catch (error) {
        setErrorMessage(
          error.response?.data?.message ||
            "Could not load this note. Please try again."
        )
      } finally {
        setIsLoading(false)
      }
    }

    fetchNote()
  }, [id, accessToken, authLoading])

  const toggleTag = (tagValue) => {
    setTags((current) =>
      current.includes(tagValue)
        ? current.filter((item) => item !== tagValue)
        : [...current, tagValue]
    )
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setErrorMessage("")
    setIsSaving(true)

    try {
      await api.put(
        `/note/update/${id}`,
        {
          title,
          content,
          tags: tags.length > 0 ? tags : ["general"],
          color,
          isPinned,
          isArchived,
        },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      )

      showToast("Note updated successfully!", "success")
      navigate(isArchived ? "/archive" : "/list")
    } catch (error) {
      const msg =
        error.response?.data?.message ||
        "Could not update note. Please try again."
      setErrorMessage(msg)
      showToast(msg, "error")
    } finally {
      setIsSaving(false)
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

  const backPath = isArchived ? "/archive" : "/list"
  const previewTags = tags.length > 0 ? tags : ["general"]

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-900">
      <AppNavbar />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div>
          <Link
            to={backPath}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-600 transition-colors hover:text-stone-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to {isArchived ? "archive" : "notes"}
          </Link>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-stone-900">
            Edit note
          </h1>
          <p className="mt-1 text-sm text-stone-500">
            Update content, tags, color, or note status.
          </p>
        </div>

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
          <div className="mt-7 grid gap-6 lg:grid-cols-12">
            <div className="h-[460px] animate-pulse rounded-3xl border border-stone-200 bg-white lg:col-span-7" />
            <div className="h-72 animate-pulse rounded-3xl border border-stone-200 bg-white lg:col-span-5" />
          </div>
        ) : (
          <div className="mt-7 grid items-start gap-6 lg:grid-cols-12">
            {/* Edit Form */}
            <form
              onSubmit={handleSubmit}
              className="space-y-6 rounded-3xl border border-stone-200/80 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7"
            >
              <div>
                <label
                  htmlFor="title"
                  className="mb-1.5 block text-sm font-semibold text-stone-800"
                >
                  Title
                </label>
                <input
                  id="title"
                  type="text"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  required
                  className="block h-12 w-full rounded-xl border border-stone-300 bg-stone-50/60 px-4 text-sm font-medium text-stone-900 placeholder:text-stone-400 transition-colors focus:border-stone-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-stone-900/10"
                />
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="content"
                    className="text-sm font-semibold text-stone-800"
                  >
                    Content
                  </label>
                  <span className="text-xs text-stone-400">
                    {content.length} chars
                  </span>
                </div>
                <textarea
                  id="content"
                  rows={6}
                  value={content}
                  onChange={(event) => setContent(event.target.value)}
                  required
                  className="block w-full resize-y rounded-xl border border-stone-300 bg-stone-50/60 p-4 text-sm leading-relaxed text-stone-900 placeholder:text-stone-400 transition-colors focus:border-stone-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-stone-900/10"
                />
              </div>

              {/* Pin / Archive Toggles */}
              <div>
                <span className="mb-2 block text-sm font-semibold text-stone-800">
                  Status
                </span>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => setIsPinned((prev) => !prev)}
                    aria-pressed={isPinned}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-all ${
                      isPinned
                        ? "border-amber-400 bg-amber-100 text-amber-900"
                        : "border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100"
                    }`}
                  >
                    <Pin
                      className="h-4 w-4"
                      fill={isPinned ? "currentColor" : "none"}
                    />
                    {isPinned ? "Pinned" : "Pin note"}
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsArchived((prev) => !prev)}
                    aria-pressed={isArchived}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-all ${
                      isArchived
                        ? "border-stone-900 bg-stone-900 text-white"
                        : "border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100"
                    }`}
                  >
                    <Archive className="h-4 w-4" />
                    {isArchived ? "Archived" : "Archive note"}
                  </button>
                </div>
              </div>

              {/* Tag Chips */}
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-800">
                    <Tag className="h-4 w-4 text-stone-500" />
                    Tags
                  </span>
                  <span className="text-xs text-stone-500">
                    {tags.length > 0
                      ? `${tags.length} selected`
                      : "Defaults to General"}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {NOTE_TAGS.map((tag) => {
                    const selected = tags.includes(tag.value)
                    return (
                      <button
                        key={tag.value}
                        type="button"
                        onClick={() => toggleTag(tag.value)}
                        aria-pressed={selected}
                        className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
                          selected
                            ? "border-stone-900 bg-stone-900 text-white shadow-xs"
                            : "border-stone-200 bg-stone-50 text-stone-700 hover:border-stone-300 hover:bg-stone-100"
                        }`}
                      >
                        {selected && (
                          <Check className="h-3 w-3" strokeWidth={2.5} />
                        )}
                        {tag.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Color Picker */}
              <div>
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-800">
                    <Palette className="h-4 w-4 text-stone-500" />
                    Note color
                  </span>
                  <span className="text-xs font-medium text-stone-500">
                    {getColorLabel(color)}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {NOTE_COLORS.map((swatch) => {
                    const isSelected =
                      color.toUpperCase() === swatch.value.toUpperCase()
                    return (
                      <button
                        key={swatch.value}
                        type="button"
                        onClick={() => setColor(swatch.value)}
                        title={swatch.label}
                        aria-label={`Select ${swatch.label} color`}
                        aria-pressed={isSelected}
                        style={{ backgroundColor: swatch.value }}
                        className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-all ${
                          isSelected
                            ? "scale-110 border-stone-900 ring-2 ring-stone-900/20"
                            : "border-stone-300 hover:scale-105 hover:border-stone-500"
                        }`}
                      >
                        {isSelected && (
                          <Check
                            className="h-4 w-4 text-stone-900"
                            strokeWidth={2.5}
                          />
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col-reverse gap-3 border-t border-stone-100 pt-5 sm:flex-row sm:justify-end">
                <Link
                  to={`/detail/${id}`}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-stone-300 bg-white px-5 text-sm font-semibold text-stone-700 transition-colors hover:bg-stone-100"
                >
                  Cancel
                </Link>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-stone-900 px-6 text-sm font-semibold text-white shadow-sm transition-all hover:bg-stone-800 disabled:cursor-not-allowed disabled:opacity-65"
                >
                  {isSaving ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Saving changes...
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4" />
                      Save changes
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Live Preview */}
            <aside className="lg:sticky lg:top-24 lg:col-span-5">
              <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-stone-500">
                Live preview
              </p>
              <div
                style={{ backgroundColor: color || "#FFFFFF" }}
                className="rounded-3xl border border-stone-900/10 p-6 text-stone-900 shadow-lg shadow-stone-900/5 transition-colors duration-200"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    {isPinned && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-stone-900/15 px-2.5 py-0.5 text-[11px] font-semibold text-stone-900">
                        <Pin className="h-3 w-3" fill="currentColor" />
                        Pinned
                      </span>
                    )}
                    {isArchived && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-stone-900/15 px-2.5 py-0.5 text-[11px] font-semibold text-stone-900">
                        <Archive className="h-3 w-3" />
                        Archived
                      </span>
                    )}
                    {!isPinned && !isArchived && (
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-stone-800/60">
                        Active
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] font-medium text-stone-800/60">
                    {getColorLabel(color)}
                  </span>
                </div>

                <h2 className="mt-3 break-words text-xl font-bold leading-snug text-stone-900">
                  {title.trim() || "Untitled note"}
                </h2>

                <p className="mt-3 min-h-[120px] whitespace-pre-wrap break-words text-sm leading-relaxed text-stone-800/85">
                  {content.trim() || "Note content preview."}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-stone-900/10 pt-4">
                  {previewTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-stone-900/10 px-2.5 py-0.5 text-xs font-semibold capitalize text-stone-800"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        )}
      </main>
    </div>
  )
}

export default Edit
