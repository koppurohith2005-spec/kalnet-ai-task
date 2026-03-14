import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY || "");

export async function POST(req: Request) {
  try {
    const { topic } = await req.json();

    if (!topic) {
      return NextResponse.json({ error: "Please enter a topic to continue." }, { status: 400 });
    }

    // UPDATED: Using the 2026 standard Gemini 3 model
    const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

    const prompt = `Explain the topic "${topic}" in simple terms for a student. Keep it concise.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ explanation: text });
    
  } catch (error) {
    console.error("AI API Error:", error); 
    return NextResponse.json({ error: "Failed to generate explanation." }, { status: 500 });
  }
}