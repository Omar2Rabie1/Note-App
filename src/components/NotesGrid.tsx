import { Note } from '../interfaces/Note.Interface';
import NoteCard from './NoteCard';

export default function NotesGrid({
  notes,
  perItemPending,
  onEdit,
  onDelete,
}: {
  notes: Note[];
  perItemPending: Record<string, 'updating' | 'deleting' | undefined>;
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
}) {
  if (notes.length === 0) {
    return (
      <div className="w-full flex items-center justify-center py-12">
        <div className="max-w-md w-full bg-white/70 backdrop-blur-sm border border-dashed border-gray-200 rounded-2xl p-8 text-center shadow-sm">
          <p className="text-gray-600 mb-4">No notes yet</p>
          <p className="text-sm text-gray-500">Click <span className="font-medium text-gray-800">Add Note</span> to create your Note </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {notes.map((current) => (
        <NoteCard
          key={current.id}
          note={current}
          pending={perItemPending[current.id]}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
