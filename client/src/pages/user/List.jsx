import { useEffect, useState } from "react"
import { Link, Navigate } from "react-router-dom"
import {
  AlertCircle,
  ArrowUpDown,
  ChevronDown,
  Pin,
  Plus,
  RotateCcw,
  Search,
  StickyNote,
  Tag,
} from "lucide-react"
import AppNavbar from "../../components/AppNavbar"
import ConfirmModal from "../../components/ConfirmModal"
import NoteCard from "../../components/NoteCard"
import api from "../../api/axiosInstance"
import { useAuth } from "../../context/AuthContext"
import { useToast } from "../../context/ToastContext"
import { NOTE_TAGS, SORT_OPTIONS } from "../../constants/notes"

const List = () => {
  const { user, accessToken, loading: authLoading } = useAuth()
  const { showToast } = useToast()

  const [notes, setNotes] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState("")
  const [updatingNoteIds, setUpdatingNoteIds] = useState(() => new Set())
  const [searchTitle, setSearchTitle] = useState("")
  const [selectedTag, setSelectedTag] = useState("")
  const [sortBy, setSortBy] = useState("newest")
  const [hasActiveFilter, setHasActiveFilter] = useState(false)

  const [noteToDelete, setNoteToDelete] = useState(null)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (authLoading || !accessToken) return

    const fetchNotes = async () => {
      setIsLoading(true)
      setErrorMessage("")

      try {
        const response = await api.get("/note/list", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        })

        setNotes(response.data.notes)
      } catch (error) {
        setErrorMessage(
          error.response?.data?.message ||
            "Could not load notes. Please try again."
        )
      } finally {
        setIsLoading(false)
      }
    }

    fetchNotes()
  }, [accessToken, authLoading])

  const fetchNotesByQuery = async (path, params, filterFlag = true) => {
    setIsLoading(true)
    setErrorMessage("")
    setHasActiveFilter(filterFlag)

    try {
      const response = await api.get(path, {
        params,
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })

      setNotes(response.data.notes)
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
          "Could not load notes. Please try again."
      )
    } finally {
      setIsLoading(false)
    }
  }

  const handleSearch = (event) => {
    event.preventDefault()
    const trimmed = searchTitle.trim()
    if (!trimmed) {
      fetchNotesByQuery("/note/list", undefined, false)
      return
    }
    fetchNotesByQuery("/note/search", { searchTitle: trimmed }, true)
  }

  const handleTagChange = (event) => {
    const tag = event.target.value
    setSelectedTag(tag)
    if (!tag) {
      fetchNotesByQuery("/note/list", undefined, false)
      return
    }
    fetchNotesByQuery("/note/tag", { tag }, true)
  }

  const handleSortChange = (event) => {
    const nextSort = event.target.value
    setSortBy(nextSort)
    fetchNotesByQuery("/note/sort", { sortBy: nextSort }, nextSort !== "newest")
  }

  const resetFilters = () => {
    setSearchTitle("")
    setSelectedTag("")
    setSortBy("newest")
    fetchNotesByQuery("/note/list", undefined, false)
  }

  const markNoteUpdating = (noteId, isUpdating) => {
    setUpdatingNoteIds((currentIds) => {
      const nextIds = new Set(currentIds)
      if (isUpdating) {
        nextIds.add(noteId)
      } else {
        nextIds.delete(noteId)
      }
      return nextIds
    })
  }

  const togglePin = async (note) => {
    markNoteUpdating(note._id, true)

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

      setNotes((currentNotes) =>
        currentNotes.map((currentNote) =>
          currentNote._id === note._id ? response.data.note : currentNote
        )
      )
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
      markNoteUpdating(note._id, false)
    }
  }

  const archiveNote = async (note) => {
    markNoteUpdating(note._id, true)

    try {
      await api.patch(
        `/note/archive/${note._id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      )

      setNotes((currentNotes) =>
        currentNotes.filter((item) => item._id !== note._id)
      )
      showToast("Note moved to archive.", "success")
    } catch (error) {
      showToast(
        error.response?.data?.message || "Could not archive note.",
        "error"
      )
    } finally {
      markNoteUpdating(note._id, false)
    }
  }

  const handleConfirmDelete = async () => {
    if (!noteToDelete) return
    setIsDeleting(true)
    markNoteUpdating(noteToDelete._id, true)

    try {
      await api.delete(`/note/delete/${noteToDelete._id}`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })

      setNotes((currentNotes) =>
        currentNotes.filter((item) => item._id !== noteToDelete._id)
      )
      showToast("Note deleted permanently.", "success")
      setNoteToDelete(null)
    } catch (error) {
      showToast(
        error.response?.data?.message || "Could not delete note.",
        "error"
      )
    } finally {
      markNoteUpdating(noteToDelete._id, false)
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

  const showPinnedSections =
    !hasActiveFilter &&
    notes.some((n) => n.isPinned) &&
    notes.some((n) => !n.isPinned)
  const pinnedNotes = notes.filter((n) => n.isPinned)
  const otherNotes = notes.filter((n) => !n.isPinned)

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-900">
      <AppNavbar />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {/* Header */}
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
              Active board
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-extrabold tracking-tight text-stone-900">
                Your notes
              </h1>
              {!isLoading && (
                <span className="rounded-full bg-stone-200/80 px-2.5 py-0.5 text-xs font-semibold text-stone-700">
                  {notes.length} {notes.length === 1 ? "note" : "notes"}
                </span>
              )}
            </div>
            <p className="mt-1 text-sm text-stone-500">
              Search, filter, pin, or organize your active notes.
            </p>
          </div>

          <Link
            to="/create"
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 self-start rounded-xl bg-stone-900 px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-stone-800 sm:self-auto"
          >
            <Plus className="h-4 w-4" strokeWidth={2.5} />
            Create note
          </Link>
        </header>

        {/* Search & Filter Toolbar */}
        <section
          aria-label="Search and filter notes"
          className="mt-6 rounded-2xl border border-stone-200/80 bg-white p-4 shadow-xs"
        >
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
            {/* Search form */}
            <form
              onSubmit={handleSearch}
              className="flex gap-2 lg:col-span-5"
            >
              <div className="relative flex-1">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
                />
                <input
                  id="note-search"
                  type="search"
                  aria-label="Search by title"
                  placeholder="Search notes by title..."
                  value={searchTitle}
                  onChange={(event) => setSearchTitle(event.target.value)}
                  maxLength={100}
                  className="block h-11 w-full rounded-xl border border-stone-300 bg-stone-50/60 pl-10 pr-3 text-sm text-stone-900 placeholder:text-stone-400 transition-colors focus:border-stone-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-stone-900/10"
                />
              </div>
              <button
                type="submit"
                className="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-stone-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-stone-800"
              >
                Search
              </button>
            </form>

            {/* Tag Filter */}
            <div className="relative lg:col-span-3">
              <Tag
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
              />
              <select
                id="note-tag-filter"
                aria-label="Filter by tag"
                value={selectedTag}
                onChange={handleTagChange}
                className="block h-11 w-full cursor-pointer appearance-none rounded-xl border border-stone-300 bg-stone-50/60 pl-10 pr-9 text-sm font-medium text-stone-800 transition-colors focus:border-stone-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-stone-900/10"
              >
                <option value="">All tags</option>
                {NOTE_TAGS.map((tag) => (
                  <option key={tag.value} value={tag.value}>
                    {tag.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
              />
            </div>

            {/* Sort */}
            <div className="relative lg:col-span-2">
              <ArrowUpDown
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
              />
              <select
                id="note-sort"
                aria-label="Sort notes"
                value={sortBy}
                onChange={handleSortChange}
                className="block h-11 w-full cursor-pointer appearance-none rounded-xl border border-stone-300 bg-stone-50/60 pl-10 pr-9 text-sm font-medium text-stone-800 transition-colors focus:border-stone-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-stone-900/10"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
              />
            </div>

            {/* Reset */}
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex h-11 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 text-sm font-semibold text-stone-700 transition-colors hover:bg-stone-100 lg:col-span-2"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>
          </div>
        </section>

        {/* Loading State */}
        {isLoading && (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="h-48 animate-pulse rounded-2xl border border-stone-200 bg-white"
              />
            ))}
          </div>
        )}

        {/* Error Alert */}
        {errorMessage && (
          <div
            role="alert"
            className="mt-6 flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3.5 text-sm text-rose-800"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !errorMessage && notes.length === 0 && (
          <div className="mt-8 flex flex-col items-center justify-center rounded-3xl border border-dashed border-stone-300 bg-white px-6 py-16 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-800">
              <StickyNote className="h-7 w-7" />
            </span>
            <h2 className="mt-4 text-xl font-bold text-stone-900">
              {hasActiveFilter ? "No matching notes" : "No notes yet"}
            </h2>
            <p className="mt-1.5 max-w-sm text-sm text-stone-500">
              {hasActiveFilter
                ? "Try a different search term or clear your active filters."
                : "Create your first note to start organizing your thoughts."}
            </p>
            {hasActiveFilter ? (
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-5 text-sm font-semibold text-stone-800 transition-colors hover:bg-stone-100"
              >
                <RotateCcw className="h-4 w-4" />
                Reset filters
              </button>
            ) : (
              <Link
                to="/create"
                className="mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-stone-900 px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-stone-800"
              >
                <Plus className="h-4 w-4" />
                Create your first note
              </Link>
            )}
          </div>
        )}

        {/* Notes Grid */}
        {!isLoading && notes.length > 0 && (
          <div className="mt-8 space-y-10">
            {showPinnedSections ? (
              <>
                <section aria-label="Pinned notes">
                  <h2 className="mb-3.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-500">
                    <Pin className="h-3.5 w-3.5" fill="currentColor" />
                    Pinned ({pinnedNotes.length})
                  </h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {pinnedNotes.map((note) => (
                      <NoteCard
                        key={note._id}
                        note={note}
                        isUpdating={updatingNoteIds.has(note._id)}
                        onTogglePin={togglePin}
                        onToggleArchive={archiveNote}
                        onDelete={setNoteToDelete}
                      />
                    ))}
                  </div>
                </section>

                <section aria-label="Other notes">
                  <h2 className="mb-3.5 text-xs font-bold uppercase tracking-wider text-stone-500">
                    Others ({otherNotes.length})
                  </h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {otherNotes.map((note) => (
                      <NoteCard
                        key={note._id}
                        note={note}
                        isUpdating={updatingNoteIds.has(note._id)}
                        onTogglePin={togglePin}
                        onToggleArchive={archiveNote}
                        onDelete={setNoteToDelete}
                      />
                    ))}
                  </div>
                </section>
              </>
            ) : (
              <section aria-label="Notes list">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {notes.map((note) => (
                    <NoteCard
                      key={note._id}
                      note={note}
                      isUpdating={updatingNoteIds.has(note._id)}
                      onTogglePin={togglePin}
                      onToggleArchive={archiveNote}
                      onDelete={setNoteToDelete}
                    />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </main>

      <ConfirmModal
        open={Boolean(noteToDelete)}
        title="Delete note permanently?"
        message={
          noteToDelete
            ? `Are you sure you want to delete "${noteToDelete.title}"? This action cannot be undone.`
            : ""
        }
        confirmLabel="Delete permanently"
        isProcessing={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setNoteToDelete(null)}
      />
    </div>
  )
}

export default List
