import { runScrapeCycle } from "../src/cron.js";
import { closeDatabase } from "../src/db/client.js";
import { logger } from "../src/utils/logger.js";
import { isCronAuthorized } from "../src/utils/cronAuth.js";

export const config = {
  maxDuration: 300,
};

export default async function handler(
  req: { method?: string; headers: Record<string, string | string[] | undefined> },
  res: {
    status: (code: number) => {
      json: (body: unknown) => void;
      end: (body?: string) => void;
    };
  },
): Promise<void> {
  if (req.method && req.method !== "GET" && req.method !== "POST") {
    res.status(405).end("Method not allowed");
    return;
  }

  if (!isCronAuthorized(req.headers.authorization, process.env.CRON_SECRET)) {
    res.status(401).json({ ok: false, error: "Unauthorized" });
    return;
  }

  try {
    const result = await runScrapeCycle();
    res.status(200).json({ ok: true, result });
  } catch (error) {
    logger.error({ error }, "Vercel cron handler failed");
    res.status(500).json({
      ok: false,
      error: "Internal server error",
    });
  } finally {
    await closeDatabase();
  }
}
