import { useRouter } from "next/router";
import useSWR from "swr";

const fetcher = (url) => fetch(url).then((r) => r.json());

export default function OrderDetails() {
  const router = useRouter();
  const { id } = router.query;

  const { data, error } = useSWR(
    id ? `http://localhost:4000/orders/${id}` : null,
    fetcher
  );

  if (error) return <div>Failed to load order</div>;
  if (!data) return <div>Loading...</div>;

  return (
    <div>
      <h1>Order #{data.id}</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
