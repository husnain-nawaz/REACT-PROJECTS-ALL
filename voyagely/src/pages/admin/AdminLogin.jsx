import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import { useBooking } from "../../context/BookingContext.jsx";

export default function AdminLogin() {
  const { login, isAdmin } = useBooking();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (isAdmin) {
    navigate("/admin", { replace: true });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const ok = login(username, password);
    if (ok) {
      navigate("/admin");
    } else {
      setError("Incorrect username or password.");
    }
  }

  return (
    <main className="max-w-sm mx-auto px-5 py-16">
      <div className="text-center mb-8">
        <div className="w-10 h-10 rounded-full bg-amber-400 flex items-center justify-center mx-auto mb-3">
          <ShieldCheck className="w-5 h-5 text-slate-900" />
        </div>
        <h1 className="text-xl font-serif italic text-slate-50">Admin sign in</h1>
        <p className="text-slate-500 text-xs mt-1">
          Demo credentials: <span className="text-slate-400">admin / admin123</span>
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-xs text-slate-400 mb-1 block">Username</label>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm outline-none focus:border-amber-400 text-slate-100"
            required
          />
        </div>
        <div>
          <label className="text-xs text-slate-400 mb-1 block">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm outline-none focus:border-amber-400 text-slate-100"
            required
          />
        </div>

        {error && <p className="text-xs text-red-400">{error}</p>}

        <button
          type="submit"
          className="w-full bg-amber-400 text-slate-900 font-medium rounded-lg py-2.5 text-sm hover:bg-amber-300 transition"
        >
          Sign in
        </button>
      </form>
    </main>
  );
}
