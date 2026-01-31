import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

import { getRewrites } from "./config/rewrites";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  reactCompiler: true,

  async rewrites() {
    return getRewrites();
  },
};

export default withNextIntl(nextConfig);
