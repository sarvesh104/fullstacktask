export default function Spinner() {
  return (
    <div className="flex flex-col items-center gap-3 text-gray-400">
      <div className="w-8 h-8 border-4 border-gray-200 border-t-indigo-500 rounded-full animate-spin" />
      <p className="text-sm">Loading notes...</p>
    </div>
  );
}
