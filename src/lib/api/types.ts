export interface ApiEnvelope<T> {
  code: number;
  message: string;
  data: T;
}

export interface Product {
  id: number;
  slug: string;
  name: string;
  description: string;
  createdAt: string;
}

export interface Pagination {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface ProductListData {
  list: Product[];
  pagination: Pagination;
}
