"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getNotes, addNote, updateNote, deleteNote } from "../api";
import ThemeToggle from "../../components/ThemeToggle";
import NoteCard from "../../components/NoteCard";
import NoteForm from "../../components/NoteForm";

export default function DashboardPage() {
  const [notes, setNotes] = useState([]);
  const [editingNote, setEditingNote] = useState(null);
  const router = useRouter();

  useEffect(() => {
    if (localStorage.getItem("loggedIn") !== "true") {
      router.push("/");
      return;
    }
    loadNotes();
  }, [router]);

  async function loadNotes() {
    const data = await getNotes();
    setNotes(data);
  }

  async function handleAddOrUpdate(title, description) {
    if (editingNote) {
      await updateNote(editingNote.id, title, description);
      setEditingNote(null);
    } else {
      await addNote(title, description);
    }
    loadNotes();
  }

  async function handleDelete(id) {
    await deleteNote(id);
    loadNotes();
  }

  function handleLogout() {
    localStorage.removeItem("loggedIn");
    router.push("/");
  }

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <h1>My Notes</h1>
        <div className="header-actions">
          <ThemeToggle />
          <button onClick={handleLogout} className="danger-btn">
            Logout
          </button>
        </div>
      </header>

      <NoteForm
        editingNote={editingNote}
        onSubmit={handleAddOrUpdate}
        onCancel={() => setEditingNote(null)}
      />

      <div className="notes-grid">
        {notes.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
            onEdit={setEditingNote}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}
