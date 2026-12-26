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
          <Route path="/" element={<p>Inicio público</p>} />
          <Route path="/privada" element={<ProtectedRoute user={user}><p>Contenido privado</p></ProtectedRoute>} />
          <Route path="/admin/home" element={<p>Inicio administrador</p>} />
          <Route path="/teacher_st/home" element={<p>Inicio docente</p>} />
        </Routes>
      </AuthContext.Provider>
    </MemoryRouter>
  );
}

describe('ProtectedRoute', () => {
  test('mientras valida la sesión muestra el aviso de carga sin redirigir', () => {
    const authenticatedUser = vi.fn();
    renderizar({ authenticated: null, type: null, authenticatedUser }, 'admin');
    expect(screen.getByText('Cargando…')).toBeInTheDocument();
    expect(screen.queryByText('Contenido privado')).not.toBeInTheDocument();
    expect(screen.queryByText('Inicio público')).not.toBeInTheDocument();
    expect(authenticatedUser).toHaveBeenCalled();
  });

  test('sin sesión permite las rutas públicas', () => {
    renderizar({ authenticated: false, type: null, authenticatedUser: vi.fn() }, 'no_auth');
    expect(screen.getByText('Contenido privado')).toBeInTheDocument();
  });

  test('sin sesión redirige una ruta privada al inicio', () => {
    renderizar({ authenticated: false, type: null, authenticatedUser: vi.fn() }, 'admin');
    expect(screen.queryByText('Contenido privado')).not.toBeInTheDocument();
    expect(screen.getByText('Inicio público')).toBeInTheDocument();
  });

  test('un administrador autenticado entra a su ruta sin volver a validar', () => {
    const authenticatedUser = vi.fn();
    renderizar({ authenticated: true, type: 'admin', authenticatedUser }, 'admin');
    expect(screen.getByText('Contenido privado')).toBeInTheDocument();
    expect(authenticatedUser).not.toHaveBeenCalled();
  });

  test('un docente no entra a una ruta de administrador y va a su inicio', () => {
    renderizar({ authenticated: true, type: 'docente_st', authenticatedUser: vi.fn() }, 'admin');
    expect(screen.queryByText('Contenido privado')).not.toBeInTheDocument();
    expect(screen.getByText('Inicio docente')).toBeInTheDocument();
  });
});
