import type { Service } from "@/types/cms";

/**
 * Orders services by their optional numeric `order` field, ascending.
 * Services without an order are kept (not dropped, as a Firestore
 * `orderBy("order")` query would do) and placed after ordered services,
 * sorted by title.
 */
export function sortServicesByOrder(services: Service[]): Service[] {
  return [...services].sort((a, b) => {
    const aHas = typeof a.order === "number";
    const bHas = typeof b.order === "number";
    if (aHas && bHas) return (a.order as number) - (b.order as number);
    if (aHas) return -1;
    if (bHas) return 1;
    return a.title.localeCompare(b.title);
  });
}
