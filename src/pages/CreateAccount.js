import React from "react";
import { Link } from "react-router-dom";

const CreateAccount = () => {
  return (
    <div className="container-fluid account-container d-flex justify-content-center align-items-center min-vh-100">
      <div className="account-card shadow-lg rounded p-4 col-lg-4 col-md-6 col-sm-8">
        <h2 className="text-center mb-4 fw-bold text-dark">Create Account</h2>
        <form action="#" className="w-100">
          {/* First Name */}
          <div className="mb-3">
            <input
              className="form-control py-2 px-3"
              type="text"
              name="firstName"
              id="firstName"
              placeholder="First Name"
              required
            />
          </div>
          {/* Last Name */}
          <div className="mb-3">
            <input
              className="form-control py-2 px-3"
              type="text"
              name="lastName"
              id="lastName"
              placeholder="Last Name"
              required
            />
          </div>
          {/* Email */}
          <div className="mb-3">
            <input
              className="form-control py-2 px-3"
              type="email"
              name="email"
              id="email"
              placeholder="Email"
              required
            />
          </div>
          {/* Password */}
          <div className="mb-3">
            <input
              className="form-control py-2 px-3"
              type="password"
              name="password"
              id="password"
              placeholder="Password"
              required
            />
          </div>
          {/* Submit Button */}
          <button
            className="btn btn-dark w-100 py-2 fw-bold rounded"
            type="submit"
          >
            Create Account
          </button>
          <p className="text-center mt-3">
            Already have an account?{" "}
            <Link
              to="/Login"
              className="text-decoration-none text-dark fw-bold"
            >
              Sign In
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default CreateAccount;
