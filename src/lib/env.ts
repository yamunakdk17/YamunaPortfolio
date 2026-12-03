export const isMysqlConfigured = () =>
  Boolean(process.env.DB_HOST && process.env.DB_NAME && process.env.DB_USER);

export const uploadDir = () => process.env.UPLOAD_DIR || './uploads';

export function authSecret(): Uint8Array {
  const secret = process.env.AUTH_SECRET || '';
  if (secret.length < 32) {
    throw new Error('AUTH_SECRET must be set to a random string of at least 32 characters.');
  }
  return new TextEncoder().encode(secret);
}
