import { onMount } from "solid-js";

import { registerDevCentrWebMcp } from "~/lib/webmcp";

/** Registers feature-detected WebMCP entry-point tools once on client mount. */
export function WebMcpBridge() {
  onMount(() => {
    registerDevCentrWebMcp();
  });
  return null;
}
