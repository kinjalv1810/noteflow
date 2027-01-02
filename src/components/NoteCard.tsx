import type { Note } from "../types";



function NoteCard({ note }: { note: Note }) {
    return(
        <article className="bg-card text-card-foreground p-4 rounded-md shadow-md">
            <h2 className="text-lg font-bold">{note.title}</h2>
            <p className="text-muted-foreground">{note.content}</p>
            <div className="flex justify-between items-center mt-4">
                <span className="bg-secondary text-secondary-foreground px-2 py-1 rounded-md text-sm">
                    {note.category}
                </span>
                <span className="text-sm text-muted-foreground">
                    {new Date(note.updatedAt).toLocaleDateString()}
                </span>
            </div>
        </article>
    );
} 


export default NoteCard;