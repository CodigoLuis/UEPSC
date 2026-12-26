import React from 'react';
import { vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import AuthContext from '../contexts/autenticacion/authContext';
import ProtectedRoute from './ProtectedRoute';

function renderizar(auth, user) {
  return render(
    <MemoryRouter initialEntries={['/privada']}>
      <AuthContext.Provider value={auth}>
        <Routes>
          <Route path="/" element={<p>Inicio pÃºblico</p>} />
          <Route path="/privada" element={<ProtectedRoute user={user}><p>Contenido privado</p></ProtectedRoute>} />
          <Route path="/admin/home" element={<p>Inicio administrador</p>} />
          <Route path="/teacher_st/home" element={<p>Inicio docente</p>} />
        </Routes>
      </AuthContext.Provider>
    </MemoryRouter>
  );
}

describe('ProtectedRoute', () => {
  test('sin sesiÃ³n permite las rutas pÃºblicas', () => {
    renderizar({ authenticated: null, type: null, authenticatedUser: vi.fn() }, 'no_auth');
    expect(screen.getByText('Contenido privado')).toBeInTheDocument();
  });

  test('sin sesiÃ³n redirige una ruta privada al inicio', () => {
    renderizar({ authenticated: null, type: null, authenticatedUser: vi.fn() }, 'admin');
    expect(screen.queryByText('Contenido privado')).not.toBeInTheDocument();
    expect(screen.getByText('Inicio pÃºblico')).toBeInTheDocument();
  });

  test('un administrador autenticado entra a su ruta', () => {
    renderizar({ authenticated: true, type: 'admin', authenticatedUser: vi.fn() }, 'admin');
    expect(screen.getByText('Contenido privado')).toBeInTheDocument();
  });

  test('un docente no entra a una ruta de administrador y va a su inicio', () => {
    renderizar({ authenticated: true, type: 'docente_st', authenticatedUser: vi.fn() }, 'admin');
    expect(screen.queryByText('Contenido privado')).not.toBeInTheDocument();
    expect(screen.getByText('Inicio docente')).toBeInTheDocument();
  });
});
