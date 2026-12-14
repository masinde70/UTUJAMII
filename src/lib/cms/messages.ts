import "server-only";
import { adminDb } from "@/lib/firebase/admin";
import type { MessageInput } from "@/types/cms";

const COLLECTION = "messages";

export async function createMessage(input: MessageInput): Promise<string> {
  const ref = await adminDb.collection(COLLECTION).add({
    ...input,
    createdAt: new Date().toISOString(),
    read: false,
  });
  return ref.id;
}
