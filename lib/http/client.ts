"use client";

import axios from "axios";

import { envConfig } from "@/config/env";

import {
  createErrorInterceptor,
  createRequestInterceptor,
  createResponseInterceptor,
} from "./interceptors";
import type { ApiResponse, HttpRequestConfig } from "./types";

/**
 * 客户端 HTTP 实例
 * 用于客户端组件（'use client'）中的请求
 */
const httpClient = axios.create({
  baseURL: envConfig.apiUrl + envConfig.apiPrefix,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * 从客户端获取 token
 * 可以从 localStorage、cookie 或状态管理中获取
 */
function getClientToken(): string | null {
  if (typeof window === "undefined") return null;

  // 优先从 localStorage 获取
  const token = localStorage.getItem("token");
  if (token) return token;

  // 也可以从 cookie 获取
  // const cookies = document.cookie.split(';');
  // const tokenCookie = cookies.find(c => c.trim().startsWith('token='));
  // if (tokenCookie) return tokenCookie.split('=')[1];

  return null;
}

/**
 * 客户端 401 处理
 */
function handleUnauthorized() {
  // 清除 token
  localStorage.removeItem("token");

  // 重定向到登录页
  // window.location.href = '/login';

  // 或者触发全局状态更新
  // authStore.logout();
}

// 请求拦截器
httpClient.interceptors.request.use(
  createRequestInterceptor(getClientToken),
  (error) => Promise.reject(error)
);

// 响应拦截器
httpClient.interceptors.response.use(createResponseInterceptor(), createErrorInterceptor(handleUnauthorized));

/**
 * 客户端 GET 请求
 */
export async function get<T = unknown>(url: string, config?: HttpRequestConfig): Promise<T> {
  const response = await httpClient.get<ApiResponse<T>>(url, config);
  return response.data.data;
}

/**
 * 客户端 POST 请求
 */
export async function post<T = unknown>(
  url: string,
  data?: unknown,
  config?: HttpRequestConfig
): Promise<T> {
  const response = await httpClient.post<ApiResponse<T>>(url, data, config);
  return response.data.data;
}

/**
 * 客户端 PUT 请求
 */
export async function put<T = unknown>(
  url: string,
  data?: unknown,
  config?: HttpRequestConfig
): Promise<T> {
  const response = await httpClient.put<ApiResponse<T>>(url, data, config);
  return response.data.data;
}

/**
 * 客户端 PATCH 请求
 */
export async function patch<T = unknown>(
  url: string,
  data?: unknown,
  config?: HttpRequestConfig
): Promise<T> {
  const response = await httpClient.patch<ApiResponse<T>>(url, data, config);
  return response.data.data;
}

/**
 * 客户端 DELETE 请求
 */
export async function del<T = unknown>(url: string, config?: HttpRequestConfig): Promise<T> {
  const response = await httpClient.delete<ApiResponse<T>>(url, config);
  return response.data.data;
}

/**
 * 导出原始实例供高级用法
 */
export { httpClient };
