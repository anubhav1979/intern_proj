/**
 * Display remaining message counts for the user.  This component accepts
 * the current count and the total allowed messages and renders a simple
 * indicator.  Actual logic for decrementing the count should be handled
 * elsewhere.
 */

type MessageLimitProps = {
  remaining: number;
  total: number;
};

export default function MessageLimit({
  remaining,
  total,
}: MessageLimitProps) {

  return (
    <div className="messageCounter">

      <p>
        Remaining
        <br />
        Messages
      </p>

      <p>
        {remaining} / {total}
      </p>

    </div>
  );
}