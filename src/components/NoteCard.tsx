import { Note } from "../interfaces/Note.Interface";

export default function NoteCard({
  note,
  pending,
  onEdit,
  onDelete,
}: {
  note: Note;
  pending?: "updating" | "deleting" | undefined;
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
}) {
  const status = pending == "deleting" || pending == "updating";

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow transition">
      <h3 className="text-lg font-light text-gray-900">{note.title}</h3>
      <p className="text-gray-600 text-sm mt-2 mb-4">{note.content}</p>

      {status && (
        <p className="text-sm text-blue-500 mb-3">
          {pending === "deleting" ? "Deleting..." : "Updating..."}
        </p>
      )}

      <div className="flex gap-3">
        <button
          onClick={() => onEdit(note)}
			 disabled={status}
          className={`px-3 py-1 rounded cursor-pointer text-white text-sm ${
            status
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-yellow-500 hover:bg-yellow-600"
          }`}
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(note.id)}
          disabled={status}
          className={`px-3 py-1 rounded cursor-pointer text-white text-sm ${
            status
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-red-500 hover:bg-red-600"
          }`}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
