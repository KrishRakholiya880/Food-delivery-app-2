import React, { useEffect } from "react";
import "./Header.css";

// AOS
import Aos from "aos";
import "aos/dist/aos.css";

const Header = () => {
  // AOS animation useEffect
  useEffect(() => {
    Aos.init();
  }, []);

  return (
    <div className="header">
      <div className="header-contents">
        <h2 data-aos="zoom-in">Order your favorite food here</h2>
        <p data-aos="zoom-in">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed nesciunt
          nihil, sequi eius laborum qui aliquid. Voluptates animi, expedita,
          labore rem dolores laboriosam fugiat ad eveniet temporibus tempora
          rerum nesciunt.
        </p>
        <button>View Menu</button>
      </div>
    </div>
  );
};

export default Header;
