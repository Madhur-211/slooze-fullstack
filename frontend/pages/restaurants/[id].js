// pages/restaurants/[id].js
import { useState, useEffect } from "react";
import useSWR from "swr";
import { api } from "../../lib/api";
import { useRouter } from "next/router";

export default function RestaurantMenu() {
  const router = useRouter();
  const { id } = router.query;

  const { data: restaurant, error } = useSWR(
    id ? `/restaurants/${id}` : null,
    (url) => api(url)
  );

  const [cart, setCart] = useState({});

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
    localStorage.setItem("restaurantId", id);
  }, [cart]);

  const increment = (item) => {
    setCart((prev) => ({
      ...prev,
      [item.id]: {
        item,
        qty: prev[item.id] ? prev[item.id].qty + 1 : 1,
      },
    }));
  };

  const decrement = (item) => {
    setCart((prev) => {
      if (!prev[item.id]) return prev;

      const newQty = prev[item.id].qty - 1;

      if (newQty <= 0) {
        const updated = { ...prev };
        delete updated[item.id];
        return updated;
      }

      return {
        ...prev,
        [item.id]: { item, qty: newQty },
      };
    });
  };

  if (error) return <div>Error loading</div>;
  if (!restaurant) return <div>Loading…</div>;

  return (
    <div style={{ padding: 20 }}>
      <h1>{restaurant.name} – Menu</h1>

      {!restaurant.menuItems || restaurant.menuItems.length === 0 ? (
        <p>No menu items available</p>
      ) : (
        restaurant.menuItems.map((item) => {
          const cartItem = cart[item.id];

          return (
            <div
              key={item.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 12,
                padding: 10,
                border: "1px solid #ccc",
                borderRadius: 6,
              }}
            >
              <div>
                <strong>{item.name}</strong> — ₹{item.price}
              </div>

              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                {/* + button */}
                <button onClick={() => increment(item)}>+</button>

                {/* show - only if qty > 0 */}
                {cartItem && (
                  <>
                    <span>{cartItem.qty}</span>
                    <button onClick={() => decrement(item)}>-</button>
                  </>
                )}
              </div>
            </div>
          );
        })
      )}

      {/* cart summary */}
      <h2>Cart</h2>
      {Object.keys(cart).length === 0 ? (
        <p>No items yet</p>
      ) : (
        <ul>
          {Object.values(cart).map((c) => (
            <li key={c.item.id}>
              {c.item.name} × {c.qty}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
