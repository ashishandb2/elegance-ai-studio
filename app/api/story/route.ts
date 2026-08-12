import { NextRequest, NextResponse } from "next/server";
import { generateStory } from "@/services/ai/storyGenerator";
// import { testGemini } from "@/services/ai/providers/gemini";

export async function POST(request: NextRequest) {
  try {
     const body = await request.json();

    const story = await generateStory(body);
    // const result = await testGemini();

    return NextResponse.json({
      success: true,
      data: story,
    });
  } catch (error) {
    console.error("Story Generation Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to generate story",
      },
      {
        status: 500,
      }
    );
  }
}