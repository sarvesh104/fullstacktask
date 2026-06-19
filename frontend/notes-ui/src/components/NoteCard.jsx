function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function NoteCard({ note, onView, onEdit, onDelete }) {
  return (
    <div
      className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer flex flex-col"
      onClick={onView}
    >
      <div className="p-4 flex-1">
        <h3 className="font-semibold text-gray-900 text-sm truncate mb-1">{note.title}</h3>
        {note.content ? (
          <p className="text-gray-500 text-xs line-clamp-4 leading-relaxed">{note.content}</p>
        ) : (
          <p className="text-gray-300 text-xs italic">No content</p>
        )}
      </div>

      <div className="px-4 pb-3 pt-2 border-t border-gray-100 flex items-center justify-between">
        <div className="text-xs text-gray-400">
          <span title="Last updated">Updated {formatDate(note.updatedAt)}</span>
        </div>
        <div className="flex gap-1" onClick={e => e.stopPropagation()}>
          <button
            onClick={onEdit}
            title="Edit"
            className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors"
          >
            ✏️
          </button>
          <button
            onClick={onDelete}
            title="Delete"
            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
}
