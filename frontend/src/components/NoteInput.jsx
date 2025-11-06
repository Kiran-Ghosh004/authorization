import { useState } from "react";

export default function NoteInput({ onAdd }) {
  const [text, setText] = useState("");

  const handleSubmit = e => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Write something..."
      />
      <button type="submit">Add Note</button>
    </form>
  );
}
