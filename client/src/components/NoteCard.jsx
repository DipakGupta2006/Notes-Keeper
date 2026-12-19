import { Link } from "react-router-dom"
import {
  Archive,
  ArchiveRestore,
  Eye,
  Pencil,
  Pin,
  Trash2,
} from "lucide-react"

const NoteCard = ({
  note,
  isArchivedView = false,
  isUpdating = false,
  onTogglePin,
  onToggleArchive,
  onDelete,
}) => {
  const formattedDate = note.updatedAt
    ? new Date(note.updatedAt).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : ""

  return (
    <article
      style={{ backgroundColor: note.color || "#FFFFFF" }}
      className={`group flex flex-col justify-between rounded-2xl border border-stone-900/10 p-5 text-stone-900 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
        isUpdating ? "opacity-65" : ""
      }`}
    >
      {/* Content */}
      <div>
        <div className="flex items-start justify-between gap-2">
          <Link
            to={`/detail/${note._id}`}
            className="min-w-0 flex-1 focus:outline-none"
          >
            <h2 className="line-clamp-2 text-base font-bold leading-snug text-stone-900 transition-opacity group-hover:opacity-80">
              {note.title}
            </h2>
          </Link>

          <button
            type="button"
            onClick={() => onTogglePin(note)}
            disabled={isUpdating}
            aria-label={note.isPinned ? `Unpin ${note.title}` : `Pin ${note.title}`}
            title={note.isPinned ? "Unpin note" : "Pin note"}
            className={`inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors disabled:cursor-not-allowed ${
              note.isPinned
                ? "bg-stone-900/15 text-stone-900"
                : "text-stone-700/60 hover:bg-stone-900/10 hover:text-stone-900"
            }`}
          >
            <Pin
              className="h-4 w-4"
              fill={note.isPinned ? "currentColor" : "none"}
            />
          </button>
        </div>

        <Link to={`/detail/${note._id}`} className="mt-2.5 block focus:outline-none">
          <p className="line-clamp-4 whitespace-pre-wrap break-words text-sm leading-relaxed text-stone-800/85">
            {note.content}
          </p>
        </Link>

        {note.tags?.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {note.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-stone-900/10 px-2 py-0.5 text-[11px] font-semibold capitalize text-stone-800"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Footer & Actions */}
      <div className="mt-5 flex items-center justify-between gap-2 border-t border-stone-900/10 pt-3">
        <div className="flex min-w-0 items-center gap-1.5 text-[11px] font-medium text-stone-800/75">
          {note.isPinned && (
            <span className="inline-flex shrink-0 items-center gap-1 rounded bg-stone-900/10 px-1.5 py-0.5 font-semibold text-stone-900">
              Pinned
            </span>
          )}
          <span className="truncate">{formattedDate}</span>
        </div>

        <div className="flex shrink-0 items-center gap-0.5">
          <Link
            to={`/detail/${note._id}`}
            title="View details"
            aria-label={`View details for ${note.title}`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-stone-700/80 transition-colors hover:bg-stone-900/10 hover:text-stone-900"
          >
            <Eye className="h-4 w-4" />
          </Link>

          <Link
            to={`/edit/${note._id}`}
            title="Edit note"
            aria-label={`Edit ${note.title}`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-stone-700/80 transition-colors hover:bg-stone-900/10 hover:text-stone-900"
          >
            <Pencil className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => onToggleArchive(note)}
            disabled={isUpdating}
            title={isArchivedView ? "Unarchive note" : "Archive note"}
            aria-label={
              isArchivedView
                ? `Unarchive ${note.title}`
                : `Archive ${note.title}`
            }
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-stone-700/80 transition-colors hover:bg-stone-900/10 hover:text-stone-900 disabled:cursor-not-allowed"
          >
            {isArchivedView ? (
              <ArchiveRestore className="h-4 w-4" />
            ) : (
              <Archive className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onDelete(note)}
            disabled={isUpdating}
            title="Delete note"
            aria-label={`Delete ${note.title}`}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-stone-700/80 transition-colors hover:bg-rose-600/15 hover:text-rose-700 disabled:cursor-not-allowed"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  )
}

export default NoteCard
