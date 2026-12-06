import { connection } from "next/server";
import { links } from "@/data/profile";
import { getDb, type ClickDoc } from "@/lib/mongodb";

const validIds = new Set(links.map((link) => link.id));

/** 링크 클릭 1회 기록: POST /api/clicks  body: { "linkId": "github" } */
export async function POST(request: Request) {
  let linkId: unknown;
  try {
    ({ linkId } = await request.json());
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (typeof linkId !== "string" || !validIds.has(linkId)) {
    return Response.json({ error: "Unknown linkId" }, { status: 400 });
  }

  const db = await getDb();
  if (!db) {
    return Response.json({ ok: false, reason: "MONGODB_URI not set" }, { status: 503 });
  }

  await db.collection<ClickDoc>("clicks").updateOne(
    { _id: linkId },
    { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
    { upsert: true },
  );

  return Response.json({ ok: true });
}

/** 링크별 클릭 수 조회: GET /api/clicks */
export async function GET() {
  // cacheComponents 환경에서 빌드 시 프리렌더되지 않고, 매 요청마다 최신 값을 읽도록 합니다.
  await connection();

  const db = await getDb();
  if (!db) {
    return Response.json({ error: "MONGODB_URI not set" }, { status: 503 });
  }

  const docs = await db.collection<ClickDoc>("clicks").find().toArray();
  const counts = Object.fromEntries(docs.map((d) => [d._id, d.count]));

  return Response.json(
    links.map((link) => ({ id: link.id, title: link.title, clicks: counts[link.id] ?? 0 })),
    { headers: { "Cache-Control": "no-store" } },
  );
}
