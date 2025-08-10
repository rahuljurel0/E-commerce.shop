import AOS from "aos";
import { FaShopify } from "react-icons/fa";
import { MdMenu } from "react-icons/md";
import "aos/dist/aos.css";
import "../css/Header.css";

import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [orderPopUp, setOrderPopUp] = useState(false);
  const [menuActive, setMenuActive] = useState(false);

  const handleOrderPopUp = () => {
    setOrderPopUp(!orderPopUp);
  };

  const handleMenu = () => {
    setMenuActive(!menuActive); 
  };

  useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 800,
      easing: "ease-in-out",
      delay: 100,
    });
    AOS.refresh();
  }, []); 

  return (
    <header>
      <div className="container flex space-between align-center">
        <div className="logo flex align-center">
          <FaShopify className="shop-icon" /> <span>shopMe</span>
        </div>
        <nav>
          <ul className="flex">
            <li>
              <Link to="/">home</Link>
            </li>
            <li>
              <Link to="/about">about</Link>
            </li>
            <li>
              <Link to="/services">services</Link>
            </li>
            <li>
              <Link to="/blog">blog</Link>
            </li>
            <li>
              <Link to="/contact">contact</Link>
            </li>
            <li>
              <Link onClick={handleMenu} className="menu-btn">
                <MdMenu className={menuActive ? "menu-active" : "menu-bar"} />
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
