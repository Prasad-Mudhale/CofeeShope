import React from "react";

function Menu({ teaList, cart, addToCart, removeFromCart }) {
  
  // Dynamic Helper to render unique icons depending on the item description
  const getProductIcon = (type = "") => {
    const name = type.toLowerCase();
    if (name.includes("green")) return "🍃";
    if (name.includes("herbal") || name.includes("lemon")) return "🍋";
    if (name.includes("iced") || name.includes("cold")) return "🥤";
    if (name.includes("coffee") || name.includes("latte")) return "☕";
    if (name.includes("milk") || name.includes("boba")) return "🧋";
    if (name.includes("masala") || name.includes("chai")) return "🪵";
    return "🫖"; // Premium universal Teapot fallback
  };

  // Billing Math Variables
  const subtotal = cart.reduce((acc, item) => acc + item.teaCost * item.quantity, 0);
  const tax = subtotal * 0.05; // 5% GST
  const grandTotal = subtotal + tax;

  return (
    <div className="menu-page-layout">
      {/* --- MENU CATALOG COLUMN --- */}
      <section className="menu-catalog-section">
        <h2>Our Fresh Menu Catalog</h2>
        <div className="menu-grid">
          {teaList.map((tea) => (
            <div className="menu-card" key={tea.teaId}>
              <div className="card-image-placeholder">
                {/* Dynamically assigned premium food/drink icon */}
                <span className="food-icon">{getProductIcon(tea.teaType)}</span>
              </div>
              <div className="card-details">
                <h3>{tea.teaType}</h3>
                <div className="card-footer-row">
                  <p className="item-price">₹{tea.teaCost}</p>
                  <button className="add-to-cart-btn" onClick={() => addToCart(tea)}>
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- LIVE BILLING CALCULATOR SIDEBAR --- */}
      <aside className="cart-sidebar">
        <h2>Your Order Basket</h2>
        {cart.length === 0 ? (
          <p className="empty-cart-text">Your cart is empty.</p>
        ) : (
          <div className="cart-items-wrapper">
            {/* List of Ordered Items */}
            {cart.map((item) => (
              <div className="cart-item-row" key={item.teaId}>
                <div>
                  <h4>{item.teaType}</h4>
                  <p>₹{item.teaCost} &times; {item.quantity}</p>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ fontWeight: "600", fontSize: "14px" }}>
                    Status: Verified
                  </span>
                  <button className="remove-item-btn" onClick={() => removeFromCart(item.teaId)}>
                    &times;
                  </button>
                </div>
              </div>
            ))}

            {/* Complete Itemized Billing Summary Dashboard */}
            <div className="cart-summary" style={{ marginTop: "20px", paddingTop: "15px" }}>
              <div className="summary-row" style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px", fontSize: "14px" }}>
                <span>Subtotal:</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="summary-row" style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px", fontSize: "14px", color: "var(--text-muted)" }}>
                <span>GST & Service Charge (5%):</span>
                <span>₹{tax.toFixed(2)}</span>
              </div>
              <hr style={{ border: "0", borderTop: "1px dashed var(--border-color)", marginBottom: "15px" }} />
              <div className="summary-row" style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
                <h3 style={{ fontSize: "18px", fontWeight: "700" }}>Grand Total:</h3>
                <h3 style={{ fontSize: "18px", fontWeight: "700", color: "var(--accent-color)" }}>₹{grandTotal.toFixed(2)}</h3>
              </div>
              
              <button className="checkout-btn" onClick={() => alert(`Billing Confirmed! Total Paid: ₹${grandTotal.toFixed(2)}`)}>
                Place Order Request
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}

export default Menu;