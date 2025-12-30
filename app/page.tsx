
"use client";
import { useState } from "react";

export default function Home() {
  const [content, setContent] = useState("");
  const [ttl, setTtl] = useState("");
  const [views, setViews] = useState("");
  const [url, setUrl] = useState("");

  const submit = async () => {
    const body: any = { content };
    if (ttl) body.ttl_seconds = Number(ttl);
    if (views) body.max_views = Number(views);

    const res = await fetch("/api/pastes", {
      method: "POST",
      body: JSON.stringify(body),
    });
    const data = await res.json();
    setUrl(data.url);
  };

  return (
    <div style={{ padding: 30 }}>
      <h1>Create Paste</h1>
      <textarea rows={8} cols={60} value={content} onChange={(e) => setContent(e.target.value)} />
      <br />
      TTL Seconds: <input value={ttl} onChange={(e) => setTtl(e.target.value)} />
      <br />
      Max Views: <input value={views} onChange={(e) => setViews(e.target.value)} />
      <br />
      <button onClick={submit}>Create</button>
      {url && <p>Link: <a href={url}>{url}</a></p>}
    </div>
  );
}
