export type Platform = "twitter" | "threads" | "lihkg";

export interface SocialPost {
  id: string;
  platform: Platform;
  content: string;
  author: string;
  url: string;
  likes: number;
  replies: number;
  reposts: number;
  createdAt: string;
  category?: string;
}

export interface IdentifiedGap {
  id: string;
  title: string;
  description: string;
  painPoint: string;
  suggestedApp: string;
  category: string;
  opportunityScore: number;
  existingSolutions: string;
  whyGapExists: string;
  sourcePosts: SocialPost[];
  platforms: Platform[];
}

export interface ScanRequest {
  platforms: Platform[];
  topic?: string;
  mode: "hot" | "recent";
}

export interface ScanResponse {
  gaps: IdentifiedGap[];
  postsScanned: number;
  timestamp: string;
}
