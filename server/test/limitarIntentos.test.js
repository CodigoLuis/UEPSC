const test = require('node:test');
const assert = require('node:assert/strict');
const limitarIntentos = require('../src/middleware/limitarIntentos');

function crearRespuesta() {
  const res = {
    statusCode: 200,
    headers: {},
    cuerpo: null,
    setHeader(nombre, valor) { this.headers[nombre] = valor; },
    status(codigo) { this.statusCode = codigo; return this; },
    json(datos) { this.cuerpo = datos; return this; }
  };
  return res;
}

test('permite las primeras peticiones y bloquea al superar el máximo', () => {
  const middleware = limitarIntentos({ ventanaMs: 60000, maximo: 2 });
  const req = { ip: '10.0.0.1', socket: {} };

  let pasos = 0;
  middleware(req, crearRespuesta(), () => { pasos += 1; });
  middleware(req, crearRespuesta(), () => { pasos += 1; });
  assert.equal(pasos, 2);

  const res = crearRespuesta();
  middleware(req, res, () => { pasos += 1; });
  assert.equal(pasos, 2);
  assert.equal(res.statusCode, 429);
  assert.ok(res.headers['Retry-After']);
  assert.match(res.cuerpo.message, /Demasiados intentos/);
});

test('cuenta cada IP por separado', () => {
  const middleware = limitarIntentos({ ventanaMs: 60000, maximo: 1 });
  let pasos = 0;

  middleware({ ip: '10.0.0.2' }, crearRespuesta(), () => { pasos += 1; });
  middleware({ ip: '10.0.0.3' }, crearRespuesta(), () => { pasos += 1; });

  assert.equal(pasos, 2);
});
