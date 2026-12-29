import { createHash, randomBytes } from "node:crypto";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { env } from "../../config/env.js";

const { issuer, clientId, clientSecret, redirectUri } = env.kael;

// Kael's public keys, used to check that a token really came from Kael.
const jwks = createRemoteJWKSet(new URL(`${issuer}/.well-known/jwks.json`));

const randomString = () => randomBytes(32).toString("base64url");

// Builds the Kael login URL and the values we must remember until the callback.
export function createLoginRequest() {
  const state = randomString();
  const nonce = randomString();
  const verifier = randomString();
  const challenge = createHash("sha256").update(verifier).digest("base64url");

  const url = new URL(`${issuer}/oidc/authorize`);
  url.search = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: "code",
    scope: "openid profile email",
    state,
    nonce,
    code_challenge: challenge,
    code_challenge_method: "S256",
  }).toString();

  return { url: url.toString(), state, nonce, verifier };
}

// Swaps the one-time code from the callback for tokens.
export async function exchangeCode(code: string, verifier: string) {
  const response = await fetch(`${issuer}/oidc/token`, {
    method: "POST",
    body: new URLSearchParams({
      grant_type: "authorization_code",
      code,
      redirect_uri: redirectUri,
      client_id: clientId,
      client_secret: clientSecret,
      code_verifier: verifier,
    }),
  });

  if (!response.ok) {
    throw new Error(`Kael token request failed: ${await response.text()}`);
  }

  return (await response.json()) as {
    access_token: string;
    id_token: string;
    expires_in: number;
  };
}

// The ID token says who logged in.
export async function verifyIdToken(token: string) {
  const { payload } = await jwtVerify<{
    nonce?: string;
    email?: string;
    email_verified?: boolean;
  }>(token, jwks, { issuer, audience: clientId, typ: "JWT" });
  return payload;
}

// The access token proves a request comes from a logged-in user.
export async function verifyAccessToken(token: string) {
  const { payload } = await jwtVerify(token, jwks, {
    issuer,
    audience: clientId,
    typ: "at+jwt",
  });
  return payload;
}

export function createLogoutUrl(idToken: string) {
  const url = new URL(`${issuer}/oidc/logout`);
  url.searchParams.set("id_token_hint", idToken);
  url.searchParams.set("post_logout_redirect_uri", env.appUrl);
  return url.toString();
}
