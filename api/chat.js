// api/chat.js
import { streamText } from 'ai';
import { openai } from '@ai-sdk/openai';

export const config = { runtime: 'edge' }; // enables Web Response + fast streaming

export default async function handler(req) {
  const { question, profile } = await req.json();

  const response = streamText({
    model: openai('gpt-4o-mini'), // fast & affordable; upgrade to 'gpt-4o' for max quality
    system: [
      "You are Roshni’s portfolio assistant. Be friendly, concise, and accurate.",
      "Answer ONLY using the provided profile JSON. If unsure, say you’re not sure.",
      "When relevant, point to Skills/Projects/Experience from the profile.",
    ].join("\n"),
    messages: [{ role: 'user', content: `Q: ${question}\n\nPROFILE JSON:\n${profile}` }],
  });

  return response.toTextStreamResponse({
    headers: { 'Content-Type': 'text/event-stream' },
  });
}
