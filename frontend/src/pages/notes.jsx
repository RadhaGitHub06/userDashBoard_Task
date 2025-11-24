// frontend/src/pages/notes.jsx
import React, { useEffect, useState } from "react";
import api from "../api";
import { useToast } from "../components/Toast";
import { PlusCircle, Trash2 } from "lucide-react";

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const { error, success } = useToast();

  const load = async () => {
    setLoading(true);
    setErrorMsg("");
    try {
      const res = await api.get("/api/notes");
      setNotes(res.data ?? []);
    } catch (err) {
      console.error(err);
      const msg =
        err?.response?.data?.message ||
        "Failed to load notes. Check backend /api/notes";
      setErrorMsg(msg);
      error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      setErrorMsg("No token found — login first.");
      return;
    }
    load();
  }, []);

  async function handleCreate(e) {
    e.preventDefault();
    if (!text.trim()) return;

    try {
      const res = await api.post("/api/notes", { text });
      const newNote = res.data;
      setNotes((prev) => [newNote, ...prev]);
      setText("");
      success("Note added");
    } catch (err) {
      const msg = err?.response?.data?.message || "Could not create note.";
      setErrorMsg(msg);
      error(msg);
    }
  }

  async function handleDelete(id) {
    try {
      await api.delete(`/api/notes/${id}`);
      setNotes((prev) => prev.filter((t) => t._id !== id && t.id !== id));
      success("Deleted");
    } catch (err) {
      const msg = err?.response?.data?.message || "Could not delete note.";
      setErrorMsg(msg);
      error(msg);
    }
  }

  return (
    <div className="min-h-screen pt-24  p-6 flex justify-center">
      
      <div className="w-full max-w-4xl">
        
        {/* Page Header */}
        <h2 className="text-4xl font-extrabold text-gray-800 mb-8 text-center">
          Your Notes ✨
        </h2>

        {/* Add Note Form */}
        <div className="bg-white/70 backdrop-blur-xl shadow-xl rounded-2xl p-6 border border-white/40 mb-8">
          <form onSubmit={handleCreate} className="flex gap-3">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="flex-1 px-4 py-3 rounded-xl border border-gray-300 bg-white shadow-sm outline-none focus:ring-2 focus:ring-indigo-400 transition"
              placeholder="Write something..."
            />

            <button
              className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold shadow hover:shadow-lg active:scale-95 transition"
            >
              <PlusCircle size={22} />
              Add
            </button>
          </form>

          {errorMsg && (
            <div className="text-red-600 mt-3 text-sm">{errorMsg}</div>
          )}
        </div>

        {/* Notes List */}
        {loading ? (
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-slate-300/50 rounded-xl" />
            <div className="h-8 bg-slate-300/50 rounded-xl w-3/4" />
          </div>
        ) : notes.length === 0 ? (
          <div className="bg-white/60 backdrop-blur-md shadow-xl p-8 rounded-2xl text-center text-slate-700 border border-white/40">
            No notes yet — add one above.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
            {notes.map((note) => (
              <div
                key={note._id ?? note.id}
                className="bg-white/80 backdrop-blur-xl p-5 rounded-2xl shadow-xl border border-white/40 hover:shadow-2xl transition-all"
              >
                <div className="text-lg font-semibold text-gray-800">
                  {note.text ?? note.title ?? "(no text)"}
                </div>

                <div className="text-gray-500 text-sm mt-1">
                  {note.createdAt
                    ? new Date(note.createdAt).toLocaleString()
                    : ""}
                </div>

                <button
                  onClick={() =>
                    handleDelete(note._id ?? note.id)
                  }
                  className="mt-4 flex items-center gap-2 text-sm bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl shadow active:scale-95 transition"
                >
                  <Trash2 size={18} />
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
