import { Meta, Title } from "@solidjs/meta";

import { ArmDemoChrome } from "~/components/arm-theme-demo/ArmDemoChrome";
import { ArmWindow } from "~/components/arm-theme-demo/ArmWindow";

const SCHEMA_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Material look",
  url: "https://devcentr.org/demos/agent-rules-manager-material/material",
  description:
    "Interactive preview of a Material redesign of Agent Rules Manager, with tonal surfaces, Roboto, and a navigation drawer that can collapse to a rail.",
});

export default function ArmMaterialLook() {
  return (
    <>
      <Title>Material look · Agent Rules Manager · DevCentr</Title>
      <Meta
        name="description"
        content="Interactive preview of a Material redesign of Agent Rules Manager, with tonal surfaces, Roboto, and a navigation drawer that can collapse to a rail."
      />
      <script type="application/ld+json">{SCHEMA_LD}</script>
      <ArmDemoChrome
        heading="Material look"
        variant="Material look"
        description="This draft keeps the same jobs and sample data, then applies Material structure: Roboto, a taller app bar, a navigation drawer, tonal cards, and filled buttons. The drawer can collapse to a rail. The teal seed stays close to the current product instead of Material's default purple."
      >
        {(scheme) => <ArmWindow look="material" scheme={scheme} />}
      </ArmDemoChrome>
    </>
  );
}
