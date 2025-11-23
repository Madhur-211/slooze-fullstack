export default function Layout({ children }) {
  return (
    <div style={{ padding: 20 }}>
      <header style={{ marginBottom: 20 }}>
        <a href="/">Home</a> | <a href="/cart">Cart</a> |{" "}
        <a href="/orders/1">Order</a>
      </header>

      <main>{children}</main>
    </div>
  );
}
