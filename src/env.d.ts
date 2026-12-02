/// <reference path="../.astro/types.d.ts" />

interface ImportMetaEnv {
  /** Optional endpoint that receives anonymous usage events (see src/core/analytics.ts). */
  readonly PUBLIC_ANALYTICS_URL?: string;
  /** Enable AdSense ad slots after publisher and slot IDs are configured. */
  readonly PUBLIC_ADS_ENABLED?: string;
  /** Google AdSense publisher/client ID, normally ca-pub-... */
  readonly PUBLIC_ADSENSE_PUBLISHER_ID?: string;
  /** Optional leaderboard slot ID. */
  readonly PUBLIC_ADSENSE_LEADERBOARD_SLOT?: string;
  /** Optional rectangle slot ID. */
  readonly PUBLIC_ADSENSE_RECTANGLE_SLOT?: string;
}
