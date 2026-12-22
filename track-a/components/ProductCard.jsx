"use client";

import Button from "./Button";

export default function ProductCard({
  title = "Mechanical Keyboard",
  category = "Hardware",
  price = "$129",
  description = "Compact 75% wireless keyboard with hot-swappable tactile switches.",
  inStock = true,
  badge = "",
  onAddToCart
}) {
  return (
    <article className="product-card">
      <div className="product-card__top">
        <span className="product-card__category">{category}</span>
        {badge && <span className="product-card__badge">{badge}</span>}
      </div>

      <h3 className="product-card__title">{title}</h3>
      <p className="product-card__desc">{description}</p>

      <div className="product-card__footer">
        <span className="product-card__price">{price}</span>
        <Button
          label={inStock ? "Add to Cart" : "Out of Stock"}
          variant={inStock ? "primary" : "secondary"}
          size="sm"
          disabled={!inStock}
          onClick={onAddToCart}
        />
      </div>
    </article>
  );
}
