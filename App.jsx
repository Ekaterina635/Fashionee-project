import React, { useState } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import ContentBlock from "./components/ContentBlock.jsx";
import Showcase from "./components/Showcase.jsx";
import Cart from "./components/Cart.jsx";
import productsData from "./components/data/products.json";

function App() {
  const [currentPage, setCurrentPage] = useState("shop");
  const [cartItems, setCartItems] = useState([]);
  const [favorites, setFavorites] = useState([]);

  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const found = prev.find((item) => item.id === product.id);
      if (found) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const handleRemoveFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleToggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id]
    );
  };

  return (
    <div>
      <Header
        cartCount={cartItems.reduce((acc, item) => acc + item.qty, 0)}
        favoritesCount={favorites.length}
        onCartClick={() => setCurrentPage("cart")}
        onShopClick={() => setCurrentPage("shop")}
      />

      <ContentBlock
        page={currentPage}
        onChangePage={(page) => setCurrentPage(page)}
      />

      {currentPage === "shop" && (
        <Showcase
          products={productsData}
          favorites={favorites}
          onAddToCart={handleAddToCart}
          onToggleFavorite={handleToggleFavorite}
        />
      )}

      {currentPage === "cart" && (
        <Cart items={cartItems} onRemove={handleRemoveFromCart} />
      )}

      <Footer />
    </div>
  );
}

export default App;