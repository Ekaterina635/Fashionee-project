import React from "react";

function ContentBlock({ page, onChangePage }) {
  return (
    <section style={{ background: "#f5f5f5", padding: "20px" }}>
      <h2
        style={{ cursor: "pointer" }}
        onClick={() => onChangePage("shop")}
      >
        {page === "shop" ? "Shop" : "Cart"}
      </h2>
    </section>
  );
}

export default ContentBlock;
