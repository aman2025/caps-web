import axios, { AxiosError, type AxiosRequestConfig } from "axios";
import type { ApiEnvelope } from "./types";

const API_BASE_URL =
  process.env.API_BASE_URL ??
  "https://mockapi.eolink.com/HPKB8CC482b3db494a5e9db11b530faba36cb48bb8b25b4/api";

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
    public readonly code?: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

const client = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10_000,
  headers: { Accept: "application/json" },
});

// 请求拦截器：开发环境打印请求
client.interceptors.request.use((config) => {
  if (process.env.NODE_ENV === "development") {
    console.log(`[api] → ${config.method?.toUpperCase()} ${config.url}`);
  }
  return config;
});

// 响应拦截器：校验业务 code，解包 data，统一错误
client.interceptors.response.use(
  (response) => {
    const envelope = response.data as ApiEnvelope<unknown>;
    if (envelope.code !== 200) {
      throw new ApiError(
        envelope.message || "API request failed",
        response.status,
        envelope.code,
      );
    }
    response.data = envelope.data;
    return response;
  },
  (error: AxiosError<ApiEnvelope<unknown>>) => {
    const envelope = error.response?.data;
    return Promise.reject(
      new ApiError(
        envelope?.message ?? error.message ?? "Network error",
        error.response?.status,
        envelope?.code,
      ),
    );
  },
);

export async function apiGet<T>(
  url: string,
  config?: AxiosRequestConfig,
): Promise<T> {
  const response = await client.get<T>(url, config);
  return response.data;
}
