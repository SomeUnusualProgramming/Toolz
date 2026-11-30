/// <reference path="../.astro/types.d.ts" />

interface ImportMetaEnv {
  /** Optional endpoint that receives anonymous usage events (see src/core/analytics.ts). */
  readonly PUBLIC_ANALYTICS_URL?: string;
}
