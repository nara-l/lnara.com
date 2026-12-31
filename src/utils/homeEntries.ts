import { getCollection, type CollectionEntry } from "astro:content";
import getSortedPosts from "@/utils/getSortedPosts";
import { isNote, isSeries } from "@/utils/entryPaths";

export type BlogEntry = CollectionEntry<"blog">;

export const formatDate = (entry: BlogEntry) =>
  entry.data.pubDatetime.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: entry.data.timezone ?? "UTC",
  });

export const getYear = (entry: BlogEntry) =>
  entry.data.pubDatetime.toLocaleDateString("en-US", {
    year: "numeric",
    timeZone: entry.data.timezone ?? "UTC",
  });

export async function getHomeEntries() {
  const all = getSortedPosts(await getCollection("blog")).filter(
    post => !isSeries(post)
  );
  const essays = all.filter(post => !isNote(post));
  const notes = all
    .filter(isNote)
    .filter(note => note.id !== "how-these-get-written");
  return { all, essays, notes, featured: essays[0] };
}
