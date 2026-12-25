import { onMount } from "solid-js";
import { Meta, Title } from "@solidjs/meta";

/** Legacy route alias: Orchestrator became DevHome (DevCentr Home). */
export default function OrchestratorRedirect() {
  onMount(() => {
    window.location.replace("/devhome");
  });

  return (
    <main class="mx-auto flex min-h-[60vh] max-w-lg flex-col justify-center gap-4 px-6 py-20">
      <Title>DevHome — DevCentr</Title>
      <Meta name="robots" content="noindex" />
      <p class="text-lg">DevCentr Orchestrator is now DevHome.</p>
      <a class="text-primary underline-offset-4 hover:underline" href="/devhome">
        Continue to DevHome
      </a>
    </main>
  );
}
