import type { Metadata } from "next";

/** Basic per-page title and description. */
export function pageMetadata({ title, description }: { title?: string; description: string }): Metadata {
  return {
    ...(title ? { title } : {}),
    description,
  };
}
