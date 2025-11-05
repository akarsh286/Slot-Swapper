// src/pages/Dashboard.jsx
import { useEffect, useState } from "react";
import { api } from "../api/api";

export default function Dashboard() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ title: "", startTime: "", endTime: "" });
  const [error, setError] = useState("");

  const load = async () => {
    try {
      setLoading(true);
      const data = await api.myEvents();
      setEvents(data);
      setError("");
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleAddEvent = async (e) => {
    e.preventDefault();
    try {
      const created = await api.createEvent({
        title: formData.title,
        startTime: formData.startTime,
        endTime: formData.endTime,
        status: "BUSY",
      });
      setEvents((prev) => [...prev, created]);
      setFormData({ title: "", startTime: "", endTime: "" });
    } catch (e) {
      alert(e.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.deleteEvent(id);
      setEvents((prev) => prev.filter((e) => e._id !== id));
    } catch (e) {
      alert(e.message);
    }
  };

  const toggleSwappable = async (ev) => {
    const nextStatus = ev.status === "SWAPPABLE" ? "BUSY" : "SWAPPABLE";
    try {
      const updated = await api.updateEvent(ev._id, { status: nextStatus });
      setEvents((prev) => prev.map((e) => (e._id === ev._id ? updated : e)));
    } catch (e) {
      alert(e.message);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Dashboard</h1>

      <form onSubmit={handleAddEvent} className="bg-white p-4 rounded-lg shadow-md mb-6">
        <h2 className="text-xl font-semibold mb-3">Create Event</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input name="title" placeholder="Event Title" value={formData.title} onChange={handleChange} className="border p-2 rounded" />
          <input type="datetime-local" name="startTime" value={formData.startTime} onChange={handleChange} className="border p-2 rounded" />
          <input type="datetime-local" name="endTime" value={formData.endTime} onChange={handleChange} className="border p-2 rounded" />
        </div>
        <button type="submit" className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">Add Event</button>
      </form>

      <h2 className="text-xl font-semibold mb-3">My Events</h2>
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : events.length === 0 ? (
        <p className="text-gray-500">No events yet.</p>
      ) : (
        <div className="space-y-3">
          {events.map((ev) => (
            <div key={ev._id} className="bg-white p-4 rounded shadow flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-semibold">{ev.title}</div>
                <div className="text-sm text-gray-600">
                  {new Date(ev.startTime).toLocaleString()} → {new Date(ev.endTime).toLocaleString()}
                </div>
                <div className="text-xs mt-1">
                  Status: <span className={`px-2 py-0.5 rounded ${ev.status === "SWAPPABLE" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"}`}>{ev.status}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => toggleSwappable(ev)} className="px-3 py-1 border rounded">
                  {ev.status === "SWAPPABLE" ? "Make Busy" : "Make Swappable"}
                </button>
                <button onClick={() => handleDelete(ev._id)} className="px-3 py-1 border rounded text-red-600">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
