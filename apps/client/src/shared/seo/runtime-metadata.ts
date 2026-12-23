import type { Metadata } from "next";

type SeoMetadataOverride = {
  title: string | null;
  description: string | null;
  canonical: string | null;
  robots: string | null;
  ogTitle: string | null;
  ogDescription: string | null;
};
type SeoMetadataResponse = {
  override: SeoMetadataOverride | null;
  connected: boolean;
};

const seoApiOrigin = "https://lab.byungsker.com";

async function readSeoMetadataOverride(path: string): Promise<SeoMetadataResponse> {
  const endpoint = new URL("/api/public/seo/", seoApiOrigin);
  endpoint.searchParams.set("site", "bookgolas");
  endpoint.searchParams.set("path", path);

  try {
    const response = await fetch(endpoint, {
      cache: "no-store",
      signal: AbortSignal.timeout(2_500),
    });
    if (!response.ok) return { override: null, connected: false };
    const body = (await response.json()) as { override?: SeoMetadataOverride | null };
    return { override: body.override ?? null, connected: true };
  } catch {
    return { override: null, connected: false };
  }
}

export async function runtimeSeoMetadata(path: string, defaults: Metadata): Promise<Metadata> {
  const { override, connected } = await readSeoMetadataOverride(path);
  const defaultTitle = typeof defaults.title === "string"
    ? defaults.title
    : defaults.title && "absolute" in defaults.title
      ? defaults.title.absolute
      : undefined;
  const title = override?.title ?? defaultTitle;
  const description = override?.description ?? defaults.description;
  const canonical = override?.canonical ?? defaults.alternates?.canonical;
  const openGraphTitle = override?.ogTitle ?? title;
  const openGraphDescription = override?.ogDescription ?? description;
  const openGraphUrl = typeof canonical === "string" || canonical instanceof URL ? canonical : undefined;
  const other = { ...defaults.other };
  delete other["byungsker-seo-runtime"];
  if (connected) other["byungsker-seo-runtime"] = "central-v1";

  return {
    ...defaults,
    title: title ? { absolute: title } : defaults.title,
    description,
    alternates: {
      ...defaults.alternates,
      canonical,
    },
    robots: override?.robots ?? defaults.robots,
    openGraph: {
      ...defaults.openGraph,
      title: openGraphTitle,
      description: openGraphDescription ?? undefined,
      url: openGraphUrl,
    },
    twitter: {
      ...defaults.twitter,
      card: "summary_large_image",
      title: openGraphTitle,
      description: openGraphDescription ?? undefined,
      images: defaults.twitter?.images ?? defaults.openGraph?.images,
    },
    other,
  };
}
