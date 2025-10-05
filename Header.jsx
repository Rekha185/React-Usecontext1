import React from "react";
import { Link } from "react-router-dom";
function Header() {
  return (
    <div className="header-container">
    <header>
        <nav>
          <Link to="/">Home</Link> |
          <Link to="/courses">Courses</Link>
        </nav>
        </header>
        </div>
  );
}

export default Header;
