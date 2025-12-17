import { Hono } from 'hono';

import { createMessage, editMessage, deleteMessage } from "./db/queries"

const app = new Hono();

app.get('/', (c) => {
  return c.text('Hello Beans!')
});

app.post("/api/wishes", async (c) => {
  const body = await c.req.json().catch(() => null);
  const item = (body?.text ?? "").toString().trim();
  const username = (body?.username ?? "").toString().trim();

  if (!item) return c.json({ error: "item is required" }, 400);
  if (!username) return c.json({ error: "username is required" }, 400);

  return c.json(createMessage(item, username), 201)
});

app.patch("/api/wishes/:id/fulfill", async (c) => {
  const id = Number(c.req.param("id"));
  if (!Number.isFinite(id)) return c.json({ error: "bad id" }, 400);

  const body = await c.req.json().catch(() => null);
  const text = (body?.text ?? "").toString().trim();

  if (!text) return c.json({ error: "text is required" }, 400);

  const res = editMessage(id, text);
  if (res.changes === 0) return c.json({ error: "not found" }, 404)

  return c.json({ ok: true })
});

app.delete("/api/wishes/:id", (c) => {
  const id = Number(c.req.param("id"));
  if (!Number.isFinite(id)) return c.json({ error: "bad id" }, 400);

  const res = deleteMessage(id);
  if (res.changes === 0) return c.json({ error: "not found" }, 404);

  return c.json({ ok: true });
});

const port = Number(process.env.PORT) || 3000

export default {
  port,
  fetch: app.fetch,
}