import { ProductPage } from "~/components/product-page";
import { findProduct } from "~/lib/products";

/** Vibrato keeps /vibrato. It now describes the new Vibrato app; the former suite is DevCentr Home. */
export default function Vibrato() {
  const product = findProduct("vibrato")!;
  return <ProductPage product={product} />;
}
