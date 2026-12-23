import data from "~/data/products.json";

export type ProductStatus = "released" | "preview" | "upcoming";

export type Product = {
  slug: string;
  name: string;
  kind: "app" | "web" | "cli" | "library";
  group: string;
  status: ProductStatus;
  statusNote: string;
  version: string;
  tagline: string;
  summary: string;
  metaDescription: string;
  does: { title: string; body: string }[];
  platforms: string;
  logo: string;
  screenshot: { src: string; alt: string; caption: string; width: number; height: number } | null;
  install: {
    label: string;
    href?: string;
    cta?: "home";
    commands: { label: string; cmd: string }[];
    note?: string;
  };
  links: { label: string; href: string }[];
  docs: { label: string; href: string } | null;
  repo: string;
  related: string[];
};

export const products: Product[] = data.products as Product[];

export const statusLabel: Record<ProductStatus, string> = {
  released: "Released",
  preview: "Preview",
  upcoming: "Upcoming",
};

/** Vibrato keeps its original URL; every other product lives under /products. */
export function productPath(slug: string): string {
  return slug === "vibrato" ? "/vibrato" : `/products/${slug}`;
}

export function findProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

/** Groups in display order, each with its products in catalog order. */
export function productGroups(): { name: string; items: Product[] }[] {
  const order: string[] = [];
  for (const p of products) if (!order.includes(p.group)) order.push(p.group);
  return order.map((name) => ({ name, items: products.filter((p) => p.group === name) }));
}
