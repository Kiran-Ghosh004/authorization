import { useState, useEffect } from "react";
import axios from "axios";
import Login from "./components/Login";
import NoteInput from "./components/NoteInput";
import Notes from "./components/Notes";

axios.defaults.baseURL = "http://localhost:3000";
axios.defaults.withCredentials = true;

function App() {
  const [user, setUser] = useState(null);
  const [notes, setNotes] = useState([]);

  async function fetchNotes() {
    const res = await axios.get("/notes");
    setNotes(res.data);
  }

  async function handleLogin(email) {
    const res = await axios.post("/login", { email });
    setUser(res.data);
    fetchNotes();
  }

  async function handleLogout() {
    await axios.post("/logout");
    setUser(null);
    setNotes([]);
  }

  async function addNote(text) {
    await axios.post("/notes", { text });
    fetchNotes();
  }

  return (
    <div style={{ fontFamily: "sans-serif", padding: 20 }}>
      {!user ? (
        <Login onLogin={handleLogin} />
      ) : (
        <>
          <h2>Welcome, {user.email}</h2>
          <button onClick={handleLogout}>Logout</button>
          <NoteInput onAdd={addNote} />
          <Notes notes={notes} />
        </>
      )}
    </div>
  );
}

export default App;
