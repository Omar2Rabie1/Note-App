import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import NoteForm from "./components/NoteForm";
import NotesGrid from "./components/NotesGrid";
import {
  addNoteAsync,
  deleteNoteAsync,
  updateNoteAsync,
} from "./features/notesSlice";
import { Note } from "./interfaces/Note.Interface";
import type { AppDispatch, RootState } from "./store";

export default function App() {
  const dispatch = useDispatch<AppDispatch>();
  const creating = useSelector((s: RootState) => s.notes.creating);
  const perItemPending = useSelector((s: RootState) => s.notes.perItemPending);
  const notes = useSelector((s: RootState) => s.notes.items);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [savedNotes, setSavedNotes] = useState<Note[]>([]);
  // get data from local storage
  useEffect(() => {}, [dispatch]);
  //  saved data in local storage
  useEffect(() => {
    localStorage.setItem("savedNotes", JSON.stringify(notes));
  }, [notes]);

  function openCreate() {
    setEditingNote(null);
    setIsFormOpen(true);
  }

  function openEdit(note: Note) {
    setEditingNote(note);
    setIsFormOpen(true);
  }

  function closeForm() {
    setIsFormOpen(false);
    setEditingNote(null);
  }

  async function handleCreate(values: { title: string; content: string }) {
    await dispatch(addNoteAsync(values));
    closeForm();
  }

  async function handleUpdate(values: { title: string; content: string }) {
    if (!editingNote) return;
    await dispatch(updateNoteAsync({ id: editingNote.id, ...values }));
    closeForm();
  }

  function handleDelete(id: string) {
    dispatch(deleteNoteAsync({ id }));
  }

  return (
    <div className="min-h-screen bg-blue-300 flex flex-col items-center py-10 px-4">
      <header className="flex justify-between items-center w-full max-w-3xl mb-6 bg-white shadow-md rounded-2xl px-6 py-4">
        <h1 className="text-3xl font-bold text-gray-800">Your Notes</h1>
        <button
          onClick={openCreate}
          disabled={creating}
          className={`px-5 py-2 cursor-pointer rounded-xl text-white font-medium transition 
				  ${
            creating
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 active:scale-95"
          }
				`}
        >
          {creating ? "Adding…" : "Add Note"}
        </button>
      </header>

      {/* Note Form Panel */}
      {isFormOpen && (
        <div className="w-full max-w-3xl mb-8">
          <div className="bg-white shadow-lg rounded-2xl p-6">
            <NoteForm
              mode={editingNote ? "edit" : "create"}
              defaultValues={
                editingNote
                  ? { title: editingNote.title, content: editingNote.content }
                  : undefined
              }
              onCancel={closeForm}
              onSubmit={editingNote ? handleUpdate : handleCreate}
            />
          </div>
        </div>
      )}

      {/* Notes Grid */}
      <div className="w-full max-w-3xl">
        <NotesGrid
          notes={notes}
          perItemPending={
            perItemPending as Record<
              string,
              "updating" | "deleting" | undefined
            >
          }
          onEdit={openEdit}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}
