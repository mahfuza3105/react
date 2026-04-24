import { Link } from "react-router-dom";
import Logo from "./navbar/logo";
import "./styles/navbar.css";

const Navbar = () => {
  return (
    <nav className="nav">
      <div className="nav-left">
        <Link to="/" className="logo">
          <Logo />
        </Link>

        <div className="nav-links">
          <Link to="/about">About</Link>
          <Link to="/products">Products</Link>
          <Link to="/recipes">Recipes</Link>
        </div>
      </div>

      <button className="nav-btn" type="button">
        Contact
      </button>
    </nav>
  );
};



export default Navbar;