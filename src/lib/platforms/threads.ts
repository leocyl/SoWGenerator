import type { SocialPost } from "../types";

const THREADS_API_BASE = "https://graph.threads.net/v1.0";

interface ThreadsPost {
  id: string;
  text?: string;
  username: string;
  timestamp: string;
  like_count?: number;
  reply_count?: number;
  repost_count?: number;
}

export async function fetchThreadsPosts(
  mode: "hot" | "recent",
  topic?: string
): Promise<SocialPost[]> {
  const accessToken = process.env.THREADS_ACCESS_TOKEN;
  if (!accessToken) {
    console.warn("THREADS_ACCESS_TOKEN not configured, skipping Threads");
    return [];
  }

  try {
    // Threads API: search user's threads or fetch recent posts
    // Note: Threads API is limited - we fetch the user's own threads
    // For a production app, you'd use a more comprehensive data source
    const params = new URLSearchParams({
      fields: "id,text,username,timestamp,like_count,reply_count,repost_count",
      access_token: accessToken,
      limit: "30",
    });

    const res = await fetch(`${THREADS_API_BASE}/me/threads?${params}`);

    if (!res.ok) {
      console.error(`Threads API error: ${res.status} ${res.statusText}`);
      return [];
    }

    const data = await res.json();
    const posts: ThreadsPost[] = data.data ?? [];

    // Filter by topic if provided
    const filtered = topic
      ? posts.filter((p) => p.text?.toLowerCase().includes(topic.toLowerCase()))
      : posts;

    // Sort by engagement for hot mode
    const sorted =
      mode === "hot"
        ? filtered.sort(
            (a, b) =>
              (b.like_count ?? 0) +
              (b.reply_count ?? 0) -
              ((a.like_count ?? 0) + (a.reply_count ?? 0))
          )
        : filtered;

    return sorted.map((post) => ({
      id: post.id,
      platform: "threads" as const,
      content: post.text ?? "",
      author: post.username,
      url: `https://www.threads.net/@${post.username}/post/${post.id}`,
      likes: post.like_count ?? 0,
      replies: post.reply_count ?? 0,
      reposts: post.repost_count ?? 0,
      createdAt: post.timestamp,
    }));
  } catch (error) {
    console.error("Threads fetch error:", error);
    return [];
  }
}
