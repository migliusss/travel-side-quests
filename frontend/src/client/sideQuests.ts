import type { components } from "./schema";
import { MOCK_SIDE_QUESTS } from "./mockSideQuests";

export type SideQuest = components["schemas"]["SideQuestResponse"];
export type SideQuestPage =
  components["schemas"]["PageResponseSideQuestResponse"];

export interface SideQuestFilters {
  text?: string;
  categoryIds?: number[];
  page?: number;
  size?: number;
}

const USE_MOCK_DATA = true;

export async function getSideQuests({
  text = "",
  categoryIds = [],
  page = 0,
  size = 10,
}: SideQuestFilters = {}): Promise<SideQuestPage> {
  const trimmedText = text.trim();

  if (USE_MOCK_DATA) {
    const query = trimmedText.toLowerCase();

    const filtered = MOCK_SIDE_QUESTS.filter((q) => {
      const matchesText =
        !query ||
        q.name?.toLowerCase().includes(query) ||
        q.description?.toLowerCase().includes(query) ||
        q.destination?.name?.toLowerCase().includes(query) ||
        q.destination?.country?.name?.toLowerCase().includes(query) ||
        q.categories?.some((c) => c.name?.toLowerCase().includes(query));

      const matchesCategory =
        categoryIds.length === 0 ||
        q.categories?.some(
          (c) => c.id !== undefined && categoryIds.includes(c.id),
        );

      return matchesText && matchesCategory;
    });

    const start = page * size;
    const content = filtered.slice(start, start + size);
    const totalPages = Math.ceil(filtered.length / size);

    return {
      content,
      page,
      size,
      totalElements: filtered.length,
      totalPages,
      hasNext: page + 1 < totalPages,
    };
  }

  const params = new URLSearchParams({
    page: String(page),
    size: String(size),
  });

  if (trimmedText) {
    params.set("text", trimmedText);
  }

  categoryIds.forEach((id) => {
    params.append("categoryIds", String(id));
  });

  const response = await fetch(`/api/v1/side-quests?${params}`);

  if (!response.ok) {
    throw new Error(`Search failed (${response.status}).`);
  }

  return response.json() as Promise<SideQuestPage>;
}
