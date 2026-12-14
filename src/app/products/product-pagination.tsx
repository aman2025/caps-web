import Link from "next/link";
import type { Pagination } from "@/lib/api/types";
import { buildPageItems } from "@/lib/pagination";

const linkClass = "px-2 py-1 text-stone-400 hover:bg-stone-900 hover:text-stone-100";
const currentClass = "bg-stone-800 px-2 py-1 text-stone-100";
const disabledClass = "px-2 py-1 text-stone-600";

export function ProductPagination({
  pagination,
}: {
  pagination: Pagination;
}) {
  const { page, pageSize, total, totalPages } = pagination;

  const from = (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);

  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-sm">
      {total > 0 ? (
        <p className="text-stone-500">
          Showing {from}–{to} of {total}
        </p>
      ) : (
        <span />
      )}

      {totalPages > 1 ? (
        <nav className="flex items-center gap-1" aria-label="Pagination">
          {page > 1 ? (
            <Link
              href={`/products?page=${page - 1}`}
              scroll={false}
              className={linkClass}
            >
              ‹ Prev
            </Link>
          ) : (
            <span className={disabledClass}>‹ Prev</span>
          )}

          {buildPageItems(page, totalPages).map((item, index) =>
            item === "gap" ? (
              <span key={`gap-${index}`} className="px-1 text-stone-600">
                …
              </span>
            ) : item === page ? (
              <span key={item} aria-current="page" className={currentClass}>
                {item}
              </span>
            ) : (
              <Link
                key={item}
                href={`/products?page=${item}`}
                scroll={false}
                className={linkClass}
              >
                {item}
              </Link>
            ),
          )}

          {page < totalPages ? (
            <Link
              href={`/products?page=${page + 1}`}
              scroll={false}
              className={linkClass}
            >
              Next ›
            </Link>
          ) : (
            <span className={disabledClass}>Next ›</span>
          )}
        </nav>
      ) : null}
    </div>
  );
}
