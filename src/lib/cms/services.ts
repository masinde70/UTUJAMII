import "server-only";
import { adminDb } from "@/lib/firebase/admin";
import type { Service, ServiceInput } from "@/types/cms";

const COLLECTION = "services";

export async function getServices(): Promise<Service[]> {
  const snapshot = await adminDb
    .collection(COLLECTION)
    .orderBy("order", "asc")
    .get();
  return snapshot.docs.map(
    (doc) => ({ id: doc.id, ...doc.data() }) as Service,
  );
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  const doc = await adminDb.collection(COLLECTION).doc(slug).get();
  if (!doc.exists) return null;
  return { id: doc.id, ...doc.data() } as Service;
}

export async function upsertService(
  slug: string,
  input: ServiceInput,
): Promise<void> {
  const now = new Date().toISOString();
  const ref = adminDb.collection(COLLECTION).doc(slug);
  const existing = await ref.get();
  await ref.set({
    ...input,
    createdAt: existing.exists ? existing.data()!.createdAt : now,
    updatedAt: now,
  });
}

export async function deleteService(slug: string): Promise<void> {
  await adminDb.collection(COLLECTION).doc(slug).delete();
}
