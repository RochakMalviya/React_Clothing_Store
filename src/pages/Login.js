import React from "react";
import { Link } from "react-router-dom";

const Login = () => {
  return (
    <div className="container-fluid login-container d-flex justify-content-center align-items-center min-vh-100">
      <div className="login-card shadow-lg rounded p-4 col-lg-4 col-md-6 col-sm-8">
        <h2 className="text-center mb-4 fw-bold text-dark">Login</h2>
        <form action="#" className="w-100">
          <div className="mb-3">
            <input
              className="form-control py-2 px-3"
              type="email"
              name="loginEmail"
              id="loginEmail"
              placeholder="Email"
              required
            />
          </div>
          <div className="mb-3">
            <input
              className="form-control py-2 px-3"
              type="password"
              name="loginPassword"
              id="loginPassword"
              placeholder="Password"
              required
            />
          </div>
          <p className="text-end mb-3">
            <a href="#" className="text-decoration-none text-dark small">
              Forgot your password?
            </a>
          </p>
          <button
            className="btn btn-dark w-100 py-2 fw-bold rounded"
            type="submit"
          >
            Sign In
          </button>
          <p className="text-center mt-3">
            Don’t have an account?{" "}
            <Link
              to="/CreateAccount"
              className="text-decoration-none text-dark fw-bold"
            >
              Create Account
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
