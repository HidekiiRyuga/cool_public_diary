import Navbar from "../components/Navbar";
import doodleGirl from "../assets/doodles/girl.png";

function Diary() {
  return (
    <>
      <Navbar />

      <div className="diary-paper">

        <div className="entry">

          <p className="entry-date">
            June 6, 2026
          </p>

          <h1 className="entry-title">
            The Day I Lost My Mind
          </h1>

        <div className="story-section">

        <div className="story-text">

                <p className="entry-content">
                Today I spent four hours debugging.
                </p>

                <p className="entry-content">
                I stared at the screen, convinced something was deeply wrong with my code.
                </p>

                <p className="entry-content">
                I checked everything.
                </p>

                <p className="entry-content">
                The logic, the brackets, the variables...
                </p>
                <p className="entry-content">
                Turns out I forgot a semicolon.
                </p>

            </div>

            <div className="story-doodle">

        <img
        src={doodleGirl}
        alt="doodle"
        className="doodle"
        />

        <div className="speech-bubble">
        why am i like this
        </div>

    </div>

    </div>

          <div className="margin-note">
            never doing this again
          </div>
          <div className="entry-divider">
            ✿ ✿ ✿
            </div>

        </div>

      </div>
    </>
  );
}

export default Diary;