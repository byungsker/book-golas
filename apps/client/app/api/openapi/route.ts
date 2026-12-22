import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

export const dynamic = "force-static";

export async function GET() {
  const specificationPath = resolve(process.cwd(), "../../agent-api/openapi.yaml");
  const specification = await readFile(specificationPath, "utf8");

  return new Response(specification, {
    headers: {
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
      "Content-Disposition": 'inline; filename="bookgolas-agent-api-openapi.yaml"',
      "Content-Type": "application/yaml; charset=utf-8",
    },
  });
}
