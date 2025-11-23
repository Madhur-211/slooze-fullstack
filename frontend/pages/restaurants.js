// pages/index.js
import useSWR from "swr";
import Link from "next/link";
import { api } from "../lib/api";
import { useUser } from "../lib/useUser";

export default function Home() {
  const { data, error } = useSWR("/restaurants", (url) => api(url));
  const { user } = useUser();

  if (error) return <div>Error loading restaurants</div>;
  if (!data) return <div>Loading...</div>;

  return (
    <div style={{ padding: 20 }}>
      <header style={{ display: "flex", justifyContent: "space-between" }}>
        <h1>Restaurants</h1>
        <div>
          {user ? (
            `Hi, ${user.name} (${user.role})`
          ) : (
            <Link href="/login">Login</Link>
          )}
        </div>
      </header>

      <ul>
        {data.map((r) => (
          <li key={r.id}>
            <strong>{r.name}</strong> — {r.country}
            <Link href={`/restaurants/${r.id}`}>View menu</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
