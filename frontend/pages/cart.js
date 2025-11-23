import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { api } from "../lib/api";

export default function Cart() {
  const [cart, setCart] = useState({});
  const [restaurantId, setRestaurantId] = useState(null);

  // Load cart on page open
  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    const savedRestaurant = localStorage.getItem("restaurantId");

    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedRestaurant) setRestaurantId(Number(savedRestaurant));
  }, []);

  // Remove an item
  function removeItem(itemId) {
    const updated = { ...cart };
    delete updated[itemId];

    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  }

  // Create order from cart
  const createOrder = async () => {
    if (!cart || Object.keys(cart).length === 0) {
      alert("Cart is empty!");
      return;
    }

    if (!restaurantId) {
      alert("Restaurant info missing!");
      return;
    }

    const items = Object.values(cart).map((c) => ({
      itemId: c.item.id,
      qty: c.qty,
    }));

    try {
      await api("/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          restaurantId,
          items,
        }),
      });

      alert("Order created!");
      setCart({});
      localStorage.removeItem("cart");
    } catch (err) {
      console.log(err);
      alert("Failed to create order");
    }
  };

  return (
    <Layout>
      <h1>Your Cart</h1>

      {Object.keys(cart).length === 0 && <p>No items added yet.</p>}

      {Object.values(cart).map((c) => (
        <div
          key={c.item.id}
          style={{ border: "1px solid #ddd", margin: 10, padding: 10 }}
        >
          <p>
            {c.item.name} × {c.qty}
          </p>
          <button onClick={() => removeItem(c.item.id)}>Remove</button>
        </div>
      ))}

      <button
        onClick={createOrder}
        style={{
          marginTop: 20,
          padding: "10px 20px",
          fontSize: 16,
          fontWeight: "bold",
        }}
      >
        Create Order
      </button>
    </Layout>
  );
}
