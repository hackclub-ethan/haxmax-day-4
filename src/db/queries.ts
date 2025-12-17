import { db } from "./index"
import { messages } from "./schema"
import { eq, desc } from "drizzle-orm"

export function createMessage(text: string, username: string): void {
  const createdAt = Math.floor(Date.now() / 1000);

  const res = db.insert(messages).values({
    text,
    username,
    createdAt,
  }).run();

  return;
};

export function editMessage(id: number, text: string) {
  const res: any = db.update(messages)
    .set({ text: text })
    .where(eq(messages.id, id))
    .run();

  return { changes: res.changes };
};

export function deleteMessage(id: number) {
  const res: any = db.delete(messages).where(eq(messages.id, id)).run();

  return { changes: res.changes };
};