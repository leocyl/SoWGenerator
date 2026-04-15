import type { SocialPost } from "../types";

const TWITTER_API_BASE = "https://api.twitter.com/2";

interface TwitterTweet {
  id: string;
  text: string;
  author_id: string;
  created_at: string;
  public_metrics: {
    like_count: number;
    reply_count: number;
    retweet_count: number;
    quote_count: number;
  };
}

interface TwitterSearchResponse {
  data?: TwitterTweet[];
  includes?: {
    users?: { id: string; username: string }[];
  };
}

export async function fetchTwitterPosts(
  mode: "hot" | "recent",
  topic?: string
): Promise<SocialPost[]> {
  const bearerToken = process.env.TWITTER_BEARER_TOKEN;
  if (!bearerToken) {
    console.warn("TWITTER_BEARER_TOKEN not configured, skipping Twitter");
    return [];
  }

  const query = buildQuery(mode, topic);

  const params = new URLSearchParams({
    query,
    max_results: "30",
    "tweet.fields": "created_at,public_metrics,author_id",
    expansions: "author_id",
    "user.fields": "username",
    sort_order: mode === "hot" ? "relevancy" : "recency",
  });

  const res = await fetch(`${TWITTER_API_BASE}/tweets/search/recent?${params}`, {
    headers: { Authorization: `Bearer ${bearerToken}` },
  });

  if (!res.ok) {
    console.error(`Twitter API error: ${res.status} ${res.statusText}`);
    return [];
  }

  const data: TwitterSearchResponse = await res.json();
  if (!data.data) return [];

  const userMap = new Map<string, string>();
  data.includes?.users?.forEach((u) => userMap.set(u.id, u.username));

  return data.data.map((tweet) => ({
    id: tweet.id,
    platform: "twitter" as const,
    content: tweet.text,
    author: userMap.get(tweet.author_id) ?? tweet.author_id,
    url: `https://x.com/i/status/${tweet.id}`,
    likes: tweet.public_metrics.like_count,
    replies: tweet.public_metrics.reply_count,
    reposts: tweet.public_metrics.retweet_count + tweet.public_metrics.quote_count,
    createdAt: tweet.created_at,
  }));
}

function buildQuery(mode: "hot" | "recent", topic?: string): string {
  const painKeywords = [
    "wish there was an app",
    "someone should build",
    "why isn't there",
    "frustrated with",
    "need a better",
    "hate that there's no",
    "would pay for",
    "can't find an app",
  ];

  const base = topic
    ? `(${topic}) (${painKeywords.slice(0, 4).join(" OR ")})`
    : painKeywords.join(" OR ");

  // Filter out retweets and require minimum engagement for hot mode
  return `${base} -is:retweet lang:en${mode === "hot" ? " min_faves:10" : ""}`;
}
