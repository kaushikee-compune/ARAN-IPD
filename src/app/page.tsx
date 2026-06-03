"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

const hardcodedEmail = "staff-ipd@email.com";
const hardcodedPassword = "ipd@1234";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState(hardcodedEmail);
  const [password, setPassword] = useState(hardcodedPassword);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const canSubmit = useMemo(
    () => email.trim().length > 0 && password.trim().length > 0,
    [email, password]
  );

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (email === hardcodedEmail && password === hardcodedPassword) {
      setLoading(true);
      window.setTimeout(() => {
        router.push("/dashboard");
      }, 350);
      return;
    }

    setError("Invalid credentials. Use the IPD staff login.");
  }

  return (
    <main className="login-shell">
      <section className="login-card">
        <div className="login-layout">
          <div className="login-hero">
            <div className="login-hero__content">
              <p className="login-kicker">ARAN Hospital</p>
              <h1>IPD Staff Portal</h1>
              <p>
                A dedicated inpatient workspace for mock admissions, ward flow,
                rounds, and discharge screens.
              </p>
            </div>
          </div>

          <div className="login-form-panel">
            <div className="login-brand">
              <div className="login-mark">A</div>
              <div>
                <h2>Sign in</h2>
                <span>Use the hardcoded staff login</span>
              </div>
            </div>

            <form className="login-form" onSubmit={handleSubmit}>
              <label>
                <span>Email</span>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="username"
                />
              </label>

              <label>
                <span>Password</span>
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                />
              </label>

              {error ? <p className="error">{error}</p> : null}

              <button type="submit" disabled={!canSubmit || loading}>
                {loading ? "Signing in..." : "Enter IPD Mock"}
              </button>
            </form>

            <div className="hint-box">
              <p>Demo credentials</p>
              <strong>staff-ipd@email.com</strong>
              <strong>ipd@1234</strong>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
