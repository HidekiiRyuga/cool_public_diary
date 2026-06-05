import hero from "../assets/hero.png";
import "../App.css";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Home() {
    const navigate = useNavigate();
  return (
    <>
      <Navbar />


      <div className="container">
        <div className="hero-image">
          <img src={hero} alt="Koala" />
        </div>

        <div className="hero-content">
          <h1 className="logo">
            {"Koala's Diary".split("").map((char, index) => (
              <span key={index} className="letter">
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </h1>

          <p className="subtitle">
            The world as seen by Koala.
          </p>
            <button
            onClick={() => navigate("/diary")}
            >
            Open Diary
            </button>
        </div>
      </div>
    </>
  );
}

export default Home;