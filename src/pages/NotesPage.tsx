import type { Note } from "../types";
import NoteCard from "../components/NoteCard";

const note: Note = {
    id: "1",
    title: "React Learning",
    content: "Learning TypeScript and React.",
    category: "Learning",
    updatedAt: "2026-12-27"
};

function NotesPage() {
  return (
   <NoteCard note={note} />
  );
}

export default NotesPage;
