import React, { useState } from "react";
import "./LoginPopup.css";
import { assets } from "../../assets/assets";

const LoginPopup = ({ setShowLogin }) => {
  const [currentState, setCurrentState] = useState("Log In");
  return (
    <div data-aos="fade-in" className="login-popup">
      <form className="login-container">
        <div className="login-title">
          <h2>{currentState}</h2>
          <img
            src={assets.cross_icon}
            alt="cross-icon"
            onClick={() => setShowLogin(false)}
          />
        </div>
        <div className="login-inputs">
          {currentState === "Log In" ? (
            <></>
          ) : (
            <div>
              <label htmlFor="name">Name: </label>
              <br />
              <input type="text" id="name" placeholder="Your Name" required />
            </div>
          )}
          <div>
            <label htmlFor="email">Email: </label> <br />
            <input type="email" id="email" placeholder="Your Email" required />
          </div>
          <div>
            <label htmlFor="password">Password: </label> <br />
            <input
              type="password"
              id="password"
              placeholder="Apply Password"
              required
            />
          </div>
        </div>
        <button>
          {currentState === "Sign Up" ? "Create Account" : "Log In"}
        </button>
        <div className="login-condition">
          <input type="checkbox" required />
          <p>By continiing, i agree to the terms of use & privacy policy.</p>
        </div>
        {currentState === "Log In" ? (
          <p>
            Create a new account?{" "}
            <span onClick={() => setCurrentState("Sign Up")}>Click here</span>
          </p>
        ) : (
          <p>
            Already have an account?{" "}
            <span onClick={() => setCurrentState("Log In")}>Login here</span>
          </p>
        )}
      </form>
    </div>
  );
};

export default LoginPopup;
