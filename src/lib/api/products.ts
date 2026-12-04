import { cache } from "react";
import { apiGet } from "./client";
import type { ProductListData } from "./types";

// React cache：同一次请求内去重（未来 generateMetadata 等复用时不重复请求）
export const getProducts = cache(() => apiGet<ProductListData>("/products"));
