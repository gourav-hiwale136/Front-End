import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../../App.css";
const Navbar = ({ children }) => {
  return (
    <div>
      <nav>
        <ul>
          <li>
            <Link to="/">
              <img src="https://www.malgotechnologies.com/_next/static/media/images/header-logo.svg" alt="logo"/>
            </Link>
          </li>
        </ul>
        <ul>
          <li>
            <button className="btn-1">
              <Link to="/login">Login</Link>
            </button>{" "}
          </li>
          <li>
            <button className="btn-2">
              <Link to="/signup">Signup</Link>
            </button>
          </li>
        </ul>
      </nav>
      <main>{children}</main>
    </div>
  );
};

export default Navbar;
