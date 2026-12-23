import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { useCart } from "../context/useCart";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadProduct() {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(`https://fakestoreapi.com/products/${id}`, {
          signal: controller.signal,
        });
        if (!res.ok) {
          throw new Error("Product not found.");
        }
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Failed to load product details.");
        }
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
    return () => controller.abort();
  }, [id]);

  return (
    <main className="container page">
      <Link to="/" className="back-link">
        ← Back to Products
      </Link>

      {loading && <Loader label="Loading product details..." />}
      {!loading && error && <ErrorMessage message={error} />}

      {!loading && !error && product && (
        <section className="details-layout">
          <div className="details-img-box">
            <img src={product.image} alt={product.title} />
          </div>

          <div className="details-info">
            <span className="category-tag">{product.category}</span>
            <h1>{product.title}</h1>
            <p className="rating">
              ★ {product.rating?.rate ?? "—"} ({product.rating?.count ?? 0} reviews)
            </p>
            <p className="details-price">${Number(product.price).toFixed(2)}</p>
            <p className="details-desc">{product.description}</p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>
          </div>
        </section>
      )}
    </main>
  );
}
