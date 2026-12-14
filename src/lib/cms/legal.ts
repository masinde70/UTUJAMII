import "server-only";
import { adminDb } from "@/lib/firebase/admin";
import type { LegalPage, LegalPageInput } from "@/types/cms";

const COLLECTION = "legal";

export async function getLegalPage(slug: string): Promise<LegalPage | null> {
  const doc = await adminDb.collection(COLLECTION).doc(slug).get();
  if (!doc.exists) return null;
  return doc.data() as LegalPage;
}

export async function upsertLegalPage(
  slug: string,
  input: LegalPageInput,
): Promise<void> {
  await adminDb
    .collection(COLLECTION)
    .doc(slug)
    .set({ ...input, updatedAt: new Date().toISOString() });
}
