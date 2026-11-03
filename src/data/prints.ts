import { getPrintLabsFromDB } from "#/server/prints";
import type { PrintLab } from "#/types/Prints";

export const printLabs: PrintLab[] = [];

// SELECT
export async function getPrintLabs() {
  const result = await getPrintLabsFromDB();

  printLabs.splice(0, printLabs.length, ...result);
  printLabs.sort((a, b) => a.id - b.id);
}
