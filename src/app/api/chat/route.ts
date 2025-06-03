// app/api/chat/route.ts
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (!body.messages || !Array.isArray(body.messages)) {
      return NextResponse.json(
        { error: "Invalid request body" },
        { status: 400 }
      );
    }

    const openaiRes = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "gpt-3.5-turbo",
          messages: body.messages, // expecting [{ role, content }]
        }),
      }
    );

    const json = await openaiRes.json();

    if (!openaiRes.ok) {
      console.error("OpenAI error:", json);
      return NextResponse.json({ error: "OpenAI API error" }, { status: 500 });
    }

    const reply =
      json.choices?.[0]?.message?.content ?? "No response from model.";

    return NextResponse.json({ reply });
  } catch (err) {
    console.error("API route error:", err);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
