import React from 'react';
import { useNavigate } from 'react-router-dom';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';

/**
 * Aviso que se muestra cuando una pantalla necesita datos que se eligen en otra
 * (por ejemplo, al recargar con F5 una página de avance o de defensa).
 * @param {{ mensaje: string, destino: string, textoBoton?: string }} props
 */
const SinDatos = ({ mensaje, destino, textoBoton = "Volver" }) => {
    const navigate = useNavigate();

    return (
        <Col className="text-center py-5">
            <h1 className="mb-3">Sin datos para mostrar</h1>
            <p className="mb-4">{mensaje}</p>
            <Button className="tertiary_b button_1" onClick={() => navigate(destino)}>{textoBoton}</Button>
        </Col>
    );
}

export { SinDatos };
