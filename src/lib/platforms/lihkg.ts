import type { SocialPost } from "../types";

const LIHKG_API_BASE = "https://lihkg.com/api_v2";

interface LihkgThread {
  thread_id: number;
  title: string;
  user_nickname: string;
  no_of_reply: number;
  like_count: number;
  dislike_count: number;
  create_time: number;
  last_reply_time: number;
  category: {
    cat_id: number;
    name: string;
  };
}

interface LihkgResponse {
  success: number;
  response: {
    items?: LihkgThread[];
    category?: { name: string };
  };
}

// Category IDs for relevant LiHKG categories
const LIHKG_CATEGORIES = {
  hot: 0, // Hot threads across all categories
  creative: 15, // Creative/Ideas
  tech: 33, // Technology
  finance: 5, // Finance
  general: 1, // General discussion
};

export async function fetchLihkgPosts(
  mode: "hot" | "recent",
  topic?: string
): Promise<SocialPost[]> {
  try {
    const posts: SocialPost[] = [];

    if (mode === "hot") {
      // Fetch hot threads
      const hotPosts = await fetchLihkgEndpoint(
        `/thread/hot?cat_id=0&page=1&count=30&type=daily`
      );
      posts.push(...hotPosts);
    } else {
      // Fetch recent threads from multiple relevant categories
      const categories = [
        LIHKG_CATEGORIES.general,
        LIHKG_CATEGORIES.tech,
        LIHKG_CATEGORIES.creative,
      ];
      const results = await Promise.all(
        categories.map((catId) =>
          fetchLihkgEndpoint(`/thread/latest?cat_id=${catId}&page=1&count=15`)
        )
      );
      posts.push(...results.flat());
    }

    // Filter by topic keyword if provided
    if (topic) {
      const topicLower = topic.toLowerCase();
      return posts.filter(
        (p) =>
          p.content.toLowerCase().includes(topicLower) ||
          p.category?.toLowerCase().includes(topicLower)
      );
    }

    return posts;
  } catch (error) {
    console.error("LiHKG fetch error:", error);
    return [];
  }
}

async function fetchLihkgEndpoint(endpoint: string): Promise<SocialPost[]> {
  const res = await fetch(`${LIHKG_API_BASE}${endpoint}`, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      Referer: "https://lihkg.com/",
      Origin: "https://lihkg.com",
      Accept: "application/json",
    },
  });

  if (!res.ok) {
    console.error(`LiHKG API error: ${res.status} ${res.statusText}`);
    return [];
  }

  const data: LihkgResponse = await res.json();
  if (!data.success || !data.response?.items) return [];

  return data.response.items.map((thread) => ({
    id: String(thread.thread_id),
    platform: "lihkg" as const,
    content: thread.title,
    author: thread.user_nickname,
    url: `https://lihkg.com/thread/${thread.thread_id}`,
    likes: thread.like_count,
    replies: thread.no_of_reply,
    reposts: 0,
    createdAt: new Date(thread.create_time * 1000).toISOString(),
    category: thread.category?.name,
  }));
}
