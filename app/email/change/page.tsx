/**
 * Change email page.  Users can request to change their registered email
 * address here.  This is a placeholder for the email change form; no
 * functional logic is implemented.
 */

export default function ChangeEmailPage() {
  return (
    <div className="changeEmailPage">

      <div className="changeEmailCard">

        <h1>
          Contact Support for Email Change
        </h1>

        <p>
          To switch accounts or change your registered email,
          please contact our support team.
        </p>

        <div className="supportEmailBox">

          <span>Mail us at</span>

          <a
            href="mailto:founder@epiphanyos.com"
            className="supportEmail"
          >
            founder@epiphanyos.com
          </a>

        </div>

      </div>

    </div>
  );
}