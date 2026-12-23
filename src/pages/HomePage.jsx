import { useEffect, useMemo, useState } from "react";
import FiltersBar from "../components/FiltersBar";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

const BASE_URL = "https://fakestoreapi.com";

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("default");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCategories() {
      try {
        const res = await fetch(`${BASE_URL}/products/categories`, {
          signal: controller.signal,
        });
        if (!res.ok) return;
        const data = await res.json();
        setCategories(Array.isArray(data) ? data : []);
      } catch {
        // Ignore aborted or failed category fetch
      }
    }

    loadCategories();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      setLoading(true);
      setError("");
      try {
        const url =
          selectedCategory === "all"
            ? `${BASE_URL}/products`
            : `${BASE_URL}/products/category/${encodeURIComponent(selectedCategory)}`;
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) {
          throw new Error("Failed to fetch products from server.");
        }
        const data = await res.json();
        setProducts(Array.isArray(data) ? data : []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Unable to load products.");
        }
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
    return () => controller.abort();
  }, [selectedCategory, reloadKey]);

  const visibleProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = q
      ? products.filter((p) => p.title.toLowerCase().includes(q))
      : [...products];

    if (sortOrder === "price-asc") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "price-desc") {
      filtered.sort((a, b) => b.price - a.price);
    }
    return filtered;
  }, [products, searchQuery, sortOrder]);

  return (
    <main className="container page">
      <h1>Storefront</h1>

      <FiltersBar
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        sortOrder={sortOrder}
        onSortChange={setSortOrder}
      />

      {loading && <Loader label="Fetching products..." />}
      {!loading && error && (
        <ErrorMessage
          message={error}
          onRetry={() => setReloadKey((k) => k + 1)}
        />
      )}

      {!loading && !error && visibleProducts.length === 0 && (
        <div className="status-box">
          <p>No products match your search or filter.</p>
        </div>
      )}

      {!loading && !error && visibleProducts.length > 0 && (
        <section className="grid" aria-label="Products list">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
      )}
    </main>
  );
}
