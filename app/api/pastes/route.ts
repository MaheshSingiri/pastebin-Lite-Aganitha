import { v4 as uuid } from "uuid";
import { kv } from "@vercel/kv";

const memoryDB: Record<string, any> = {};

export async function POST(req: Request) {
  const body = await req.json();
  const { content, ttl_seconds, max_views } = body;

  if (!content || typeof content !== "string")
    return new Response(JSON.stringify({ error: "content required" }), { status: 400 });

  const id = uuid();
  const now = Date.now();
  const expires_at = ttl_seconds ? now + ttl_seconds * 1000 : null;

  const pasteObj = { id, content, remaining_views: max_views ?? null, expires_at };

  // LOCAL MODE (no Redis)
  if (process.env.USE_LOCAL_DB === "true") {
    memoryDB[id] = pasteObj;
  } else {
    await kv.set(id, pasteObj);
  }

  return Response.json({
    id,
    url: `${process.env.NEXT_PUBLIC_BASE_URL}/p/${id}`,
  });
}
