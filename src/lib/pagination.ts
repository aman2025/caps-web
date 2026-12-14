export type PageItem = number | "gap";

/** 把 URL 里的 page 参数转成正整数，非法值一律回落到第 1 页。 */
export function parsePage(raw: string | string[] | undefined): number {
  const value = Array.isArray(raw) ? raw[0] : raw;
  const n = Number(value);
  return Number.isInteger(n) && n >= 1 ? n : 1;
}

/**
 * 生成要显示的页码列表。页数不多时全部列出，页数多时
 * 取当前页前后各两页，并保留首页与末页，中间用 "gap" 占位。
 */
export function buildPageItems(current: number, totalPages: number): PageItem[] {
  if (totalPages <= 1) return [];
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages = new Set<number>([1, totalPages]);
  for (let offset = 1; offset <= 2; offset++) {
    pages.add(current - offset);
    pages.add(current + offset);
  }

  const sorted = [...pages]
    .filter((page) => page >= 1 && page <= totalPages)
    .sort((a, b) => a - b);

  const items: PageItem[] = [];
  let previous = 0;
  for (const page of sorted) {
    if (previous && page - previous > 1) items.push("gap");
    items.push(page);
    previous = page;
  }
  return items;
}
