/**
 * HTTP 模块统一导出
 *
 * 使用方式：
 *
 * 客户端组件 ('use client'):
 * ```tsx
 * import { get, post } from '@/lib/http/client';
 * import { useHttpError } from '@/lib/http';
 *
 * function MyComponent() {
 *   const { getErrorMessage } = useHttpError();
 *
 *   const handleFetch = async () => {
 *     try {
 *       const data = await get<UserInfo>('/user/info');
 *     } catch (error) {
 *       const message = getErrorMessage(error);
 *       toast.error(message);
 *     }
 *   };
 * }
 * ```
 *
 * 服务端组件 (React Server Components):
 * ```ts
 * import { get, post } from '@/lib/http/server';
 *
 * const data = await get<UserInfo>('/user/info');
 * ```
 */

// 导出类型
export type {
  ApiResponse,
  ErrorInterceptor,
  HttpErrorKey,
  HttpRequestConfig,
  PaginatedResponse,
  RequestInterceptor,
  ResponseInterceptor,
} from "./types";

export { HttpError } from "./types";

// 导出 Hook（仅客户端使用）
export { useHttpError } from "./useHttpError";

// 注意：客户端和服务端实例需要分别导入
// import * as httpClient from '@/lib/http/client';
// import * as httpServer from '@/lib/http/server';
