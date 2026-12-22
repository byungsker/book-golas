import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

export const dynamic = "force-static";

export async function GET() {
  const bundlePath = resolve(process.cwd(), "node_modules/swagger-ui-dist/swagger-ui-bundle.js");
  const bundle = await readFile(bundlePath);

  return new Response(bundle, {
    headers: {
      "Cache-Control": "public, max-age=31536000, immutable",
      "Content-Type": "application/javascript; charset=utf-8",
    },
  });
}
