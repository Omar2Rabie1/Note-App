import { Note } from "./Note.Interface";
import { PendingAction } from "./PendingAction.interface";

export type NotesState = {
	items: Note[];
	creating: boolean;
	perItemPending: Record<string, PendingAction>;
};
