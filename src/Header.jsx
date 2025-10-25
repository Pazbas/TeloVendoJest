import React from "react";

const Header = ({ title, color }) => {
  return (
    <header style={{ backgroundColor: color, padding: "10px", color: "#fff" }}>
      <h1>{title}</h1>
    </header>
  );
};

export default Header;
