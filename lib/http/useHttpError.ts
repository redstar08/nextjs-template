"use client";

import { useTranslations } from "next-intl";
import { useCallback } from "react";

import type { HttpErrorKey } from "./types";
import { HttpError } from "./types";

/**
 * 获取 HTTP 错误的翻译消息的 Hook
 *
 * @example
 * ```tsx
 * const { getErrorMessage } = useHttpError();
 *
 * try {
 *   await get('/api/data');
 * } catch (error) {
 *   const message = getErrorMessage(error);
 *   toast.error(message);
 * }
 * ```
 */
export function useHttpError() {
  const t = useTranslations("Http");

  /**
   * 获取错误的翻译消息
   * @param error - 错误对象
   * @returns 翻译后的错误消息
   */
  const getErrorMessage = useCallback(
    (error: unknown): string => {
      if (error instanceof HttpError) {
        // 如果有 messageKey，使用翻译
        if (error.messageKey) {
          return t(error.messageKey);
        }
        // 否则使用原始消息（通常是后端返回的业务错误）
        return error.message;
      }

      // 其他类型的错误
      if (error instanceof Error) {
        return error.message;
      }

      return t("unknownError");
    },
    [t]
  );

  /**
   * 检查是否是特定类型的 HTTP 错误
   */
  const isHttpError = useCallback(
    (error: unknown, key?: HttpErrorKey): error is HttpError => {
      if (!(error instanceof HttpError)) return false;
      if (key) return error.messageKey === key;
      return true;
    },
    []
  );

  /**
   * 检查是否是未授权错误
   */
  const isUnauthorized = useCallback((error: unknown): boolean => {
    return error instanceof HttpError && error.code === 401;
  }, []);

  return {
    getErrorMessage,
    isHttpError,
    isUnauthorized,
  };
}
