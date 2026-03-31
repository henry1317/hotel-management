import { useState } from "react";

function AdminLoginForm({ onLogin, error, loading }) {
  const [credentials, setCredentials] = useState({
    email: "admin@lakenaivasharesort.com",
    password: "Admin@123",
  });

  const updateField = (field, value) => {
    setCredentials((current) => ({ ...current, [field]: value }));
  };

  return (
    <form
      className="grid gap-4 rounded-[2rem] border border-pine/10 bg-white p-8 shadow-soft"
      onSubmit={(event) => {
        event.preventDefault();
        onLogin(credentials);
      }}
    >
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-ember">Admin access</p>
        <h1 className="mt-3 font-display text-5xl text-pine">Front office sign-in</h1>
        <p className="mt-4 text-sm leading-6 text-pine/70">
          Use the seeded admin account to access reservations and room operations.
        </p>
      </div>
      <input
        className="rounded-2xl border border-pine/10 bg-mist px-4 py-3"
        type="email"
        value={credentials.email}
        onChange={(event) => updateField("email", event.target.value)}
        placeholder="Email"
        required
      />
      <input
        className="rounded-2xl border border-pine/10 bg-mist px-4 py-3"
        type="password"
        value={credentials.password}
        onChange={(event) => updateField("password", event.target.value)}
        placeholder="Password"
        required
      />
      {error ? <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p> : null}
      <button
        className="rounded-full bg-pine px-5 py-3 text-sm font-medium text-white"
        type="submit"
        disabled={loading}
      >
        {loading ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}

export default AdminLoginForm;
