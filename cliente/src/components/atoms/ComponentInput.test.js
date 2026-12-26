import React from 'react';
import { vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { ComponentInput } from './ComponentInput';

describe('ComponentInput', () => {
  test('muestra la etiqueta y el valor inicial del campo', () => {
    render(
      <ComponentInput
        textLabel="Nombre del usuario"
        name="usuario"
        estado={{ campo: 'admin_uepsc', valido: true }}
        cambiarEstado={() => {}}
      />
    );
    expect(screen.getByText('Nombre del usuario')).toBeInTheDocument();
    expect(screen.getByRole('textbox')).toHaveValue('admin_uepsc');
  });

  test('llama a cambiarEstado con el nuevo valor al escribir', () => {
    const cambiarEstado = vi.fn();
    render(
      <ComponentInput
        name="usuario"
        estado={{ campo: '', valido: null }}
        cambiarEstado={cambiarEstado}
      />
    );
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'nuevo usuario' } });
    expect(cambiarEstado).toHaveBeenCalledWith({ campo: 'nuevo usuario', valido: null });
  });

  test('marca el campo como invÃ¡lido si no cumple la expresiÃ³n regular', () => {
    const cambiarEstado = vi.fn();
    render(
      <ComponentInput
        name="correo"
        estado={{ campo: 'correo-malo', valido: true }}
        cambiarEstado={cambiarEstado}
        expresionRegular={/^[^@]+@[^@]+\.[a-z]{2,}$/i}
      />
    );
    fireEvent.keyUp(screen.getByRole('textbox'));
    expect(cambiarEstado).toHaveBeenCalledWith({ campo: 'correo-malo', valido: false });
  });

  test('acepta un campo vÃ¡lido segÃºn la expresiÃ³n regular', () => {
    const cambiarEstado = vi.fn();
    render(
      <ComponentInput
        name="correo"
        estado={{ campo: 'ana@ejemplo.com', valido: false }}
        cambiarEstado={cambiarEstado}
        expresionRegular={/^[^@]+@[^@]+\.[a-z]{2,}$/i}
      />
    );
    fireEvent.blur(screen.getByRole('textbox'));
    expect(cambiarEstado).toHaveBeenCalledWith({ campo: 'ana@ejemplo.com', valido: true });
  });

  test('muestra el estilo de error cuando el campo es invÃ¡lido', () => {
    render(
      <ComponentInput
        name="usuario"
        bootStrap="form-control"
        estado={{ campo: 'x', valido: false }}
        cambiarEstado={() => {}}
      />
    );
    expect(screen.getByRole('textbox').className).toContain('border-danger');
  });
});
