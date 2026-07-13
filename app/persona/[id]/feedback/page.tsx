/**
 * Feedback page for a specific persona.  After a chat session or at the end of a
 * task, users can rate their experience here.  Replace the placeholder
 * content with a form or interactive rating component as needed.
 */

import { personas } from "../../../../lib/personas";
import PersonaFeedback from "../../../../components/PersonaFeedback";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function FeedbackPage({
  params,
}: Props) {

  const { id } = await params;

  const persona =
    personas[id as keyof typeof personas];

  if (!persona) {
    return <h1>Persona Not Found</h1>;
  }

  return (
    <PersonaFeedback
      persona={persona}
    />
  );
}