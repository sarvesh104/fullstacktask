function formatDateTime(iso) {
  return new Date(iso).toLocaleString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
}

export default function NoteDetail({ note, onEdit, onDelete, onClose }) {
  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4"
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[80vh] flex flex-col">
        <div className="flex items-start justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-base font-semibold text-gray-800 pr-4 leading-snug">{note.title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl leading-none flex-shrink-0">
            ×
          </button>
        </div>

        <div className="px-6 py-4 flex-1 overflow-y-auto">
          {note.content ? (
            <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">{note.content}</p>
          ) : (
            <p className="text-sm text-gray-400 italic">No content</p>
          )}
        </div>

        <div className="px-6 py-3 border-t border-gray-100 bg-gray-50 rounded-b-2xl">
          <div className="flex items-center justify-between">
            <div className="text-xs text-gray-400 space-y-0.5">
              <p>Created: {formatDateTime(note.createdAt)}</p>
              <p>Updated: {formatDateTime(note.updatedAt)}</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={onEdit}
                className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-indigo-600 border border-indigo-200 rounded-lg hover:bg-indigo-50 transition-colors"
              >
                ✏️ Edit
              </button>
              <button
                onClick={onDelete}
                className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
              >
                🗑️ Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
