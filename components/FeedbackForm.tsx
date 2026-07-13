/**
 * Generic feedback form component.  It accepts no props and renders a simple
 * form with a textarea and submit button.  No submission handler is
 * implemented here; you can add logic via props or context later.
 */
"use client";

import Image from "next/image";
import { useState } from "react";

export default function FeedbackForm() {

  const [rating, setRating] = useState("");
  const [feedback, setFeedback] = useState("");

  return (
    <div className="feedbackPage">

      {/* Top Section */}

      <div className="feedbackTop">

        <div className="personaGroup">

          <Image
            src="/personas_together.png"
            alt="Group"
            width={750}
            height={250}
            className="feedbackBanner"
            priority
          />
          
        </div>

        <div className="feedbackIntro">

          <h1>Hello, Anubhav</h1>

          <p>
            You can provide us feedback on your likes and dislikes
            about the platform through the following form.
          </p>

        </div>

      </div>

      {/* Rating */}

      <div className="ratingSection">

        <h2>
          Rating Of The Platform
        </h2>

        <div className="ratingBox">

          <input
            type="number"
            min="0"
            max="10"
            defaultValue={0}
            onKeyDown={(e) => {
              if (e.key === "-" || e.key === "e" || e.key === ".") {
                e.preventDefault();
              }
            }}
            onChange={(e) => {
              const val = parseInt(e.target.value);
              if (isNaN(val) || val < 0) e.target.value = "0";
              if (val > 10) e.target.value = "10";
            }}
            aria-label="Chat Rating"
          />

          <span>/10</span>

        </div>

      </div>

      {/* Experience */}

      <div className="experienceSection">

        <h2>
          Tell us about your experience <br/> with the platform
        </h2>

        <textarea
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="Write your feedback here..."
          className="feedbackTextarea"
        />

      </div>

      <div className="submitContainer">

        <button className="submitButton">
          Submit Feedback
        </button>

      </div>

    </div>
  );
}