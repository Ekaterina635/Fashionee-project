import React from "react";

function Cart({ items, onRemove }) {
  return (
    <section>
      <h2>Корзина</h2>
      {items.length === 0 && <p>Корзина пуста</p>}
      {items.map((item) => (
        <div key={item.id} style={{ borderBottom: "1px solid #ccc", margin: "5px 0" }}>
          <h3>{item.name}</h3>
          <p>Количество: {item.qty}</p>
          <button onClick={() => onRemove(item.id)}>Удалить</button>
        </div>
      ))}
    </section>
  );
}

export default Cart;
