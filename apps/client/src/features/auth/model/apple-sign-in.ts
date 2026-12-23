type AppleSignInOptions = {
  clientId: string;
  scope: string;
  redirectURI: string;
  state: string;
  nonce: string;
  usePopup: true;
};

export type AppleSignInSdk = {
  auth: {
    init: (options: AppleSignInOptions) => void;
    signIn: () => Promise<
      | {
          id_token?: string;
          state?: string;
          authorization?: {
            id_token?: string;
            state?: string;
          };
          error?: string;
        }
      | undefined
    >;
  };
};

export type AppleSignInRequest = {
  nonce: string;
  hashedNonce: string;
  state: string;
};

type AppleIdTokenAuthClient = {
  signInWithIdToken: (credentials: {
    provider: "apple";
    token: string;
    nonce: string;
  }) => Promise<{ error: { message: string } | null }>;
};

type AppleWindow = Window & { AppleID?: AppleSignInSdk };

const appleSignInScriptUrl =
  "https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/en_US/appleid.auth.js";
const productionOrigin = "https://bookgolas.byungsker.com";

let appleSignInSdkPromise: Promise<AppleSignInSdk> | null = null;

export function shouldUseAppleJsSignIn(origin: string): boolean {
  return origin === productionOrigin;
}

function createRandomValue(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function hashNonce(nonce: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(nonce));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export async function createAppleSignInRequest(): Promise<AppleSignInRequest> {
  const nonce = createRandomValue();
  return {
    nonce,
    hashedNonce: await hashNonce(nonce),
    state: createRandomValue(),
  };
}

export function loadAppleSignInSdk(): Promise<AppleSignInSdk> {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return Promise.reject(new Error("Apple sign-in is unavailable"));
  }

  const appleWindow = window as AppleWindow;
  if (appleWindow.AppleID) return Promise.resolve(appleWindow.AppleID);
  if (appleSignInSdkPromise) return appleSignInSdkPromise;

  const loadPromise = new Promise<AppleSignInSdk>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = appleSignInScriptUrl;
    script.async = true;
    script.onload = () => {
      if (appleWindow.AppleID) resolve(appleWindow.AppleID);
      else reject(new Error("Apple sign-in is unavailable"));
    };
    script.onerror = () => reject(new Error("Apple sign-in is unavailable"));
    document.head.appendChild(script);
  });
  const retryablePromise = loadPromise.catch((error: unknown) => {
    appleSignInSdkPromise = null;
    throw error;
  });
  appleSignInSdkPromise = retryablePromise;

  return retryablePromise;
}

export async function signInWithAppleJs(
  auth: AppleIdTokenAuthClient,
  apple: AppleSignInSdk,
  config: { clientId: string; redirectURI: string },
  request: AppleSignInRequest,
): Promise<{ error: { message: string } | null }> {
  apple.auth.init({
    clientId: config.clientId,
    scope: "name email",
    redirectURI: config.redirectURI,
    state: request.state,
    nonce: request.hashedNonce,
    usePopup: true,
  });
  const response = await apple.auth.signIn();

  const authorization = response?.authorization ?? response;
  if (response?.error) throw new Error(response.error);
  if (!authorization?.id_token || authorization.state !== request.state) {
    throw new Error("Apple sign-in response could not be verified");
  }

  return auth.signInWithIdToken({
    provider: "apple",
    token: authorization.id_token,
    nonce: request.nonce,
  });
}
