/**
 * Extended information page for a specific persona.  This route is reached
 * from the persona chat page when the user wants to learn more about the
 * persona's background, purpose, or instructions.  All content here is
 * placeholder and can be customized with actual data later.
 */

import { personas }
from "../../../../lib/personas";

import PersonaDetail
from "../../../../components/PersonaDetail";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function KnowMorePage({
  params,
}: Props) {

  const { id } = await params;

  const persona =
    personas[id as keyof typeof personas];

  if (!persona) {
    return <h1>Persona Not Found</h1>;
  }

  return (
    <PersonaDetail
      persona={persona}
    />
  );
}