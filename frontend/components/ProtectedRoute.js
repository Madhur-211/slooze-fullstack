// components/ProtectedRoute.js
import { useEffect } from "react";
import { useUser } from "../lib/useUser";
import Router from "next/router";

export default function ProtectedRoute({ children, redirectTo = "/login" }) {
  const { user, loading } = useUser();

  useEffect(() => {
    if (!loading && !user) {
      Router.push(redirectTo);
    }
  }, [user, loading]);

  if (loading || !user) return <div>Loading...</div>;
  return children;
}
