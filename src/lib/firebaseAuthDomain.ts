const AUTH_HOST =
  /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:[a-z]{2,63}|xn--[a-z0-9](?:[a-z0-9-]{0,57}[a-z0-9])?)$/i;

export function firebaseAuthOrigin(domain: string): string {
  const value = domain.trim().toLowerCase();
  return value.length <= 253 && AUTH_HOST.test(value) ? `https://${value}` : '';
}
