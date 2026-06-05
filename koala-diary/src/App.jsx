import "./App.css";
import hero from "./assets/hero.png";

function App() {
  return (
    <>
      <nav className="navbar">
        <div className="nav-logo">
          Koala's Diary
        </div>

        <div className="nav-links">
          <a href="#">Diary</a>
          <a href="#">Calendar</a>
          <a href="#">Random Memory</a>
          <a href="#">About</a>
        </div>
      </nav>

      <div className="container">
        <div className="hero-image">
          <img src={hero} alt="Koala" />
        </div>

        <div className="hero-content">
          <h1 className="logo">Koala's Diary</h1>

          <p className="subtitle">
            The world as seen by Koala.
          </p>

          <button>Open Diary</button>
        </div>
      </div>
    </>
  );
}

export default App;