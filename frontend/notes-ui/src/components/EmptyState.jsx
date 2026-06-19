export default function EmptyState({ isSearch, onNewNote }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="text-6xl mb-4">{isSearch ? '🔍' : '📝'}</div>
      <h3 className="text-lg font-semibold text-gray-700 mb-2">
        {isSearch ? 'No notes found' : 'No notes yet'}
      </h3>
      <p className="text-sm text-gray-400 mb-6">
        {isSearch
          ? 'Try a different search term.'
          : 'Create your first note to get started.'}
      </p>
      {!isSearch && (
        <button
          onClick={onNewNote}
          className="px-5 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
        >
          + Create Note
        </button>
      )}
    </div>
  );
}
