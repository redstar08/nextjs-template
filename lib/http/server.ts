import "server-only";

import axios from "axios";
import { cookies } from "next/headers";

import { envConfig } from "@/config/env";

import {
  createErrorInterceptor,
  createRequestInterceptor,
  createResponseInterceptor,
} from "./interceptors";
import type { ApiResponse, HttpRequestConfig } from "./types";

/**
 * 服务端 HTTP 实例
 * 用于 React Server Components 和 API Routes
 */
const httpServer = axios.create({
  baseURL: envConfig.apiUrl + envConfig.apiPrefix,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * 从服务端获取 token
 * 从 Next.js cookies 中读取
 */
async function getServerToken(): Promise<string | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;
    return token || null;
  } catch {
    // 在某些情况下可能无法访问 cookies（如静态生成）
    return null;
  }
}

/**
 * 服务端 401 处理
 * 服务端无法直接重定向，由调用方处理
 */
function handleUnauthorized() {
  // 服务端不做自动重定向，抛出错误让调用方处理
  console.warn("[HTTP Server] Unauthorized request");
}

// 请求拦截器
httpServer.interceptors.request.use(
  createRequestInterceptor(getServerToken),
  (error) => Promise.reject(error)
);

// 响应拦截器
httpServer.interceptors.response.use(createResponseInterceptor(), createErrorInterceptor(handleUnauthorized));

/**
 * 服务端 GET 请求
 */
export async function get<T = unknown>(url: string, config?: HttpRequestConfig): Promise<T> {
  const response = await httpServer.get<ApiResponse<T>>(url, config);
  return response.data.data;
}

/**
 * 服务端 POST 请求
 */
export async function post<T = unknown>(
  url: string,
  data?: unknown,
  config?: HttpRequestConfig
): Promise<T> {
  const response = await httpServer.post<ApiResponse<T>>(url, data, config);
  return response.data.data;
}

/**
 * 服务端 PUT 请求
 */
export async function put<T = unknown>(
  url: string,
  data?: unknown,
  config?: HttpRequestConfig
): Promise<T> {
  const response = await httpServer.put<ApiResponse<T>>(url, data, config);
  return response.data.data;
}

/**
 * 服务端 PATCH 请求
 */
export async function patch<T = unknown>(
  url: string,
  data?: unknown,
  config?: HttpRequestConfig
): Promise<T> {
  const response = await httpServer.patch<ApiResponse<T>>(url, data, config);
  return response.data.data;
}

/**
 * 服务端 DELETE 请求
 */
export async function del<T = unknown>(url: string, config?: HttpRequestConfig): Promise<T> {
  const response = await httpServer.delete<ApiResponse<T>>(url, config);
  return response.data.data;
}

/**
 * 导出原始实例供高级用法
 */
export { httpServer };
