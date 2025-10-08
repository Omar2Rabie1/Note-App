

import { NotesState } from '../interfaces/NotesState.interface';
import { Note } from '../interfaces/Note.Interface';
import { createAsyncThunk, nanoid, createAction, createSlice, PayloadAction } from '@reduxjs/toolkit';

const initialState: NotesState = {
	items: JSON.parse(localStorage.getItem("savedNotes") || "[]"),
	creating: false,
	perItemPending: {},
	
};

 

// Simple delay helper to mimic loading
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const addNoteAsync = createAsyncThunk(
	'notes/addNote',
	async (data: { title: string; content: string }) => {
		await delay(800);
		const now = new Date().toISOString();
		return {
			id: nanoid(),
			title: data.title,
			content: data.content,
			createdAt: now,
			updatedAt: now,
		} as Note;
	}
);

export const updateNoteAsync = createAsyncThunk(
	'notes/updateNote',
	async (data: { id: string; title: string; content: string }) => {
		await delay(700);
		return { ...data, updatedAt: new Date().toISOString() };
	}
);

export const deleteNoteAsync = createAsyncThunk(
	'notes/deleteNote',
	async (data: { id: string }) => {
		await delay(600);
		return data.id;
	}
);

// Action creator for setting saved notes
export const setSavedNotes = createAction<Note[]>('notes/setSavedNotes');


const notesSlice = createSlice({
	name: 'notes',
	initialState,
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addCase(addNoteAsync.pending, (state) => {
				state.creating = true;
			})
			.addCase(addNoteAsync.fulfilled, (state, action: PayloadAction<Note>) => {
				state.creating = false;
				state.items.unshift(action.payload);
			})
			.addCase(addNoteAsync.rejected, (state) => {
				state.creating = false;
			})
			.addCase(updateNoteAsync.pending, (state, action) => {
				const id = action.meta.arg.id;
				state.perItemPending[id] = 'updating';
			})
			.addCase(
				updateNoteAsync.fulfilled,
				(
					state,
					action: PayloadAction<{ id: string; title: string; content: string; updatedAt: string }>
				) => {
					const { id, title, content, updatedAt } = action.payload;
					const note = state.items.find((n) => n.id === id);
					if (note) {
						note.title = title;
						note.content = content;
						note.updatedAt = updatedAt;
					}
					delete state.perItemPending[id];
				}
			)
			.addCase(updateNoteAsync.rejected, (state, action) => {
				const id = action.meta.arg.id;
				delete state.perItemPending[id];
			})
			
			.addCase(deleteNoteAsync.pending, (state, action) => {
				const id = action.meta.arg.id;
				state.perItemPending[id] = 'deleting';
			})
			.addCase(deleteNoteAsync.fulfilled, (state, action: PayloadAction<string>) => {
				state.items = state.items.filter((n) => n.id !== action.payload);
				delete state.perItemPending[action.payload];
			})
			.addCase(deleteNoteAsync.rejected, (state, action) => {
				const id = action.meta.arg.id;
				delete state.perItemPending[id];
			})
			.addCase(setSavedNotes, (state, action: PayloadAction<Note[]>) => {
				state.items = action.payload;
			})
	},
});

export default notesSlice.reducer;


