import type { AxiosError, AxiosResponse, InternalAxiosRequestConfig } from "axios";

import type { ApiResponse, HttpErrorKey, HttpRequestConfig } from "./types";
import { HttpError } from "./types";

/**
 * 创建请求拦截器
 * @param getToken - 获取 token 的函数（客户端和服务端实现不同）
 */
export function createRequestInterceptor(getToken?: () => string | null | Promise<string | null>) {
  return async (config: InternalAxiosRequestConfig): Promise<InternalAxiosRequestConfig> => {
    const customConfig = config as InternalAxiosRequestConfig & HttpRequestConfig;

    // 注入 Authorization header
    if (!customConfig.skipAuth && getToken) {
      const token = await getToken();
      if (token) {
        config.headers.set("Authorization", `Bearer ${token}`);
      }
    }

    // 添加请求时间戳（用于调试）
    config.headers.set("X-Request-Time", Date.now().toString());

    return config;
  };
}

/**
 * 创建 HttpError 的辅助函数
 */
function createHttpError(
  code: number,
  fallbackMessage: string,
  messageKey: HttpErrorKey,
  data?: unknown
): HttpError {
  return new HttpError(code, fallbackMessage, messageKey, data);
}

/**
 * 创建响应成功拦截器
 */
export function createResponseInterceptor() {
  return <T>(response: AxiosResponse<ApiResponse<T>>): AxiosResponse<ApiResponse<T>> => {
    const { data } = response;

    // 如果后端返回的 code 不是成功码，抛出错误
    // 这里假设 code === 0 或 code === 200 表示成功，根据实际情况调整
    if (data.code !== 0 && data.code !== 200) {
      // 业务错误使用后端返回的消息，不使用 messageKey
      throw new HttpError(data.code, data.message, undefined, data.data);
    }

    return response;
  };
}

/**
 * 创建响应错误拦截器
 * @param onUnauthorized - 401 未授权时的回调
 */
export function createErrorInterceptor(onUnauthorized?: () => void) {
  return async (error: AxiosError<ApiResponse>): Promise<never> => {
    if (error.response) {
      const { status, data } = error.response;

      // 401 未授权
      if (status === 401) {
        onUnauthorized?.();
        throw createHttpError(401, "Unauthorized", "unauthorized");
      }

      // 403 禁止访问
      if (status === 403) {
        throw createHttpError(403, "Forbidden", "forbidden");
      }

      // 404 未找到
      if (status === 404) {
        throw createHttpError(404, "Not Found", "notFound");
      }

      // 500+ 服务器错误
      if (status >= 500) {
        throw createHttpError(status, "Server Error", "serverError");
      }

      // 其他错误 - 使用后端返回的消息
      throw new HttpError(
        data?.code || status,
        data?.message || error.message || "Request Failed",
        "requestFailed"
      );
    }

    // 网络错误
    if (error.code === "ECONNABORTED") {
      throw createHttpError(-1, "Request Timeout", "timeout");
    }

    if (error.code === "ERR_NETWORK") {
      throw createHttpError(-2, "Network Error", "networkError");
    }

    throw createHttpError(-999, error.message || "Unknown Error", "unknownError");
  };
}
