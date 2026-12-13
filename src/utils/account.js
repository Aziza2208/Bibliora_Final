// Local educational account only: never use a real password in this demo.
export async function passwordHash(password, salt) {
  const bytes = new TextEncoder().encode(`${salt}:${password}`);
  const hash = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(hash), (b) => b.toString(16).padStart(2, '0')).join('');
}
export function validateAccount({ name = '', email, password }, register) {
  const errors = {};
  if (register && name.trim().length < 2) errors.name = 'Enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Enter a valid email.';
  if (password.length < 6) errors.password = 'Use at least 6 characters.';
  return errors;
}
