const test = require('node:test');
const assert = require('node:assert/strict');
const {
  obtenerSecretoJwt,
  sanearSegmentoRuta,
  extensionPermitida
} = require('../src/lib/seguridad');

test('obtenerSecretoJwt devuelve el secreto configurado', () => {
  const anterior = process.env.JWT_SECRET;
  process.env.JWT_SECRET = 'a'.repeat(48);
  try {
    assert.equal(obtenerSecretoJwt(), 'a'.repeat(48));
  } finally {
    if (anterior === undefined) delete process.env.JWT_SECRET;
    else process.env.JWT_SECRET = anterior;
  }
});

test('obtenerSecretoJwt falla si el secreto falta o es corto', () => {
  const anterior = process.env.JWT_SECRET;
  delete process.env.JWT_SECRET;
  try {
    assert.throws(() => obtenerSecretoJwt(), /JWT_SECRET/);
    process.env.JWT_SECRET = 'corta';
    assert.throws(() => obtenerSecretoJwt(), /JWT_SECRET/);
  } finally {
    if (anterior !== undefined) process.env.JWT_SECRET = anterior;
  }
});

test('sanearSegmentoRuta elimina rutas relativas y caracteres peligrosos', () => {
  assert.equal(sanearSegmentoRuta('../../etc/passwd'), 'etcpasswd');
  assert.equal(sanearSegmentoRuta('..\\..\\Windows\\system32'), 'Windowssystem32');
  assert.equal(sanearSegmentoRuta('INGENIERÍA EN INFORMÁTICA'), 'INGENIERIAENINFORMATICA');
  assert.equal(sanearSegmentoRuta('proyecto_2024-01'), 'proyecto_2024-01');
  assert.equal(sanearSegmentoRuta(''), 'general');
  assert.equal(sanearSegmentoRuta(null, 'respaldo'), 'respaldo');
});

test('extensionPermitida acepta solo la lista blanca', () => {
  assert.equal(extensionPermitida('pdf'), true);
  assert.equal(extensionPermitida('.PDF'.slice(1)), true);
  assert.equal(extensionPermitida('docx'), true);
  assert.equal(extensionPermitida('exe'), false);
  assert.equal(extensionPermitida('js'), false);
  assert.equal(extensionPermitida('svg'), false);
  assert.equal(extensionPermitida(''), false);
  assert.equal(extensionPermitida(undefined), false);
});
