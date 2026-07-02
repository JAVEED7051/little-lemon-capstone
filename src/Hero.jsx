import "./App.css";
import heroImage from "./book.jpg";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-text">
        <h1>Little Lemon</h1>
        <h2>Chicago</h2>

        <p>
          We are a family owned Mediterranean restaurant,
          focused on traditional recipes served with a modern twist.
        </p>

        <button className="reserve-btn">
          Reserve a Table
        </button>
      </div>

      <div className="hero-image">
        <img src={heroImage} alt="Little Lemon Restaurant" />
      </div>

    </section>
  );
}

export default Hero;