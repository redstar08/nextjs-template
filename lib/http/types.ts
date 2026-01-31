import type { AxiosRequestConfig, AxiosResponse, InternalAxiosRequestConfig } from "axios";

/**
 * 标准 API 响应格式
 */
export interface ApiResponse<T = unknown> {
  code: number;
  message: string;
  data: T;
}

/**
 * 分页响应格式
 */
export interface PaginatedResponse<T> {
  list: T[];
  total: number;
  page: number;
  pageSize: number;
}

/**
 * 扩展的请求配置
 */
export interface HttpRequestConfig extends AxiosRequestConfig {
  /** 是否跳过错误提示 */
  skipErrorToast?: boolean;
  /** 是否跳过 token 注入 */
  skipAuth?: boolean;
  /** 自定义重试次数 */
  retryCount?: number;
}

/**
 * 请求拦截器函数类型
 */
export type RequestInterceptor = (
  config: InternalAxiosRequestConfig
) => InternalAxiosRequestConfig | Promise<InternalAxiosRequestConfig>;

/**
 * 响应拦截器函数类型
 */
export type ResponseInterceptor = (
  response: AxiosResponse<ApiResponse>
) => AxiosResponse<ApiResponse> | Promise<AxiosResponse<ApiResponse>>;

/**
 * 错误拦截器函数类型
 */
export type ErrorInterceptor = (error: unknown) => Promise<never>;

/**
 * HTTP 错误消息键，对应 messages 中的 Http 命名空间
 */
export type HttpErrorKey =
  | "unauthorized"
  | "forbidden"
  | "notFound"
  | "serverError"
  | "timeout"
  | "networkError"
  | "unknownError"
  | "requestFailed";

/**
 * HTTP 错误类型
 */
export class HttpError extends Error {
  constructor(
    public code: number,
    message: string,
    public messageKey?: HttpErrorKey,
    public data?: unknown
  ) {
    super(message);
    this.name = "HttpError";
  }
}
