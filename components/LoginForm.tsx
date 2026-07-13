"use client";

import Link from "next/link";

export default function LoginForm() {
  return (
    <div className="authPage">

      <div className="authCard">

        <h1>Welcome Back</h1>

        <p>Login to continue your journey.</p>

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

        <Link
          href="/forgot-password"
          className="forgotLink"
        >
          Forgot Password?
        </Link>

        <button className="authButton">
          Login
        </button>

        <div className="authFooter">

          Don't have an account?

          <Link href="/signup">
            Sign Up
          </Link>

        </div>

      </div>

    </div>
  );
}