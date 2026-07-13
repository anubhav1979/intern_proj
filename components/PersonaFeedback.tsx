
"use client";

import Image from "next/image";

type Props = {
  persona: {
    name: string;
    image: string;
  };
};

export default function PersonaFeedback({ persona }: Props) {

  return (
    <div className="chatFeedbackPage">

      <div className="feedbackTop">

        <div className="feedbackIntro">
          <h1>Hello, Anubhav</h1>
          <p>You can write experience of your chat in the box below.</p>
        </div>

        <Image
          src={persona.image}
          alt={persona.name}
          width={180}
          height={180}
          className="feedbackPersonaImage"
        />

      </div>

      <textarea
        className="experienceBox"
        placeholder={`How was your conversation with ${persona.name}?`}
      />

      <div className="ratingSection">

        <h2>How much would you rate this chat?</h2>

        <div className="ratingInput">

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
              let val = parseInt(e.target.value);
              if (isNaN(val) || val < 0) {
                e.target.value = "0";
              } else if (val > 10) {
                e.target.value = "10";
              }
            }}
            onBlur={(e) => {
              let val = parseInt(e.target.value);
              if (isNaN(val) || val < 0) e.target.value = "0";
              if (val > 10) e.target.value = "10";
            }}
            aria-label="Chat Rating"
          />

          <span>/10</span>

        </div>

      </div>

      <button className="submitFeedbackBtn">Submit</button>

    </div>
  );
}