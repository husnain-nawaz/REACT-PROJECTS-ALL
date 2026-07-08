import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Plus, Trash2, Pencil, X } from "lucide-react";
import { useBooking } from "../../context/BookingContext.jsx";

const EMPTY_FORM = {
  name: "",
  country: "",
  tagline: "",
  description: "",
  price: "",
  days: "",
  rating: "",
  tag: "City",
  palette: "from-slate-500 to-slate-700",
};

const TAG_OPTIONS = ["Island", "Culture", "Desert", "Nature", "Mountain", "City"];
const PALETTE_OPTIONS = [
  "from-sky-500 to-blue-700",
  "from-rose-500 to-orange-600",
  "from-amber-500 to-red-700",
  "from-teal-500 to-indigo-800",
  "from-emerald-500 to-green-800",
  "from-yellow-500 to-amber-700",
];

export default function AdminDestinations() {
  const { destinations, addDestination, updateDestination, deleteDestination } = useBooking();
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  function resetForm() {
    setForm(EMPTY_FORM);
    setEditingId(null);
    setShowForm(false);
  }

  function handleEdit(dest) {
    setForm({
      name: dest.name,
      country: dest.country,
      tagline: dest.tagline,
      description: dest.description || "",
      price: dest.price,
      days: dest.days,
      rating: dest.rating,
      tag: dest.tag,
      palette: dest.palette,
    });
    setEditingId(dest.id);
    setShowForm(true);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const payload = {
      ...form,
      price: Number(form.price),
      days: Number(form.days),
      rating: Number(form.rating),
    };
    if (editingId) {
      updateDestination(editingId, payload);
    } else {
      addDestination(payload);
    }
    resetForm();
  }

  return (
    <main className="max-w-4xl mx-auto px-5 py-10">
      <Link to="/admin" className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-300 mb-6 w-fit">
        <ArrowLeft className="w-3 h-3" /> Back to dashboard
      </Link>

      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-serif italic text-slate-50">Destinations</h1>
        <button
          onClick={() => (showForm ? resetForm() : setShowForm(true))}
          className="flex items-center gap-1.5 text-xs bg-amber-400 text-slate-900 font-medium rounded-lg px-3 py-2 hover:bg-amber-300"
        >
          {showForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
          {showForm ? "Cancel" : "Add destination"}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-slate-900 border border-slate-800 rounded-2xl p-5 mb-8 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <Field label="Name">
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" />
          </Field>
          <Field label="Country">
            <input required value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} className="input" />
          </Field>
          <Field label="Tagline" full>
            <input required value={form.tagline} onChange={(e) => setForm({ ...form, tagline: e.target.value })} className="input" />
          </Field>
          <Field label="Description" full>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={2}
              className="input"
            />
          </Field>
          <Field label="Price (USD)">
            <input required type="number" min="0" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="input" />
          </Field>
          <Field label="Days">
            <input required type="number" min="1" value={form.days} onChange={(e) => setForm({ ...form, days: e.target.value })} className="input" />
          </Field>
          <Field label="Rating (0-5)">
            <input required type="number" step="0.1" min="0" max="5" value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })} className="input" />
          </Field>
          <Field label="Category">
            <select value={form.tag} onChange={(e) => setForm({ ...form, tag: e.target.value })} className="input">
              {TAG_OPTIONS.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </Field>
          <Field label="Card color" full>
            <div className="flex flex-wrap gap-2">
              {PALETTE_OPTIONS.map((p) => (
                <button
                  type="button"
                  key={p}
                  onClick={() => setForm({ ...form, palette: p })}
                  className={`w-10 h-8 rounded-md bg-gradient-to-br ${p} border-2 ${
                    form.palette === p ? "border-amber-400" : "border-transparent"
                  }`}
                />
              ))}
            </div>
          </Field>

          <div className="sm:col-span-2">
            <button type="submit" className="w-full bg-amber-400 text-slate-900 font-medium rounded-lg py-2.5 text-sm hover:bg-amber-300 transition">
              {editingId ? "Save changes" : "Add destination"}
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {destinations.map((d) => (
          <div key={d.id} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
            <div className={`h-16 bg-gradient-to-br ${d.palette}`} />
            <div className="p-4">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-serif italic text-slate-100">{d.name}</h3>
                <span className="text-sm text-amber-400">${d.price}</span>
              </div>
              <p className="text-xs text-slate-500 mb-3">{d.country} · {d.days} days · {d.tag}</p>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(d)}
                  className="flex items-center gap-1 text-xs border border-slate-800 hover:border-slate-600 rounded-lg px-3 py-1.5 text-slate-400"
                >
                  <Pencil className="w-3 h-3" /> Edit
                </button>
                <button
                  onClick={() => deleteDestination(d.id)}
                  className="flex items-center gap-1 text-xs border border-slate-800 hover:border-red-500/50 hover:text-red-400 rounded-lg px-3 py-1.5 text-slate-400"
                >
                  <Trash2 className="w-3 h-3" /> Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

function Field({ label, children, full }) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label className="text-xs text-slate-400 mb-1 block">{label}</label>
      {children}
    </div>
  );
}
