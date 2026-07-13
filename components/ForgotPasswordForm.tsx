"use client";

import Link from "next/link";

export default function ForgotPasswordForm() {
  return (
    <div className="authPage">

      <div className="authCard">

        <h1>Reset Password</h1>

        <p>Enter your registered email.</p>

        <input
          type="email"
          placeholder="Email"
          className="authInput"
        />

        <button className="authButton">
          Send Reset Link
        </button>

        <div className="authFooter">

          Remember your password?

          <Link href="/login">
            Back to Login
          </Link>

        </div>

      </div>

    </div>
  );
}