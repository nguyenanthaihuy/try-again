import React, { useState, useMemo } from "react";
import { Minus, Plus, ShoppingBasket, Send } from "lucide-react";

// 👇 Change this to your own email address
const OWNER_EMAIL = "you@example.com";

const CATEGORIES = [
  {
    name: "Produce",
    color: "#4B7B4B",
    items: [
      { id: "apple", name: "Apples", unit: "lb", price: 1.49, emoji: "🍎" },
      { id: "banana", name: "Bananas", unit: "lb", price: 0.59, emoji: "🍌" },
      { id: "avocado", name: "Avocados", unit: "each", price: 1.25, emoji: "🥑" },
      { id: "spinach", name: "Spinach", unit: "bag", price: 2.99, emoji: "🥬" },
      { id: "tomato", name: "Tomatoes", unit: "lb", price: 2.29, emoji: "🍅" },
      { id: "carrot", name: "Carrots", unit: "bag", price: 1.79, emoji: "🥕" },
    ],
  },
  {
    name: "Dairy & Eggs",
    color: "#C98A3B",
    items: [
      { id: "milk", name: "Whole Milk", unit: "gal", price: 3.49, emoji: "🥛" },
      { id: "eggs", name: "Eggs", unit: "dozen", price: 3.99, emoji: "🥚" },
      { id: "butter", name: "Butter", unit: "block", price: 4.29, emoji: "🧈" },
      { id: "cheese", name: "Cheddar Cheese", unit: "block", price: 5.49, emoji: "🧀" },
      { id: "yogurt", name: "Greek Yogurt", unit: "tub", price: 4.99, emoji: "🥣" },
    ],
  },
  {
    name: "Bakery",
    color: "#9E5B3E",
    items: [
      { id: "bread", name: "Sourdough Loaf", unit: "loaf", price: 4.5, emoji: "🍞" },
      { id: "bagel", name: "Bagels", unit: "6-pack", price: 3.75, emoji: "🥯" },
      { id: "croissant", name: "Croissants", unit: "4-pack", price: 5.25, emoji: "🥐" },
    ],
  },
  {
    name: "Pantry",
    color: "#6B5B95",
    items: [
      { id: "pasta", name: "Pasta", unit: "box", price: 1.89, emoji: "🍝" },
      { id: "rice", name: "Jasmine Rice", unit: "bag", price: 6.49, emoji: "🍚" },
      { id: "oliveoil", name: "Olive Oil", unit: "bottle", price: 8.99, emoji: "🫒" },
      { id: "coffee", name: "Coffee Beans", unit: "bag", price: 9.49, emoji: "☕" },
    ],
  },
];

const ALL_ITEMS = CATEGORIES.flatMap((c) => c.items.map((i) => ({ ...i, category: c.name, color: c.color })));

export default function GroceryShop() {
  const [quantities, setQuantities] = useState({});
  const [buyerName, setBuyerName] = useState("");
  const [showNamePrompt, setShowNamePrompt] = useState(false);

  const setQty = (id, delta) => {
    setQuantities((prev) => {
      const next = Math.max(0, (prev[id] || 0) + delta);
      return { ...prev, [id]: next };
    });
  };

  const cartItems = useMemo(
    () => ALL_ITEMS.filter((item) => quantities[item.id] > 0),
    [quantities]
  );

  const total = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * quantities[item.id], 0),
    [cartItems, quantities]
  );

  const itemCount = cartItems.reduce((sum, item) => sum + quantities[item.id], 0);

  const sendOrder = () => {
    const name = buyerName.trim() || "Someone";
    const lines = cartItems.map(
      (item) => `- ${item.name} x${quantities[item.id]} (${item.unit}) — $${(item.price * quantities[item.id]).toFixed(2)}`
    );
    const body = [
      `Order from: ${name}`,
      "",
      ...lines,
      "",
      `Total: $${total.toFixed(2)}`,
    ].join("\n");

    const subject = encodeURIComponent(`Grocery order from ${name}`);
    const encodedBody = encodeURIComponent(body);
    window.location.href = `mailto:${OWNER_EMAIL}?subject=${subject}&body=${encodedBody}`;
  };

  const handleSendClick = () => {
    if (!buyerName.trim()) {
      setShowNamePrompt(true);
      return;
    }
    sendOrder();
  };

  return (
    <div
      style={{
        fontFamily: "'Inter', -apple-system, sans-serif",
        background: "#FBF8F2",
        minHeight: "100%",
        color: "#2A2A24",
        paddingBottom: cartItems.length ? "90px" : "0",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "28px 24px 20px",
          borderBottom: "1px solid #E8E2D4",
          position: "sticky",
          top: 0,
          background: "#FBF8F2",
          zIndex: 5,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <h1
              style={{
                fontFamily: "Georgia, 'Times New Roman', serif",
                fontSize: "28px",
                fontWeight: 700,
                margin: 0,
                letterSpacing: "-0.01em",
                color: "#2A2A24",
              }}
            >
              Market List
            </h1>
            <p style={{ margin: "4px 0 0", fontSize: "13px", color: "#8A8272" }}>
              Pick what you need, set the quantity.
            </p>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              background: "#2A2A24",
              color: "#FBF8F2",
              padding: "8px 14px",
              borderRadius: "999px",
              fontSize: "13px",
              fontWeight: 600,
            }}
          >
            <ShoppingBasket size={15} />
            {itemCount}
          </div>
        </div>
      </div>

      {/* Categories */}
      <div style={{ padding: "8px 24px 24px" }}>
        {CATEGORIES.map((cat) => (
          <div key={cat.name} style={{ marginTop: "28px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
              <span
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: cat.color,
                  display: "inline-block",
                }}
              />
              <h2
                style={{
                  fontSize: "13px",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  fontWeight: 700,
                  color: "#5C5646",
                  margin: 0,
                }}
              >
                {cat.name}
              </h2>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
                gap: "12px",
              }}
            >
              {cat.items.map((item) => {
                const qty = quantities[item.id] || 0;
                const active = qty > 0;
                return (
                  <div
                    key={item.id}
                    style={{
                      background: "#FFFFFF",
                      border: active ? `1.5px solid ${cat.color}` : "1px solid #E8E2D4",
                      borderRadius: "14px",
                      padding: "14px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "10px",
                      boxShadow: active ? "0 2px 10px rgba(0,0,0,0.06)" : "none",
                      transition: "all 0.15s ease",
                    }}
                  >
                    <div style={{ fontSize: "28px", lineHeight: 1 }}>{item.emoji}</div>
                    <div>
                      <div style={{ fontSize: "14px", fontWeight: 600, color: "#2A2A24" }}>{item.name}</div>
                      <div style={{ fontSize: "12px", color: "#9A9282", marginTop: "2px" }}>
                        ${item.price.toFixed(2)} / {item.unit}
                      </div>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginTop: "2px",
                      }}
                    >
                      <button
                        onClick={() => setQty(item.id, -1)}
                        disabled={qty === 0}
                        aria-label={`Decrease ${item.name}`}
                        style={{
                          width: "28px",
                          height: "28px",
                          borderRadius: "8px",
                          border: "1px solid #E8E2D4",
                          background: qty === 0 ? "#F5F1E8" : "#FBF8F2",
                          color: qty === 0 ? "#C9C2B2" : "#2A2A24",
                          cursor: qty === 0 ? "default" : "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Minus size={13} />
                      </button>
                      <span
                        style={{
                          fontSize: "14px",
                          fontWeight: 700,
                          minWidth: "18px",
                          textAlign: "center",
                          color: active ? cat.color : "#2A2A24",
                        }}
                      >
                        {qty}
                      </span>
                      <button
                        onClick={() => setQty(item.id, 1)}
                        aria-label={`Increase ${item.name}`}
                        style={{
                          width: "28px",
                          height: "28px",
                          borderRadius: "8px",
                          border: "none",
                          background: cat.color,
                          color: "#FFF",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Sticky cart summary */}
      {cartItems.length > 0 && (
        <div
          style={{
            position: "fixed",
            bottom: 0,
            left: 0,
            right: 0,
            background: "#2A2A24",
            color: "#FBF8F2",
            padding: "14px 24px",
            boxShadow: "0 -4px 16px rgba(0,0,0,0.15)",
          }}
        >
          {showNamePrompt && (
            <div style={{ marginBottom: "10px" }}>
              <input
                autoFocus
                type="text"
                value={buyerName}
                onChange={(e) => setBuyerName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && buyerName.trim()) sendOrder();
                }}
                placeholder="Your name"
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  padding: "9px 12px",
                  borderRadius: "8px",
                  border: "1px solid #4A4638",
                  background: "#3A362C",
                  color: "#FBF8F2",
                  fontSize: "13px",
                  outline: "none",
                }}
              />
            </div>
          )}

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
            <div>
              <div style={{ fontSize: "13px", color: "#C9C2B2" }}>
                {itemCount} item{itemCount !== 1 ? "s" : ""} selected
              </div>
              <div style={{ fontSize: "18px", fontWeight: 700 }}>${total.toFixed(2)}</div>
            </div>

            <button
              onClick={handleSendClick}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                background: "#FBF8F2",
                color: "#2A2A24",
                border: "none",
                borderRadius: "10px",
                padding: "11px 18px",
                fontSize: "14px",
                fontWeight: 700,
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              <Send size={15} />
              {showNamePrompt && buyerName.trim() ? "Send order" : "Send order"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
