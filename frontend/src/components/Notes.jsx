export default function Notes({ notes }) {
  if (!notes.length) return <p>No notes yet.</p>;

  return (
    <ul>
      {notes.map(note => (
        <li key={note._id}>{note.text}</li>
      ))}
    </ul>
  );
}
