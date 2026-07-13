
"use client";

export default function FavouritePersona() {
  return (
    <div className="aboutPage">

      <div className="aboutContainer">

        <h1>
          Hello, Anubhav
        </h1>

        <div className="questionBlock">

          <label>
            Who was your favourite persona to talk to?
          </label>

          <select title="Favourite Persona"
          className="personaDropdown">

            <option>Ananya</option>
            <option>Kabir</option>
            <option>Meera</option>
            <option>Arjun</option>
            <option>Naina</option>

          </select>

        </div>

        <div className="questionBlock">

          <label>
            Why?
          </label>

          <textarea
            className="whyInput"
            placeholder="Tell us why this persona helped you..."
          />

        </div>

        <button className="submitBtn">
          Submit
        </button>

      </div>

    </div>
  );
}