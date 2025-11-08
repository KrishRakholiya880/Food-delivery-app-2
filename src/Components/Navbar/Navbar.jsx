import React, { useContext, useState } from "react";
// CSS
import "./Navbar.css";
// Assets
import { assets } from "../../assets/assets";
import { Link } from "react-router-dom";
import { StoreContext } from "../../Context/StoreContext";

const Navbar = ({ setShowLogin }) => {
  const [isActive, setIsActive] = useState("home");
  const { cartTotal } = useContext(StoreContext);
  return (
    <div className="navbar">
      <a href="/">
        <img src={assets.logo} alt="logo" className="logo" />
      </a>
      <ul className="navbar-menu">
        <li>
          <a
            href={"/"}
            onClick={() => setIsActive("home")}
            className={`${isActive === "home" ? "active" : ""}`}>
            Home
          </a>
        </li>
        <li>
          <a
            href={"#explore-menu"}
            onClick={() => setIsActive("menu")}
            className={`${isActive === "menu" ? "active" : ""}`}>
            Menu
          </a>
        </li>
        <li>
          <a
            href={"#app-download"}
            onClick={() => setIsActive("mobile-app")}
            className={`${isActive === "mobile-app" ? "active" : ""}`}>
            Mobile App
          </a>
        </li>
        <li>
          <a
            href={"#footer"}
            onClick={() => setIsActive("contact-us")}
            className={`${isActive === "contact-us" ? "active" : ""}`}>
            Contact us
          </a>
        </li>
      </ul>
      <div className="navbar-right">
        <img src={assets.search_icon} alt="search-icon" />
        <div className="navbar-search-icon">
          <Link to={"/cart"}>
            <img src={assets.basket_icon} alt="bascket-icon" />
          </Link>
          <div className={cartTotal() === 0 ? "" : "dot"}></div>
        </div>
        <button onClick={() => setShowLogin(true)}>Sign In</button>
      </div>
    </div>
  );
};

export default Navbar;
