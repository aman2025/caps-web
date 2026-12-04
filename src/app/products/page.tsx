import Link from "next/link";
import { getProducts } from "@/lib/api/products";
import { ProductCard } from "./product-card";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "product list",
  description: "Server-rendered caps catalog powered by Next.js 15 RSC.",
};

export default async function ProductsPage() {
  const { list, pagination } = await getProducts();
  const renderedAt = new Date().toLocaleTimeString("en-GB", { hour12: false });

  return (
    <div className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
      <header className="border-b border-stone-800 pb-8">
        <div className="flex items-center justify-between gap-4">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-stone-500">
            Wholesale Catalog
          </p>
          <Link
            href="/"
            className="text-sm text-stone-400 transition-colors hover:text-stone-100"
          >
            ← Home
          </Link>
        </div>
        <h1 className="mt-6 font-serif text-3xl tracking-tight text-stone-100 sm:text-4xl">
          Caps
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-6 text-stone-400">
          {pagination.total} products, fetched and rendered on the server with
          Next.js 15 RSC.
        </p>
      </header>

      {list.length === 0 ? (
        <p className="py-16 text-sm text-stone-400">No products found.</p>
      ) : (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {list.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
            />
          ))}
        </ul>
      )}

      <footer className="mt-12 flex items-center justify-between border-t border-stone-800 pt-6 font-mono text-xs text-stone-500">
        <span>Server-rendered at {renderedAt}</span>
        <span>RSC · SSR</span>
      </footer>
    </div>
  );
}
