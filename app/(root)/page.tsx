import Image from "next/image";
import Link from "next/link";
import ProductCard from "./components/product";

export default function Home() {
  return (
    <main>
    <h1 className="text-2px">
      Hello world
    </h1>
      <Link href="/user">User</Link>
      <ProductCard></ProductCard>
      <h1><Link href="/dashboard">Dashboard</Link></h1>
    </main>
  );
}
