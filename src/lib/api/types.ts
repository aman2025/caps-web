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
}

export interface ProductListData {
  list: Product[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}
