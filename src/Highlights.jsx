import "./Highlights.css";
import salad from "./green salad.jpg";

function Highlights() {
  return (
    <section className="highlights-section">
      <div className="highlights-header">
        <h2>This week's specials!</h2>
        <button className="online-menu-btn">Online Menu</button>
      </div>

      <div className="highlights-cards">

        <div className="food-card">
          <img src={salad} alt="Greek Salad" className="food-image" />

          <div className="food-content">
            <div className="food-header">
              <h3>Greek Salad</h3>
              <span>$12.99</span>
            </div>

            <p>
              Fresh vegetables, feta cheese, olives and our
              signature Mediterranean dressing.
            </p>

            <h4>Order a Delivery 🛒</h4>
          </div>
        </div>

        <div className="food-card">
          <img src={salad} alt="Bruschetta" className="food-image" />

          <div className="food-content">
            <div className="food-header">
              <h3>Bruschetta</h3>
              <span>$7.99</span>
            </div>

            <p>
              Grilled bread with garlic, tomatoes and olive oil.
            </p>

            <h4>Order a Delivery 🛒</h4>
          </div>
        </div>

        <div className="food-card">
          <img src={salad} alt="Lemon Dessert" className="food-image" />

          <div className="food-content">
            <div className="food-header">
              <h3>Lemon Dessert</h3>
              <span>$6.50</span>
            </div>

            <p>
              Homemade lemon cake served with fresh cream.
            </p>

            <h4>Order a Delivery 🛒</h4>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Highlights;