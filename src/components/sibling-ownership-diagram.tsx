import { ProgressiveDiagram } from "./progressive-diagram";

export function SiblingOwnershipDiagram(props: { class?: string }) {
  return (
    <ProgressiveDiagram
      class={props.class}
      src="/media/diagrams/sibling-ownership.svg"
      alt="DevCentr owns toolchain lifecycle policy while FreeCLI owns entrypoint resolution, installation, and re-execution."
      caption="Two halves of the same architecture: DevCentr defines toolchain lifecycle policy, and FreeCLI owns shell entrypoint dispatch."
    />
  );
}
