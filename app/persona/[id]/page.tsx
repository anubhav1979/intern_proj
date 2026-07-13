
import Image from "next/image";
import Link from "next/link";

import { personas } from "../../../lib/personas";

import ChatLayout from "../../../components/ChatLayout";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function PersonaPage({
  params,
}: Props) {

  const { id } = await params;

  const persona = personas[id as keyof typeof personas];

  if (!persona) {
    return <h1>Persona Not Found</h1>;
  }

  return (
    <div className="chatPage">

      {/* Header */}
      <div className="chatHeader">

        <Image
          src="/a_little_zoomed.jpeg"
          alt="Company Logo"
          width={60}
          height={60}
        />

        <div className="personaHeader">

          <h1 className="personaName">
            {persona.name}
          </h1>

          <div className="personaProfile">

            <Image
              src={persona.image}
              alt={persona.name}
              width={90}
              height={90}
              className="personaAvatar"
            />

            <Link href={`/persona/${id}/know-more`}>
              <button className="knowMoreChatBtn">
                Know More About Me
              </button>
            </Link>

          </div>

        </div>

      </div>

      {/* Chat Section */}
      <ChatLayout
        id={id}
        personaName={persona.name}
      />

    </div>
  );
}