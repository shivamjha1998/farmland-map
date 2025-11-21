export const WAGRI_BASE_URL = 'https://api.wagri2.net';

export const WAGRI_CLIENT_ID = process.env.EXPO_PUBLIC_WAGRI_CLIENT_ID ?? '';
export const WAGRI_CLIENT_SECRET = process.env.EXPO_PUBLIC_WAGRI_CLIENT_SECRET ?? '';
export const USE_MOCK = process.env.EXPO_PUBLIC_USE_MOCK === 'true';

if (!USE_MOCK && (!WAGRI_CLIENT_ID || !WAGRI_CLIENT_SECRET)) {
  console.warn(
    'WAGRI_CLIENT_ID / WAGRI_CLIENT_SECRET are not set. ' +
      'Set EXPO_PUBLIC_WAGRI_CLIENT_ID / EXPO_PUBLIC_WAGRI_CLIENT_SECRET.'
  );
}
