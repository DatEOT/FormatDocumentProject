import React, { useState } from "react";
import { Link } from "react-router-dom";
export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: call API login
    console.log("Login:", { email, password });
  };

  return (
    <div className="d-flex flex-column align-items-center py-5">
      <div className="w-100" style={{ maxWidth: 520 }}>
        <div className="card shadow-sm">
          <div className="card-body">
            <h4 className="text-center mb-3">Login</h4>

            <div className="text-center mb-3">
              <p className="mb-2">Sign in with:</p>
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
                <label className="form-label">Email address</label>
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
                  autoComplete="current-password"
                />
              </div>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <div className="form-check">
                  <input className="form-check-input" type="checkbox" id="rememberMe" />
                  <label className="form-check-label" htmlFor="rememberMe">Remember me</label>
                </div>
                <a href="#">Forgot password?</a>
              </div>
              <button type="submit" className="btn btn-dark w-100">Sign in</button>
            </form>

            <p className="text-center mt-3 mb-0">
              Not a member? <Link to="/auth/register">Register</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
