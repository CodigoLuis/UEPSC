const { test, expect } = require('@playwright/test');

const API = 'http://localhost:9633/api';
const CREDENCIALES = { username: 'e2e_admin', password: 'ClaveE2e123' };

async function iniciarSesion(page, usuario, clave) {
  await page.goto('/');
  await page.getByRole('textbox', { name: /nombre del usuario/i }).fill(usuario);
  await page.locator('input[type="password"]').fill(clave);
  await page.getByRole('button', { name: /entrar/i }).click();
}

test.beforeAll(async ({ request }) => {
  const loginOperador = await request.post(API + '/operator/session', {
    data: { username: 'operador14', password: 'admin14pnfi', pin: '10000001' },
  });
  expect(loginOperador.ok()).toBeTruthy();
  const { token } = await loginOperador.json();

  const crear = await request.post(API + '/operator/create_user', {
    headers: { 'uptos-auth-token': token },
    data: {
      username: CREDENCIALES.username,
      password: CREDENCIALES.password,
      type: '1',
      correo: 'e2e@ejemplo.com',
      telefono: '04140000001',
      pin: '10000001',
    },
  });
  if (!crear.ok()) {
    expect(await crear.text()).toMatch(/ya tiene|existe/i);
  }
});

test.describe('Escritorio', () => {
  test('la pantalla de inicio muestra el formulario y rechaza credenciales inválidas', async ({ page }) => {
    await iniciarSesion(page, 'usuario_invalido', 'ClaveMala123');
    await expect(page.getByText(/datos erróneos/i).first()).toBeVisible();
    await expect(page).toHaveURL(/\/$/);
  });

  test('un administrador inicia sesión y navega a Grupos ST desde el menú', async ({ page }) => {
    await iniciarSesion(page, CREDENCIALES.username, CREDENCIALES.password);
    await expect(page).toHaveURL(/\/admin\/home$/);
    await expect(page.getByText(/bienvenido/i).first()).toBeVisible();

    await page.locator('.accordion-button').filter({ hasText: 'Proyecto ST' }).first().click();
    await page.locator('a[href="/admin/st/groups"]').first().click();

    await expect(page).toHaveURL(/\/admin\/st\/groups$/);
    await expect(page.getByRole('heading', { name: /grupos socio tecnológico/i })).toBeVisible();

    const desborde = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(desborde).toBeLessThanOrEqual(1);
  });

  test('al recargar una ruta privada se conserva la pantalla', async ({ page }) => {
    await iniciarSesion(page, CREDENCIALES.username, CREDENCIALES.password);
    await expect(page).toHaveURL(/\/admin\/home$/);

    await page.locator('.accordion-button').filter({ hasText: 'Proyecto ST' }).first().click();
    await page.locator('a[href="/admin/st/groups"]').first().click();
    await expect(page).toHaveURL(/\/admin\/st\/groups$/);

    await page.reload();

    await expect(page).toHaveURL(/\/admin\/st\/groups$/);
    await expect(page.getByRole('heading', { name: /grupos socio tecnológico/i })).toBeVisible();
  });

  test('el currículum de estilos del tema está aplicado en el encabezado', async ({ page }) => {
    await page.goto('/');
    const fuente = await page.evaluate(() => getComputedStyle(document.body).fontFamily);
    expect(fuente.toLowerCase()).toContain('segoe ui');
  });
});

test.describe('Teléfono (390 x 844)', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('inicia sesión y abre el menú móvil hasta Grupos ST sin desborde horizontal', async ({ page }) => {
    await iniciarSesion(page, CREDENCIALES.username, CREDENCIALES.password);
    await expect(page).toHaveURL(/\/admin\/home$/);

    await page.locator('.img_TresLineas').first().click();
    await expect(page.locator('.modal_fixed')).toBeVisible();
    await page.locator('.modal_fixed .accordion-button').filter({ hasText: 'Proyecto ST' }).first().click();
    await page.locator('.modal_fixed a[href="/admin/st/groups"]').first().click();

    await expect(page).toHaveURL(/\/admin\/st\/groups$/);
    await expect(page.getByRole('heading', { name: /grupos socio tecnológico/i })).toBeVisible();

    const desborde = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(desborde).toBeLessThanOrEqual(1);
  });
});
