import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const RESOURCES_PATH = path.join(process.cwd(), "src", "data", "resources.ts");

function updateResourceLine(
  line: string,
  updater: (id: number, body: string) => string
): string {
  const match = line.match(/^(\s*\{\s*id:\s*(\d+),)(.*?)(\s*\},?\s*)$/);
  if (!match) return line;
  const [, prefix, idStr, body, suffix] = match;
  const id = Number(idStr);
  return `${prefix}${updater(id, body)}${suffix}`;
}

function stripProp(body: string, prop: string): string {
  return body.replace(new RegExp(`,\\s*${prop}:\\s*[^,}]+`, "g"), "");
}

export async function POST(req: NextRequest) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Dev mode only" }, { status: 403 });
  }

  try {
    const payload = await req.json();
    const raw = await fs.readFile(RESOURCES_PATH, "utf8");
    const lines = raw.split(/\r?\n/);

    if (payload.action === "toggle" && typeof payload.id === "number") {
      const targetId = payload.id;
      const existingOrders = lines
        .map((l) => l.match(/chefsOrder:\s*(\d+)/)?.[1])
        .filter(Boolean)
        .map(Number);
      const nextOrder = existingOrders.length > 0 ? Math.max(...existingOrders) + 1 : 1;

      const updated = lines.map((line) =>
        updateResourceLine(line, (id, body) => {
          if (id !== targetId) return body;
          const isCurrentlyChef = /chefsChoice:\s*true/.test(body);
          let nextBody = stripProp(stripProp(body, "chefsChoice"), "chefsOrder");
          if (!isCurrentlyChef) {
            nextBody = `${nextBody}, chefsChoice: true, chefsOrder: ${nextOrder}`;
          }
          return nextBody;
        })
      );

      await fs.writeFile(RESOURCES_PATH, updated.join("\n"), "utf8");
      return NextResponse.json({ ok: true });
    }

    if (payload.action === "reorder" && Array.isArray(payload.orderedIds)) {
      const orderMap = new Map<number, number>();
      payload.orderedIds.forEach((id: unknown, idx: number) => {
        if (typeof id === "number") orderMap.set(id, idx + 1);
      });

      const updated = lines.map((line) =>
        updateResourceLine(line, (id, body) => {
          const order = orderMap.get(id);
          if (order === undefined) return body;
          let nextBody = stripProp(stripProp(body, "chefsChoice"), "chefsOrder");
          return `${nextBody}, chefsChoice: true, chefsOrder: ${order}`;
        })
      );

      await fs.writeFile(RESOURCES_PATH, updated.join("\n"), "utf8");
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (err) {
    console.error("Failed to update resources.ts:", err);
    return NextResponse.json({ error: "Failed to update resources.ts" }, { status: 500 });
  }
}
