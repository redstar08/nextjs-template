import type { Rewrite } from "next/dist/lib/load-custom-routes";

import { getEnvConfig } from "./env";

/**
 * Get rewrites configuration for API proxy
 * This allows the frontend to call /api/* which will be proxied to the backend
 */
export function getRewrites(): Rewrite[] {
  const { apiUrl, apiPrefix } = getEnvConfig();

  return [
    {
      source: `${apiPrefix}/:path*`,
      destination: `${apiUrl}/:path*`,
    },
  ];
}
