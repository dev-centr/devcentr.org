import { Meta, Title } from "@solidjs/meta";

import { ArmDemoChrome } from "~/components/arm-theme-demo/ArmDemoChrome";
import { ArmWindow } from "~/components/arm-theme-demo/ArmWindow";

const SCHEMA_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Current look",
  url: "https://devcentr.org/demos/agent-rules-manager-material/current",
  description:
    "Interactive preview of the current Agent Rules Manager window: leather colors, Inter type, and a labeled sidebar.",
});

export default function ArmCurrentLook() {
  return (
    <>
      <Title>Current look · Agent Rules Manager · DevCentr</Title>
      <Meta
        name="description"
        content="Interactive preview of the current Agent Rules Manager window: leather colors, Inter type, and a labeled sidebar."
      />
      <script type="application/ld+json">{SCHEMA_LD}</script>
      <ArmDemoChrome
        heading="Current look"
        variant="Current look"
        description="This is the window Agent Rules Manager uses now. Leather surfaces, Inter, a compact title bar, and a text sidebar. Click Overview, Harnesses, or Rules to move around the preview."
      >
        {(scheme) => <ArmWindow look="current" scheme={scheme} />}
      </ArmDemoChrome>
    </>
  );
}
