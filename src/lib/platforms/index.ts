import type { Platform, SocialPost } from "../types";
import { fetchTwitterPosts } from "./twitter";
import { fetchThreadsPosts } from "./threads";
import { fetchLihkgPosts } from "./lihkg";

const fetchers: Record<
  Platform,
  (mode: "hot" | "recent", topic?: string) => Promise<SocialPost[]>
> = {
  twitter: fetchTwitterPosts,
  threads: fetchThreadsPosts,
  lihkg: fetchLihkgPosts,
};

export async function fetchPostsFromPlatforms(
  platforms: Platform[],
  mode: "hot" | "recent",
  topic?: string
): Promise<SocialPost[]> {
  const results = await Promise.all(
    platforms.map((platform) => fetchers[platform](mode, topic))
  );
  return results.flat();
}
