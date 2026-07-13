import Image from "next/image";

import { Persona } from "../types";

type PersonaProps = {
  persona: Persona;
};

export default function PersonaDetail({
  persona,
}: PersonaProps) {
  return (
    <div className="detailPage">

      <div className="detailContainer">

        <div className="detailTop">

          <Image
            src={persona.image}
            alt={persona.name}
            width={250}
            height={250}
            className="detailImage"
          />

          <div className="introText">

            <h1>
              Hello, Anubhav
            </h1>

            <h2>
              Below are some details about me
            </h2>

          </div>

        </div>

        <div className="detailBox">

          <h2>{persona.name}</h2>

          <p>
            {persona.details}
          </p>

        </div>

      </div>

    </div>
  );
}