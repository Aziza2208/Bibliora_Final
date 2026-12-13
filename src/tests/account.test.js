import { describe, it, expect } from 'vitest';
import { passwordHash, validateAccount } from '../utils/account.js';

describe('account utilities', () => {
  it('validates the register and sign-in forms', () => {
    expect(validateAccount({ name: '', email: 'bad', password: '123' }, true)).toEqual({
      name: 'Enter your name.',
      email: 'Enter a valid email.',
      password: 'Use at least 6 characters.',
    });
    // Sign-in does not ask for a name.
    expect(validateAccount({ email: 'demo@example.com', password: 'demo-pass' }, false)).toEqual(
      {}
    );
  });

  it('hashes passwords with a salt instead of storing them', async () => {
    const first = await passwordHash('demo-pass', 'salt-a');
    expect(first).toMatch(/^[0-9a-f]{64}$/);
    expect(first).not.toContain('demo-pass');
    expect(await passwordHash('demo-pass', 'salt-a')).toBe(first);
    expect(await passwordHash('demo-pass', 'salt-b')).not.toBe(first);
  });
});
