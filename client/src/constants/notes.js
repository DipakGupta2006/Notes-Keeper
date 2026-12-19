export const NOTE_TAGS = [
  { value: "work", label: "Work" },
  { value: "personal", label: "Personal" },
  { value: "study", label: "Study" },
  { value: "ideas", label: "Ideas" },
  { value: "todo", label: "Todo" },
  { value: "important", label: "Important" },
  { value: "urgent", label: "Urgent" },
  { value: "finance", label: "Finance" },
  { value: "health", label: "Health" },
  { value: "fitness", label: "Fitness" },
  { value: "shopping", label: "Shopping" },
  { value: "travel", label: "Travel" },
  { value: "projects", label: "Projects" },
  { value: "meetings", label: "Meetings" },
  { value: "general", label: "General" },
]

export const NOTE_COLORS = [
  { value: "#FFFFFF", label: "White" },
  { value: "#F28B82", label: "Coral Red" },
  { value: "#FBBC04", label: "Warm Yellow" },
  { value: "#FFF475", label: "Soft Lemon" },
  { value: "#CCFF90", label: "Mint Green" },
  { value: "#A7FFEB", label: "Teal" },
  { value: "#CBF0F8", label: "Sky Blue" },
  { value: "#AECBFA", label: "Periwinkle Blue" },
  { value: "#D7AEFB", label: "Lavender" },
  { value: "#FDCFE8", label: "Soft Pink" },
  { value: "#E6C9A8", label: "Warm Sand" },
  { value: "#E8EAED", label: "Light Gray" },
  { value: "#FFD180", label: "Peach" },
  { value: "#B9F6CA", label: "Pastel Green" },
  { value: "#FF8A80", label: "Salmon" },
]

export const SORT_OPTIONS = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "recentlyUpdated", label: "Recently updated" },
  { value: "titleAZ", label: "Title A–Z" },
  { value: "pinnedFirst", label: "Pinned first" },
]

export const getColorLabel = (hex) => {
  const match = NOTE_COLORS.find(
    (c) => c.value.toUpperCase() === (hex || "#FFFFFF").toUpperCase()
  )
  return match ? match.label : "White"
}
