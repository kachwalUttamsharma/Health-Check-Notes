import React, { useState } from "react";

export default function App() {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);

  function addNote() {
    if (!note.trim()) return;

    setNotes((prevNotes) => [
      ...prevNotes,
      {
        id: Date.now(),
        text: note.trim(),
      },
    ]);

    setNote("");
  }

  function deleteNote(id) {
    setNotes((prevNotes) =>
      prevNotes.filter((item) => item.id !== id)
    );
  }

  return (
    <div style={{ padding: "32px", fontFamily: "Arial" }}>
      <h1>Health Check Notes</h1>

      <div>
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") addNote();
          }}
          placeholder="Add a note..."
          style={{ padding: "10px", width: "300px" }}
        />

        <button onClick={addNote} style={{ marginLeft: "10px" }}>
          Add Note
        </button>
      </div>

      <ul style={{ marginTop: "24px" }}>
        {notes.map((item) => (
          <li key={item.id} style={{ marginBottom: "12px" }}>
            {item.text}
            <button
              onClick={() => deleteNote(item.id)}
              style={{ marginLeft: "12px" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}