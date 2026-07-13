import Link from 'next/link';

import {PersonaCardProps} from '../types';

export default function PersonaCard({
  id,
  name,
  age,
  expertise,
  description,
  image,
}: PersonaCardProps) {
  return (
    <div className="personaCard">

      <div className="cardTop">

        <div className="cardInfo">
          <h2 className="personaName">{name}</h2>

          <p className="infoRow">
            <strong>Age:</strong> {age}
          </p>

          <p className="infoRow">
            <strong>Expertise:</strong> {expertise}
          </p>
        </div>

        <div className="imageSection">
          <img
            src={image}
            alt={name}
            className="personaImage"
          />

          <Link href={`/persona/${id}/know-more`}>
            <button className="knowMoreBtn">
              Know More About Me
            </button>
          </Link>
        </div>

      </div>

      <div className="descriptionSection">
        <p>{description}</p>
      </div>

      <Link href={`/persona/${id}`}>
        <button className="talkBtn">
          Talk To Me
        </button>
      </Link>

    </div>
  );
}