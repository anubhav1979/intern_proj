"use client";

import Link from "next/link";

export default function SignupForm() {
  return (
    <div className="authPage">

      <div className="authCard">

        <h1>Create Account</h1>

        <p>Create your account to begin.</p>

        <input
          type="text"
          placeholder="Full Name"
          className="authInput"
        />

        <input
          type="email"
          placeholder="Email"
          className="authInput"
        />

        <input
          type="password"
          placeholder="Password"
          className="authInput"
        />

        <input
          type="password"
          placeholder="Confirm Password"
          className="authInput"
        />

        <button className="authButton">
          Create Account
        </button>

        <div className="authFooter">

          Already have an account?

          <Link href="/login">
            Login
          </Link>

        </div>

      </div>

    </div>
  );
}