
import { useState } from "react";
import { useAuth } from "../context/useAuth";

export default function LoginPage({ onLoginSuccess }) {
  const { login } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    try {
      login(name, email);
      setError("");
      onLoginSuccess();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="min-h-[80vh] flex items-center justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white border rounded-2xl shadow-sm p-8 w-full max-w-md space-y-5"
      >
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Welcome to Rwanda Explorer
          </h1>

          <p className="text-slate-500 mt-2">
            Enter your details to access your trip planner.
          </p>
        </div>

        {error && (
          <p role="alert" className="text-red-600 text-sm">
            {error}
          </p>
        )}

        <div>
          <label htmlFor="login-name" className="block text-sm font-medium mb-2">
            Full name
          </label>

          <input
            id="login-name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter your full name"
            required
            className="w-full border rounded-lg p-3"
          />
        </div>

        <div>
          <label htmlFor="login-email" className="block text-sm font-medium mb-2">
            Email address
          </label>

          <input
            id="login-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email"
            required
            className="w-full border rounded-lg p-3"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-semibold py-3 rounded-lg"
        >
          Login
        </button>
      </form>
    </main>
  );
}
