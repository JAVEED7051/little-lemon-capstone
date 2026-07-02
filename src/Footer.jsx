import "./Footer.css";
import footerLogo from "./logo_footer.png";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-logo">
       <img
  src={footerLogo}
  alt="Footer Logo"
  style={{
    width: "180px",
    height: "auto",
    backgroundColor: "white",
    padding: "10px",
    border: "2px solid red"
  }}
/>
      </div>

      <div className="footer-column">
        <h3>Navigation</h3>
        <p>Home</p>
        <p>About</p>
        <p>Menu</p>
        <p>Reservations</p>
      </div>

      <div className="footer-column">
        <h3>Contact</h3>
        <p>Chicago</p>
        <p>+1 1234567890</p>
        <p>littlelemon@email.com</p>
      </div>

      <div className="footer-column">
        <h3>Social Media</h3>
        <p>Facebook</p>
        <p>Instagram</p>
        <p>Twitter</p>
      </div>
    </footer>
  );
}

export default Footer;