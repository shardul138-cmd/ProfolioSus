export type MockVariant = "storefront" | "pdp" | "landing" | "type";

export const projectSlug = (title: string) =>
  title.toLowerCase().replace(/\s+/g, "-");
