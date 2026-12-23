import { describe, expect, it, vi } from "vitest";
import {
  createAppleSignInRequest,
  shouldUseAppleJsSignIn,
  signInWithAppleJs,
  type AppleSignInSdk,
} from "./apple-sign-in";

describe("Apple ID token sign-in", () => {
  it("uses Apple ID token sign-in only on the production web origin", () => {
    expect(shouldUseAppleJsSignIn("https://bookgolas.byungsker.com")).toBe(true);
    expect(shouldUseAppleJsSignIn("https://book-golas-preview.vercel.app")).toBe(false);
    expect(shouldUseAppleJsSignIn("http://localhost:3000")).toBe(false);
  });

  it("sends a hashed nonce to Apple and the original nonce with the ID token to Supabase", async () => {
    const auth = {
      signInWithIdToken: vi.fn().mockResolvedValue({ error: null }),
    };
    let appleOptions: Parameters<AppleSignInSdk["auth"]["init"]>[0] | undefined;
    const apple: AppleSignInSdk = {
      auth: {
        init: vi.fn((options) => {
          appleOptions = options;
        }),
        signIn: vi.fn(async () => {
          return {
            id_token: "apple-id-token",
            state: appleOptions?.state,
          };
        }),
      },
    };
    const request = await createAppleSignInRequest();

    const result = await signInWithAppleJs(auth, apple, {
      clientId: "com.bookgolas.app.sign.in.apple",
      redirectURI: "https://bookgolas.byungsker.com/ko/auth/callback",
    }, request);

    expect(result.error).toBeNull();
    expect(appleOptions).toMatchObject({
      clientId: "com.bookgolas.app.sign.in.apple",
      scope: "name email",
      redirectURI: "https://bookgolas.byungsker.com/ko/auth/callback",
      usePopup: true,
    });
    expect(appleOptions?.nonce).toMatch(/^[a-f0-9]{64}$/);
    expect(auth.signInWithIdToken).toHaveBeenCalledWith({
      provider: "apple",
      token: "apple-id-token",
      nonce: request.nonce,
    });

    const digest = await crypto.subtle.digest(
      "SHA-256",
      new TextEncoder().encode(request.nonce),
    );
    const expectedHash = Array.from(new Uint8Array(digest), (byte) =>
      byte.toString(16).padStart(2, "0"),
    ).join("");
    expect(appleOptions?.nonce).toBe(expectedHash);
  });

  it("rejects an Apple response with a different state before exchanging its token", async () => {
    const auth = {
      signInWithIdToken: vi.fn().mockResolvedValue({ error: null }),
    };
    const apple: AppleSignInSdk = {
      auth: {
        init: vi.fn(),
        signIn: vi.fn(async () => ({
          authorization: {
            id_token: "apple-id-token",
            state: "unexpected-state",
          },
        })),
      },
    };
    const request = await createAppleSignInRequest();

    await expect(
      signInWithAppleJs(auth, apple, {
        clientId: "com.bookgolas.app.sign.in.apple",
        redirectURI: "https://bookgolas.byungsker.com/ko/auth/callback",
      }, request),
    ).rejects.toThrow("Apple sign-in response could not be verified");
    expect(auth.signInWithIdToken).not.toHaveBeenCalled();
  });
});
