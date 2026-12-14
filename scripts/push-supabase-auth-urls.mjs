const projectRef = process.env.SUPABASE_PROJECT_REF;
const accessToken = process.env.SUPABASE_ACCESS_TOKEN;

if (projectRef !== "enyxrgxixrnoazzgqyyd" || !accessToken) {
  throw new Error("운영 Supabase 프로젝트 정보가 없거나 올바르지 않습니다.");
}

const allowedUrls = [
  "https://bookgolas.byungsker.com/**",
  "https://book-golas.vercel.app/**",
  "https://*-lbo728s-projects.vercel.app/**",
  "http://localhost:3000/**",
  "bookgolas://login-callback",
  "bookgolas://reset-callback",
];

const endpoint = `https://api.supabase.com/v1/projects/${projectRef}/config/auth`;
const headers = {
  Authorization: `Bearer ${accessToken}`,
  "Content-Type": "application/json",
};

const current = await fetch(endpoint, { headers });

if (!current.ok) {
  throw new Error(`Supabase 인증 설정 조회 실패 (HTTP ${current.status}).`);
}

const currentConfig = await current.json();
const mergedAllowedUrls = new Set([
  ...String(currentConfig.uri_allow_list ?? "")
    .split(",")
    .map((url) => url.trim())
    .filter(Boolean),
  ...allowedUrls,
]);

const config = {
  site_url: "https://bookgolas.byungsker.com",
  uri_allow_list: [...mergedAllowedUrls].join(","),
};

const update = await fetch(endpoint, {
  method: "PATCH",
  headers,
  body: JSON.stringify(config),
});

if (!update.ok) {
  throw new Error(`Supabase 인증 URL 적용 실패 (HTTP ${update.status}).`);
}

const readback = await fetch(endpoint, { headers });

if (!readback.ok) {
  throw new Error(`Supabase 인증 URL 재확인 실패 (HTTP ${readback.status}).`);
}

const appliedConfig = await readback.json();
const appliedUrls = new Set(
  String(appliedConfig.uri_allow_list ?? "")
    .split(",")
    .map((url) => url.trim()),
);

if (
  appliedConfig.site_url !== config.site_url ||
  [...mergedAllowedUrls].some((url) => !appliedUrls.has(url))
) {
  throw new Error("Supabase 인증 URL 설정이 요청한 값과 일치하지 않습니다.");
}

console.log("운영 Supabase 인증 URL을 적용하고 확인했습니다.");
