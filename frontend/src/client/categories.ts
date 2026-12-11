import type { components } from "./schema";

export type Category = components["schemas"]["CategoryResponse"];

export async function getCategories(): Promise<Category[]> {
  const response = await fetch("/api/v1/categories");

  if (!response.ok) {
    throw new Error(`Failed to fetch categories (${response.status}).`);
  }

  return response.json() as Promise<Category[]>;
}
