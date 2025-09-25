import React from "react";

function Header({ cartCount, favoritesCount, onCartClick, onShopClick }) {
  return (
    <header style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
      <h1 style={{ cursor: "pointer" }} onClick={onShopClick}>
        Fashionee
      </h1>
      <nav>
        <button onClick={onShopClick}>Shop</button>
        <button onClick={onCartClick}>Cart ({cartCount})</button>
        <span>❤️ {favoritesCount}</span>
      </nav>
    </header>
  );
}

export default Header;
