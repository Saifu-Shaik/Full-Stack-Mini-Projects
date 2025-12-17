import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header>
      <h1>Guvi Library</h1>
      <nav>
        <Link to="/">Home</Link> | <Link to="/search">Search</Link> | <Link to="/add-book">Add Book</Link>
      </nav>
    </header>
  );
};

export default Header;
