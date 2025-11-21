import { WAGRI_BASE_URL, WAGRI_CLIENT_ID, WAGRI_CLIENT_SECRET } from '../config/wagriConfig';
export const USE_MOCK = process.env.EXPO_PUBLIC_USE_MOCK === 'true';

let cachedToken: string | null = null;
let tokenExpiresAt = 0; // epoch seconds

export async function getWagriToken(): Promise<string> {
  const now = Date.now() / 1000;

  // reuse token if not about to expire (60s safety margin)
  if (cachedToken && now < tokenExpiresAt - 60) {
    return cachedToken;
  }

  if (!USE_MOCK && (!WAGRI_CLIENT_ID || !WAGRI_CLIENT_SECRET)) {
    throw new Error('WAGRI client_id / client_secret not configured');
  }

  const body =
    `grant_type=client_credentials` +
    `&client_id=${encodeURIComponent(WAGRI_CLIENT_ID)}` +
    `&client_secret=${encodeURIComponent(WAGRI_CLIENT_SECRET)}`;

  const res = await fetch(`${WAGRI_BASE_URL}/token`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to fetch WAGRI token: ${res.status} ${text}`);
  }

  const json = (await res.json()) as {
    access_token: string;
    token_type: string;
    expires_in: number;
  };

  cachedToken = json.access_token;
  tokenExpiresAt = now + (json.expires_in ?? 3600);

  return cachedToken!;
}
