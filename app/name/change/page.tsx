
import Link from "next/link";

export default function ChangeNamePage() {
  return (
    <div className="changeNamePage">

      <div className="changeNameCard">

        <div className="nameInputRow">

          <label className="changeNameLabel">
            Type your new name :
          </label>

          <input
            type="text"
            placeholder="Enter name"
            className="changeNameInput"
          />

        </div>

        <Link href="/profile">
            <button className="confirmNameButton">
            CONFIRM
            </button>
        </Link>

      </div>

    </div>
  );
}