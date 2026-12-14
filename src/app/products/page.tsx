import Link from "next/link";
import { getProducts } from "@/lib/api/products";
import { parsePage } from "@/lib/pagination";
import { ProductPagination } from "./product-pagination";
import { ProductTable } from "./product-table";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "product list",
  description: "Server-rendered caps catalog powered by Next.js 15 RSC.",
};

// 每页 2 条，方便用现有的 3 条数据验证翻页
const PAGE_SIZE = 2;

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const page = parsePage(params.page);
  const { list, pagination } = await getProducts({ page, pageSize: PAGE_SIZE });
  const renderedAt = new Date().toLocaleTimeString("en-GB", { hour12: false });

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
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

      <div className="mt-8">
        <ProductTable list={list} />
        <ProductPagination pagination={pagination} />
      </div>

      <footer className="mt-12 flex items-center justify-between border-t border-stone-800 pt-6 font-mono text-xs text-stone-500">
        <span>Server-rendered at {renderedAt}</span>
        <span>RSC · SSR</span>
      </footer>
    </div>
  );
}
