import { kv } from "@vercel/kv";

const memoryDB: Record<string, any> = {};

export async function GET(req: Request, { params }: any) {
  const now = Date.now();
  const id = params.id;

  // LOCAL DB
  let paste = process.env.USE_LOCAL_DB === "true" ? memoryDB[id] : await kv.get(id);

  if (!paste) return Response.json({ error: "not found" }, { status: 404 });

  if (paste.expires_at && now > paste.expires_at) {
    if (process.env.USE_LOCAL_DB === "true") delete memoryDB[id];
    else await kv.del(id);
    return Response.json({ error: "expired" }, { status: 404 });
  }

  if (paste.remaining_views !== null) {
    if (paste.remaining_views < 1)
      return Response.json({ error: "limit reached" }, { status: 404 });

    paste.remaining_views--;
    if (process.env.USE_LOCAL_DB === "true") memoryDB[id] = paste;
    else await kv.set(id, paste);
  }

  return Response.json({
    content: paste.content,
    remaining_views: paste.remaining_views,
    expires_at: paste.expires_at ? new Date(paste.expires_at).toISOString() : null,
  });
}
