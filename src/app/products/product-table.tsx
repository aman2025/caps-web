import Link from "next/link";
import type { Product } from "@/lib/api/types";

// 锁 UTC，否则日期会随服务器时区前后飘一天
const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const thClass =
  "py-2 pr-4 font-mono text-xs uppercase tracking-wider text-stone-500";

export function ProductTable({ list }: { list: Product[] }) {
  if (list.length === 0) {
    return <p className="py-12 text-sm text-stone-400">No products found.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-stone-800">
            <th className={`${thClass} text-right`}>ID</th>
            <th className={thClass}>Name</th>
            <th className={`${thClass} hidden md:table-cell`}>Slug</th>
            <th className={thClass}>Description</th>
            <th className={`${thClass} hidden sm:table-cell`}>Created</th>
          </tr>
        </thead>
        <tbody>
          {list.map((product) => (
            <tr key={product.id} className="border-b border-stone-800/60">
              <td className="py-3 pr-4 align-top text-right tabular-nums text-stone-500">
                {product.id}
              </td>
              <td className="py-3 pr-4 align-top">
                <Link
                  href={`/products/${product.slug}`}
                  className="text-stone-100 hover:underline"
                >
                  {product.name}
                </Link>
              </td>
              <td className="hidden py-3 pr-4 align-top font-mono text-xs text-stone-500 md:table-cell">
                {product.slug}
              </td>
              <td className="max-w-[30rem] py-3 pr-4 align-top text-stone-400">
                {product.description}
              </td>
              <td className="hidden py-3 align-top text-stone-500 sm:table-cell">
                {dateFormatter.format(new Date(product.createdAt))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
