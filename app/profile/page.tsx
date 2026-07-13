/**
 * User profile page.  This page can display personal information, usage
 * statistics, message quotas, or allow the user to adjust preferences.  It
 * currently serves as a placeholder and can be expanded with real data.
 */

import Link from "next/link";

export default function ProfilePage() {
  return (
    <div className="profilePage">

      <div className="profileCard">

        <h1 className="profileTitle">
          Your Profile
        </h1>

        <div className="profileRow">

          <div className="profileLabel">
            Name :
          </div>

          <div className="profileValue">
            Anubhav Singh Rathore
          </div>

          <Link href="/name/change">
            <button className="changeBtn">
              Change Name
            </button>
          </Link>

        </div>

        <div className="profileRow">

          <div className="profileLabel">
            Email :
          </div>

          <div className="profileValue">
            anubhav@gmail.com
          </div>

          <Link href="/email/change">
            <button className="changeBtn">
              Change Email
            </button>
          </Link>

        </div>

        <div className="feedbackBtnContainer">

          <Link href="/feedback">
            <button className="feedbackBtn">
              Provide Feedback
            </button>
          </Link>

        </div>

      </div>

    </div>
  );
}