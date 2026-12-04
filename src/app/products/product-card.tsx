import Link from "next/link";
import type { Product } from "@/lib/api/types";

export function ProductCard({
  product,
  index,
}: {
  product: Product;
  index: number;
}) {
  return (
    <li>
      <Link
        href={`/products/${product.slug}`}
        className="group flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-6 transition-colors hover:border-stone-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
      >
        <span className="font-mono text-xs text-stone-400">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h2 className="mt-3 font-serif text-2xl leading-snug text-stone-900">
          {product.name}
        </h2>
        <p className="mt-3 text-sm leading-6 text-stone-600">
          {product.description}
        </p>
        <span className="mt-6 font-mono text-xs text-stone-400 transition-colors group-hover:text-stone-900">
          View detail →
        </span>
      </Link>
    </li>
  );
}
