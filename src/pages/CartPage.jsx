import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/useCart";

export default function CartPage() {
  const {
    items,
    grandTotal,
    increaseQty,
    decreaseQty,
    removeFromCart,
    clearCart,
  } = useCart();
  const [checkedOut, setCheckedOut] = useState(false);

  if (items.length === 0) {
    return (
      <main className="container page">
        <div className="status-box">
          <h1>{checkedOut ? "Order Placed (Demo)" : "Your Cart is Empty"}</h1>
          <p>
            {checkedOut
              ? "Thank you for testing the storefront checkout flow."
              : "Looks like you haven’t added any products yet."}
          </p>
          <Link to="/" className="btn btn-primary">
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="container page">
      <h1>Shopping Cart</h1>

      <div className="cart-layout">
        <div className="cart-items">
          {items.map((item) => (
            <div key={item.id} className="cart-row">
              <img src={item.image} alt={item.title} className="cart-thumb" />
              <div className="cart-item-info">
                <Link to={`/product/${item.id}`} className="cart-title">
                  {item.title}
                </Link>
                <p className="muted">${item.price.toFixed(2)} each</p>
                <div className="qty-controls">
                  <button
                    type="button"
                    className="btn-icon"
                    onClick={() => decreaseQty(item.id)}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span>{item.qty}</span>
                  <button
                    type="button"
                    className="btn-icon"
                    onClick={() => increaseQty(item.id)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                  <button
                    type="button"
                    className="btn-link danger"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
              <strong className="item-total">
                ${(item.price * item.qty).toFixed(2)}
              </strong>
            </div>
          ))}
        </div>

        <aside className="cart-summary">
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Grand Total</span>
            <strong>${grandTotal.toFixed(2)}</strong>
          </div>
          <button
            type="button"
            className="btn btn-primary full-width"
            onClick={() => {
              clearCart();
              setCheckedOut(true);
            }}
          >
            Checkout
          </button>
        </aside>
      </div>
    </main>
  );
}
