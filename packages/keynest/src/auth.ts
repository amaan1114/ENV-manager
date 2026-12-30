import { requestData } from "./request.js";

// Signs the machine in and returns its short-lived access token.
export async function getAccessToken(
  apiUrl: string,
  clientId: string,
  clientSecret: string,
) {
  const data = await requestData<{ token: string }>(
    `${apiUrl}/machines/token`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ clientId, clientSecret }),
    },
    "Authentication failed",
  );

  return data.token;
}
