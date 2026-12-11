export const MEMBER_AUTH_SALT = 'perdalamexcel_v1';
export const DEFAULT_MEMBER_PASSWORD_HASH =
  '38019558b44da7889898b98f34f05bfef90c5dc74f9c24f682a2a1a391ff6911';

export interface MemberSession {
  memberId: string;
  name: string;
  email: string;
  tier: 'Gratis' | 'Pro Member' | 'Admin';
  token: string;
  loggedInAt: string;
  expiresAt: number;
}

export async function hashMemberPassword(password: string): Promise<string> {
  const input = `${MEMBER_AUTH_SALT}:${password}`;
  const data = new TextEncoder().encode(input);
  const digest = await globalThis.crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function generateSessionToken(): string {
  const bytes = new Uint8Array(24);
  globalThis.crypto.getRandomValues(bytes);
  return `pe_${Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')}`;
}
