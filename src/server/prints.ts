import { db } from "#/db";
import { createServerFn } from "@tanstack/react-start";
import { printLabs } from "../../drizzle/schema";

export const getPrintLabsFromDB = createServerFn({
  method: "GET",
}).handler(async () => {
  return await db.select().from(printLabs);
});
