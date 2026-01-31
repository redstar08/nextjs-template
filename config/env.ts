/**
 * Environment configuration
 * Uses API_ENV to determine the current environment (dev/test/prod)
 */

export type ApiEnv = "dev" | "test" | "prod";

/**
 * Get current API environment
 * @returns ApiEnv
 */
export function getApiEnv(): ApiEnv {
  const apiEnv = process.env.API_ENV;

  if (apiEnv === "prod") return "prod";
  if (apiEnv === "test") return "test";

  return "dev";
}

// Environment-specific configurations
const envConfigs = {
  dev: {
    apiUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080",
    apiPrefix: "/api",
  },
  test: {
    apiUrl: process.env.NEXT_PUBLIC_API_URL || "https://test-api.example.com",
    apiPrefix: "/api",
  },
  prod: {
    apiUrl: process.env.NEXT_PUBLIC_API_URL || "https://api.example.com",
    apiPrefix: "/api",
  },
} as const;

/**
 * Get environment configuration
 */
export function getEnvConfig() {
  const apiEnv = getApiEnv();
  return {
    apiEnv,
    ...envConfigs[apiEnv],
  };
}

/**
 * Environment configuration singleton
 */
export const envConfig = getEnvConfig();
