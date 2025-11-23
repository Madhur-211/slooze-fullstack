// pages/_app.js
import { useEffect } from "react";
import { api } from "../lib/api";

function MyApp({ Component, pageProps }) {
  // you may want to fetch /auth/me here to populate global user context
  return <Component {...pageProps} />;
}

export default MyApp;
