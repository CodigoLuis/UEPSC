import { describe, test, expect, beforeEach } from 'vitest';
import authReducer from './authReducer';

const inicial = { token: null, authenticated: null, type: null, user: null };

describe('authReducer', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('SUCCESSFUL_LOGIN guarda la sesión en localStorage y autentica', () => {
    const estado = authReducer(inicial, {
      type: 'SUCCESSFUL_LOGIN',
      payload: { token: 'abc', type: 'admin' },
    });
    expect(estado.authenticated).toBe(true);
    expect(estado.type).toBe('admin');
    expect(JSON.parse(localStorage.getItem('token')).token).toBe('abc');
  });

  test('NO_SESSION deja la aplicación sin sesión pero validada', () => {
    const estado = authReducer(
      { token: 'abc', authenticated: true, type: 'admin', user: { id: 1 } },
      { type: 'NO_SESSION' }
    );
    expect(estado.authenticated).toBe(false);
    expect(estado.token).toBeNull();
    expect(estado.type).toBeNull();
    expect(estado.user).toBeNull();
  });
});
