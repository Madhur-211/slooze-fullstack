// pages/orders.js
import useSWR from "swr";
import { api } from "../lib/api";
import { useUser } from "../lib/useUser";

export default function Orders() {
  const { user } = useUser();
  const { data, mutate } = useSWR("/orders", (url) => api(url));

  if (!data) return <div>Loading...</div>;

  async function checkout(id) {
    await api(`/orders/${id}/checkout`, { method: "POST" });
    mutate();
  }

  async function cancel(id) {
    await api(`/orders/${id}/cancel`, { method: "POST" });
    mutate();
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Orders</h1>
      <ul>
        {data.map((o) => (
          <li key={o.id}>
            Order #{o.id} — {o.status} — ${o.total}
            {(user?.role === "ADMIN" || user?.role === "MANAGER") && (
              <>
                <button
                  onClick={() => checkout(o.id)}
                  style={{ marginLeft: 8 }}
                >
                  Checkout
                </button>
                <button onClick={() => cancel(o.id)} style={{ marginLeft: 8 }}>
                  Cancel
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
