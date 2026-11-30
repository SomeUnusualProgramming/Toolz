const endpoint = import.meta.env.PUBLIC_ANALYTICS_URL;

/**
 * Anonymous usage events (tool_view, run_start, run_ok, run_error).
 * No cookies, no file names, no file contents. Does nothing until PUBLIC_ANALYTICS_URL is set.
 */
export function track(event: string, data: Record<string, string | number> = {}): void {
  if (!endpoint || typeof navigator === 'undefined') return;
  try {
    navigator.sendBeacon(endpoint, JSON.stringify({ event, ...data, path: location.pathname, ts: Date.now() }));
  } catch {
    /* analytics must never break a tool */
  }
}
