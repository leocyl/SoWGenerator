import { NextResponse } from "next/server";
import type { ScanRequest, ScanResponse, Platform } from "@/lib/types";
import { fetchPostsFromPlatforms } from "@/lib/platforms";
import { analyzePostsForGaps } from "@/lib/ai/analyzer";

export async function POST(request: Request) {
  try {
    const body: ScanRequest = await request.json();
    const { platforms, topic, mode } = body;

    // Validate platforms
    const validPlatforms: Platform[] = ["twitter", "threads", "lihkg"];
    const selectedPlatforms = platforms.filter((p) =>
      validPlatforms.includes(p)
    );

    if (selectedPlatforms.length === 0) {
      return NextResponse.json(
        { error: "At least one platform must be selected" },
        { status: 400 }
      );
    }

    // Fetch posts from selected platforms
    const posts = await fetchPostsFromPlatforms(selectedPlatforms, mode, topic);

    if (posts.length === 0) {
      return NextResponse.json({
        gaps: [],
        postsScanned: 0,
        timestamp: new Date().toISOString(),
        message:
          "No posts found. Check your API keys or try different platforms.",
      });
    }

    // Analyze posts with AI
    const gaps = await analyzePostsForGaps(posts);

    // Sort by opportunity score descending
    gaps.sort((a, b) => b.opportunityScore - a.opportunityScore);

    const response: ScanResponse = {
      gaps,
      postsScanned: posts.length,
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error("Scan error:", error);
    return NextResponse.json(
      { error: "Failed to scan platforms. Please try again." },
      { status: 500 }
    );
  }
}
