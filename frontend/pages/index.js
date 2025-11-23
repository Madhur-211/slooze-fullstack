// pages/index.js
import Link from "next/link";
import { useUser } from "../lib/useUser";

export default function HomePage() {
  const { user } = useUser();

  function logout() {
    localStorage.removeItem("token"); // or remove cookie if you stored in cookie
    window.location.href = "/login"; // redirect to login
  }

  return (
    <div style={{ padding: 40 }}>
      <h1>🍽 Slooze Food Ordering</h1>

      <p style={{ marginTop: 10, fontSize: 18 }}>
        Welcome to the demo food ordering system.
      </p>

      <div style={{ marginTop: 20, marginBottom: 30 }}>
        {user ? (
          <>
            <p>
              Logged in as <strong>{user.name}</strong> ({user.role})
            </p>
            <button
              onClick={() => {
                localStorage.removeItem("token");
                window.location.href = "/login";
              }}
              style={{
                marginTop: 10,
                padding: "8px 16px",
                fontSize: 16,
                cursor: "pointer",
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <p>
            <Link href="/login">Login</Link> to continue
          </p>
        )}
      </div>

      <hr />

      <h2 style={{ marginTop: 30 }}>📌 Navigation</h2>

      <ul style={{ fontSize: 18, lineHeight: "2rem" }}>
        <li>
          <Link href="/restaurants">Browse Restaurants</Link>
        </li>
        <li>
          <Link href="/cart">View Cart</Link>
        </li>
        <li>
          <Link href="/orders">My Orders</Link>
        </li>
        <li>
          <Link href="/login">Login</Link>
        </li>
      </ul>

      <hr />

      <h2 style={{ marginTop: 30 }}>ℹ About</h2>
      <p>This is a simple full-stack food ordering app with:</p>

      <ul>
        <li>NestJS backend (Auth, Orders, Restaurants, Users)</li>
        <li>Next.js (Pages Router) frontend</li>
        <li>JWT authentication</li>
        <li>Role-based access (member, manager, admin)</li>
      </ul>
    </div>
  );
}
