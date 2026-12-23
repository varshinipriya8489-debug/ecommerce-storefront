import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className="card">
      <Link to={`/product/${product.id}`} className="card-img-wrap">
        <img src={product.image} alt={product.title} loading="lazy" />
      </Link>

      <div className="card-body">
        <span className="category-tag">{product.category}</span>
        <Link to={`/product/${product.id}`} className="card-title">
          {product.title}
        </Link>

        <div className="card-meta">
          <strong className="price">${Number(product.price).toFixed(2)}</strong>
          <span className="rating">
            ★ {product.rating?.rate ?? "—"} ({product.rating?.count ?? 0})
          </span>
        </div>

        <button
          type="button"
          className="btn btn-primary"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
}
