import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getConsumerPath, getSafeNextPath, isConsumerLocale } from "@/shared/routing";
import { getSupabasePublicConfig } from "@/shared/api/supabase/index.server";

function callbackErrorResponse(
  request: NextRequest,
  locale: "ko" | "en",
  nextPath: string,
  error: "auth_callback" | "oauth_cancelled" | "oauth_provider",
  sessionResponse?: NextResponse,
) {
  const errorUrl = new URL(getConsumerPath(locale, "/auth/sign-in"), request.url);
  errorUrl.searchParams.set("error", error);
  errorUrl.searchParams.set("returnTo", nextPath);
  const response = NextResponse.redirect(errorUrl);
  response.headers.set("Cache-Control", "private, no-store");
  for (const cookie of sessionResponse?.cookies.getAll() ?? []) response.cookies.set(cookie);
  return response;
}

function getSafeOAuthErrorCode(value: string | null): string {
  const normalized = value?.toLowerCase();
  return normalized && /^[a-z0-9_-]{1,80}$/.test(normalized) ? normalized : "unrecognized";
}

export async function getAuthCallback(
  request: NextRequest,
  context: { params: Promise<{ locale: string }> },
) {
  const { locale: rawLocale } = await context.params;
  const locale = isConsumerLocale(rawLocale) ? rawLocale : "ko";
  const returnTargets = request.nextUrl.searchParams.getAll("returnTo");
  const nextPath = getSafeNextPath(
    locale,
    returnTargets.length === 1 ? returnTargets[0] : undefined,
  );
  const providerError = request.nextUrl.searchParams.get("error");
  if (providerError) {
    const provider = request.nextUrl.searchParams.get("provider");
    console.warn("OAuth provider callback failed", {
      provider: provider === "google" || provider === "apple" ? provider : "unknown",
      error: getSafeOAuthErrorCode(providerError),
      errorCode: getSafeOAuthErrorCode(request.nextUrl.searchParams.get("error_code")),
    });
    return callbackErrorResponse(
      request,
      locale,
      nextPath,
      providerError === "access_denied" ? "oauth_cancelled" : "oauth_provider",
    );
  }

  const code = request.nextUrl.searchParams.get("code");
  if (!code) {
    return callbackErrorResponse(request, locale, nextPath, "auth_callback");
  }

  const response = NextResponse.redirect(
    new URL(nextPath, request.url),
  );
  response.headers.set("Cache-Control", "private, no-store");

  let publicConfig: ReturnType<typeof getSupabasePublicConfig>;
  try {
    publicConfig = getSupabasePublicConfig();
  } catch {
    return callbackErrorResponse(request, locale, nextPath, "oauth_provider", response);
  }

  const { url, anonKey } = publicConfig;
  const supabase = createServerClient(url, anonKey, {
    auth: {
      autoRefreshToken: true,
      detectSessionInUrl: false,
      flowType: "pkce",
      persistSession: true,
    },
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        for (const { name, value } of cookiesToSet) {
          request.cookies.set(name, value);
        }
        for (const { name, value, options } of cookiesToSet) {
          response.cookies.set(name, value, options);
        }
      },
    },
  });

  try {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) {
      return callbackErrorResponse(request, locale, nextPath, "auth_callback", response);
    }
    return response;
  } catch {
    return callbackErrorResponse(request, locale, nextPath, "auth_callback", response);
  }
}
