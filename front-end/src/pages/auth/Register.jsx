import React, { useState } from "react";

export default function Register() {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agree, setAgree] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: call API register
    console.log("Register:", { name, username, email, password, agree });
  };

  return (
    <div className="d-flex flex-column align-items-center py-5">
      <div className="w-100" style={{ maxWidth: 520 }}>
        <div className="card shadow-sm">
          <div className="card-body">
            <h4 className="text-center mb-3">Register</h4>

            <div className="text-center mb-3">
              <p className="mb-2">Sign up with:</p>
              <div className="d-flex justify-content-center gap-2">
                <button type="button" className="btn btn-outline-primary btn-sm">Facebook</button>
                <button type="button" className="btn btn-outline-primary btn-sm">Twitter</button>
                <button type="button" className="btn btn-outline-primary btn-sm">Google</button>
                <button type="button" className="btn btn-outline-primary btn-sm">GitHub</button>
              </div>
              <p className="text-muted text-center mt-3 mb-0">or:</p>
            </div>

            <form className="mt-3" onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  autoComplete="name"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Username</label>
                <input
                  type="text"
                  className="form-control"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  autoComplete="username"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="new-password"
                />
              </div>

              <div className="form-check d-flex justify-content-center mb-3">
                <input
                  className="form-check-input me-2"
                  type="checkbox"
                  id="agree"
                  checked={agree}
                  onChange={(e) => setAgree(e.target.checked)}
                  required
                />
                <label className="form-check-label" htmlFor="agree">
                  I have read and agree to the terms
                </label>
              </div>

              <button type="submit" className="btn btn-dark w-100">Sign up</button>
            </form>

            <p className="text-center mt-3 mb-0">
              Already have an account? <a href="/auth/login">Login</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
