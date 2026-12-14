import { cache } from "react";
import { apiGet } from "./client";
import type { ProductListData } from "./types";

export interface GetProductsParams {
  page: number;
  pageSize: number;
}

// React cache：同一次请求内去重（未来 generateMetadata 等复用时不重复请求）
export const getProducts = cache(
  async ({ page, pageSize }: GetProductsParams): Promise<ProductListData> => {
    const data = await apiGet<ProductListData>("/products", {
      params: { page, pageSize },
    });

    // 接口对越界页码返回空列表（pagination.page 仍是请求值），这里收敛到最后一页
    const { page: currentPage, totalPages } = data.pagination;
    if (totalPages > 0 && currentPage > totalPages) {
      return apiGet<ProductListData>("/products", {
        params: { page: totalPages, pageSize },
      });
    }

    return data;
  },
);
