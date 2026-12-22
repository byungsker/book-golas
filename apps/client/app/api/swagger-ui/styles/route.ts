import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

export const dynamic = "force-static";

export async function GET() {
  const stylesheetPath = resolve(process.cwd(), "node_modules/swagger-ui-dist/swagger-ui.css");
  const stylesheet = await readFile(stylesheetPath);

  return new Response(stylesheet, {
    headers: {
      "Cache-Control": "public, max-age=31536000, immutable",
      "Content-Type": "text/css; charset=utf-8",
    },
  });
}
