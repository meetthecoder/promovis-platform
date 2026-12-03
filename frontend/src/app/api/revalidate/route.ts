import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";

// Called by the Django admin after content is saved, so the site shows changes immediately.
export async function POST(request: Request) {
  const expected = process.env.REVALIDATE_SECRET ?? "";
  const given = request.headers.get("x-revalidate-secret") ?? "";
  const valid =
    expected.length > 0 &&
    given.length === expected.length &&
    timingSafeEqual(Buffer.from(given), Buffer.from(expected));

  if (!valid) return Response.json({ revalidated: false }, { status: 401 });

  revalidateTag("cms", { expire: 0 });
  return Response.json({ revalidated: true });
}
