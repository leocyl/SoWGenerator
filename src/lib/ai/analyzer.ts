import Anthropic from "@anthropic-ai/sdk";
import type { SocialPost, IdentifiedGap } from "../types";

const client = new Anthropic();

export async function analyzePostsForGaps(
  posts: SocialPost[]
): Promise<IdentifiedGap[]> {
  if (posts.length === 0) return [];

  const postsText = posts
    .map(
      (p, i) =>
        `[Post ${i + 1}] Platform: ${p.platform} | Author: ${p.author} | Likes: ${p.likes} | Replies: ${p.replies}\n"${p.content}"\nURL: ${p.url}`
    )
    .join("\n\n");

  const response = await client.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 4096,
    messages: [
      {
        role: "user",
        content: `You are a startup idea analyst. Analyze the following social media posts and identify unmet needs, pain points, complaints, or wishes that could be fulfilled by building a new application.

IMPORTANT CRITERIA:
- Only identify GENUINE gaps where no well-known existing app/service adequately solves the problem
- Focus on posts that express frustration, wishes, or unmet needs
- The pain point must be specific enough to build an app around
- Prioritize ideas with higher engagement (likes, replies) as they indicate broader demand
- Consider posts in any language (some may be in Chinese from LiHKG)

For each identified gap, provide a JSON response.

POSTS TO ANALYZE:
${postsText}

Respond with a JSON array of identified gaps. Each gap should have:
- title: Short catchy name for the app opportunity (string)
- description: What the gap/unmet need is (string)
- painPoint: The core frustration or desire expressed (string)
- suggestedApp: A brief concept for an app that would fill this gap (string)
- category: One of "productivity", "social", "health", "finance", "entertainment", "education", "lifestyle", "utility" (string)
- opportunityScore: 1-10 rating based on demand signals and feasibility (number)
- existingSolutions: What exists today and why it falls short (string)
- whyGapExists: Why this gap hasn't been filled yet (string)
- sourcePostIndices: Array of post indices (1-based) that relate to this gap (number[])

If no genuine gaps are found, return an empty array.
Respond ONLY with valid JSON, no markdown fences or extra text.`,
      },
    ],
  });

  const text =
    response.content[0].type === "text" ? response.content[0].text : "";

  try {
    // Strip markdown fences if present
    const cleaned = text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
    const rawGaps = JSON.parse(cleaned);

    return rawGaps.map(
      (
        gap: {
          title: string;
          description: string;
          painPoint: string;
          suggestedApp: string;
          category: string;
          opportunityScore: number;
          existingSolutions: string;
          whyGapExists: string;
          sourcePostIndices: number[];
        },
        index: number
      ) => ({
        id: `gap-${Date.now()}-${index}`,
        title: gap.title,
        description: gap.description,
        painPoint: gap.painPoint,
        suggestedApp: gap.suggestedApp,
        category: gap.category,
        opportunityScore: gap.opportunityScore,
        existingSolutions: gap.existingSolutions,
        whyGapExists: gap.whyGapExists,
        sourcePosts: (gap.sourcePostIndices || [])
          .map((i: number) => posts[i - 1])
          .filter(Boolean),
        platforms: [
          ...new Set(
            (gap.sourcePostIndices || [])
              .map((i: number) => posts[i - 1]?.platform)
              .filter(Boolean)
          ),
        ],
      })
    );
  } catch (error) {
    console.error("Failed to parse AI response:", error);
    console.error("Raw response:", text);
    return [];
  }
}
