import React from "react";
import data from "./data/products.json";

function Showcase({ products, favorites, onAddToCart, onToggleFavorite }) {
  return (
    <section style={{ display: "flex", flexWrap: "wrap" }}>
      {products.map((p) => (
        <ProductCard
          key={p.id}
          product={p}
          isFavorite={favorites.includes(p.id)}
          onAddToCart={onAddToCart}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </section>
  );
}

export default Showcase;
