import { Meta, Title } from "@solidjs/meta";

import { ArmDemoChrome } from "~/components/arm-theme-demo/ArmDemoChrome";
import { ArmWindow } from "~/components/arm-theme-demo/ArmWindow";

const SCHEMA_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Side by side",
  url: "https://devcentr.org/demos/agent-rules-manager-material/compare",
  description: "Compare the current Agent Rules Manager window with the Material redesign side by side.",
});

export default function ArmLooksCompare() {
  return (
    <>
      <Title>Side by side · Agent Rules Manager · DevCentr</Title>
      <Meta
        name="description"
        content="Compare the current Agent Rules Manager window with the Material redesign side by side."
      />
      <script type="application/ld+json">{SCHEMA_LD}</script>
      <ArmDemoChrome
        heading="Side by side"
        variant="Side by side"
        wide
        description="The left window is the current Agent Rules Manager look. The right window is the Material draft. Use the preview light and dark control, then open each look on its own page if you want more room."
      >
        {(scheme) => (
          <div class="arm-demo-compare">
            <div>
              <p class="arm-compare-label">Current look</p>
              <ArmWindow look="current" scheme={scheme} />
            </div>
            <div>
              <p class="arm-compare-label">Material look</p>
              <ArmWindow look="material" scheme={scheme} />
            </div>
          </div>
        )}
      </ArmDemoChrome>
    </>
  );
}
