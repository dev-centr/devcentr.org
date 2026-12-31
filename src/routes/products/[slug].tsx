import { Show } from "solid-js";
import { Meta, Title } from "@solidjs/meta";
import { useParams } from "@solidjs/router";

import { ProductPage } from "~/components/product-page";
import { SiteFooter } from "~/components/site-footer";
import { findProduct } from "~/lib/products";

export default function ProductRoute() {
  const params = useParams();
  const product = () => findProduct(params.slug ?? "");
  return (
    <Show
      when={product()}
      fallback={
        <main class="mx-auto max-w-3xl px-6 py-24 md:px-10">
          <Title>Product not found — DevCentr</Title>
          <Meta name="robots" content="noindex" />
          <h1 class="font-display text-3xl font-semibold tracking-tight">Product not found</h1>
          <p class="mt-4 text-muted-foreground">
            There is no product page at this address. <a class="text-primary underline-offset-4 hover:underline" href="/products">See all products</a>.
          </p>
          <SiteFooter />
        </main>
      }
    >
      {(p) => <ProductPage product={p()} />}
    </Show>
  );
}
