import React from 'react';
import { vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { ComponentTextarea } from './ComponentTextarea';

describe('ComponentTextarea', () => {
  test('muestra la etiqueta y el valor actual', () => {
    render(
      <ComponentTextarea
        textLabel="TÃ­tulo del proyecto"
        name="tituloProyecto"
        estado={{ campo: 'Proyecto de prueba', valido: true }}
        cambiarEstado={() => {}}
      />
    );
    expect(screen.getByText('TÃ­tulo del proyecto')).toBeInTheDocument();
    expect(screen.getByRole('textbox')).toHaveValue('Proyecto de prueba');
  });

  test('actualiza el estado al escribir', () => {
    const cambiarEstado = vi.fn();
    render(
      <ComponentTextarea
        name="tituloProyecto"
        estado={{ campo: '', valido: null }}
        cambiarEstado={cambiarEstado}
      />
    );
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Nuevo tÃ­tulo' } });
    expect(cambiarEstado).toHaveBeenCalledWith({ campo: 'Nuevo tÃ­tulo', valido: null });
  });
});
