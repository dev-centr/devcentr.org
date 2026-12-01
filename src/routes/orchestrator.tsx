import { onMount } from "solid-js";
import { Meta, Title } from "@solidjs/meta";

/** Legacy route alias: Orchestrator was renamed to DevCentr Vibrato. */
export default function OrchestratorRedirect() {
  onMount(() => {
    window.location.replace("/vibrato");
  });

  return (
    <main class="mx-auto flex min-h-[60vh] max-w-lg flex-col justify-center gap-4 px-6 py-20">
      <Title>DevCentr Vibrato — DevCentr</Title>
      <Meta name="robots" content="noindex" />
      <p class="text-lg">DevCentr Orchestrator is now DevCentr Vibrato.</p>
      <a class="text-primary underline-offset-4 hover:underline" href="/vibrato">
        Continue to DevCentr Vibrato
      </a>
    </main>
  );
}
