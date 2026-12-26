# Informe de calidad — UEPSC

Revisión: diciembre de 2026
Norma base: **ISO/IEC 25010 (SQuaRE)**
Alcance de esta revisión: endurecimiento básico del servidor, repositorio y documentación.

---

## Puerta 1 — Inicio

| Requisito | Estado | Evidencia |
|---|---|---|
| Modelo de calidad declarado | Cumplido | `README.md` → «Estándares aplicados» |
| Arquitectura declarada | Cumplido | Cliente React / API Express / PostgreSQL / API simulada |
| Estructura del repositorio | Cumplido | `cliente/`, `server/`, `apiPrueba/`, `DB/` |
| Documentación de instalación y entorno | Cumplido | `README.md`, `.env.example` en cliente y servidor |
| Configuración de entorno sin secretos en el repositorio | Cumplido | `.gitignore` raíz, `server/.gitignore`, `cliente/.gitignore` |

---

## Puerta 2 — Cierre de esta iteración

### 1. Pruebas ejecutadas

| Prueba | Herramienta | Resultado |
|---|---|---|
| Sintaxis de archivos modificados del servidor | `node --check` | 9 de 9 correctos |
| Sintaxis de todos los `.js` del servidor | `node --check` | 0 errores |
| Pruebas unitarias de seguridad y limitador de intentos | `node --test` | **6/6 en verde** |
| Creación de base y carga de `DB/CEPSC.sql` | PostgreSQL 18.3 | 27 tablas, 32 llaves foráneas |
| `GET /api/salud` | Servidor en ejecución | `{"servicio":"ok","baseDatos":"ok"}` |
| Login de operador con API simulada | `POST /api/operator/session` | Token emitido |
| Crear usuario desde operador | `POST /api/operator/create_user` | Creado |
| Login de usuario y sesión | `POST /api/auth/session` + `GET /api/session/user` | Correcto |
| Clave incorrecta / sin token / ruta inexistente | Peticiones HTTP | 400 / 401 / 404 |
| Subida con extensión no permitida (`.html`) | `POST /api/session/save_defense_file_st` | 400 rechazada |
| Subida con encabezado `../../evil` | Igual | Ruta saneada a `INGENIERIAENINFORMATICA/evil` |
| Subida válida `.txt` | Igual | 200, archivo guardado |
| JSON mal formado | `POST /api/auth/session` | 400 con mensaje claro (antes 500) |
| Límite de intentos de login | 22 peticiones fallidas seguidas | 20 respuestas 400 y luego 429 |
| Compilación del cliente | `npm run build` | Build generado (64 archivos). Quedan advertencias de ESLint de código existente |
| Carga de la pantalla de login en navegador | `http://localhost:3699` | Renderiza; sin errores de CORS con el origen configurado |

> Datos de prueba creados durante la verificación (usuario de prueba, archivos subidos y
> registros de auditoría) fueron eliminados al terminar. Se conserva la base `CEPSC` con
> el esquema y el operador inicial definido en `server/.env`.

Pruebas incluidas en `server/test/`:

- `seguridad.test.js`: lectura del secreto JWT, rechazo si falta o es corto, saneamiento de
  rutas (`../../etc/passwd`, rutas de Windows, acentos) y lista blanca de extensiones.
- `limitarIntentos.test.js`: límite de peticiones por IP, respuesta 429 con `Retry-After` y
  conteo independiente por IP.

### 2. Revisiones aplicadas en esta iteración

| Área | Hallazgo | Corrección |
|---|---|---|
| Secretos | Firma JWT escrita en el código (`middleware/auth.js`, `authController.js`, `authOperatorController.js`) | Movida a `JWT_SECRET` (obligatoria, mínimo 32 caracteres) |
| Credenciales | `server/.env` con contraseña de PostgreSQL no estaba ignorado por Git | Añadido a `.gitignore` raíz y de servidor; `.env.example` con marcadores |
| Semilla de operador | Contraseña inicial escrita en el código de la semilla | Se lee de `OPERADOR_USUARIO` y `OPERADOR_CLAVE_INICIAL` |
| Subidas de archivos | Sin límite de tamaño ni tipo; carpeta tomada de un encabezado HTTP | Lista blanca de extensiones, máximo 10 MB, carpetas saneadas y ruta absoluta |
| Base de datos | Se abría una conexión nueva por consulta y los errores no respondían al cliente | Pool de conexiones (`pg.Pool`) reutilizado y respuesta controlada en error |
| API UPTOS | Peticiones sin tiempo límite | `timeout` de 8 segundos |
| Cabeceras | Sin encabezados de seguridad | `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`; `x-powered-by` desactivado |
| Fuerza bruta | Sin límite de intentos en login | 20 peticiones por IP cada 15 minutos en `/api/auth/session` y `/api/operator/session` |
| Robustez | Sin manejador central de errores y sin `404` JSON | Manejador de errores, ruta no encontrada y `/api/salud` |
| Dependencias | `fs` y `path` declarados como paquetes npm sin ser necesarios | Eliminados de `package.json` (son módulos nativos de Node) |

### 3. Seguridad (OWASP básico)

| Aspecto | Estado |
|---|---|
| Inyección SQL | Consultas parametrizadas (`$1`, `$2`…) revisadas en los controladores |
| Exposición de secretos | Corregida; `.env` fuera de Git |
| Subida de archivos | Lista blanca, tamaño máximo y saneamiento de rutas |
| Autenticación | JWT firmado con secreto de entorno; contraseñas con bcrypt |
| Limitación de intentos | Aplicada a los inicios de sesión |
| Token en el navegador | **Pendiente:** se guarda en `localStorage`; migrar a memoria o cookie `httpOnly` |

### 4. Mantenibilidad

| Criterio | Evaluación |
|---|---|
| Separación de responsabilidades | Rutas, controladores, middlewares y acceso a datos separados |
| Duplicación | Alta en páginas del cliente (versiones por rol copiadas) y en controladores de reportes; las páginas por rol se unificaron en la sección 14 |
| Documentación | `README.md` reescrito; utilidades de seguridad con JSDoc |
| Tamaño de archivos | Hay controladores de reportes de más de 100 KB; se recomienda dividirlos por tipo de reporte |

### 5. Datos de prueba y rutas externas (diciembre 2026)

| Acción | Resultado |
|---|---|
| `apiPrueba/src/server.js` | Reescrito con 5 estudiantes y 2 docentes ficticios (V-10000001 a V-10000007). Sin URL de imágenes ni rutas reales |
| `seccion.json` | Eliminado: contenía una URL y estudiantes reales descargados de un servicio externo |
| `clienteUptosAxios.js` | Apunta a la API simulada local (`REACT_APP_UPTOS_API_URL`), sin dirección real de la universidad |
| `server/.env` y `.env.example` | `API_UPTOS_SERVER_URL` apunta al simulador local; sin rutas reales |
| Comentario de `OperadorLogin.js` y `CardTeacher.js` | Credenciales y nombres de ejemplo retirados |
| Endpoints simulados nuevos | `buscarPeriodo`, `buscarMencion`, `buscarPlan`, `seccionesPlanificacion`, `seccionesDocenteProyecto`, `estudiantesDocenteProyecto` con datos ficticios |

### 6. Diseño adaptativo (diciembre 2026)

Se añadió `cliente/src/styles/responsive.css` y se eliminó `min-width: 900px` del `body`.

| Prueba | Resultado |
|---|---|
| `npm run build` con los cambios | Compila (con las advertencias de ESLint preexistentes) |
| Pantalla `/admin/st/groups` en 320, 360, 414, 768, 1024, 1366, 1920 y 2560 px | **0 px de desborde horizontal** en los 8 anchos |
| Navegación por el menú en móvil (modal lateral) | Funciona; el menú se presenta como panel deslizable de 78vw (máx. 300 px) |
| Revisión visual a 390 px | Encabezado apilado, filtros y campos a ancho completo, tarjetas y tablas legibles |
| Pantalla de inicio sin sesión en los 8 anchos | 0 px de desborde |
| Preferencia `prefers-reduced-motion` | Animaciones reducidas |

### 7. Prueba integral de funciones (26/12/2026)

Se ejecutó una prueba de integración por HTTP contra el servidor real, PostgreSQL y la
API simulada, recorriendo todos los roles y módulos: **65 comprobaciones, 65 correctas**.

| Módulo | Casos probados | Resultado |
|---|---|---|
| Salud y sesión | `/api/salud`, login de operador, tipos de usuario, crear/listar/editar usuario, duplicado rechazado, login de los 4 roles, sesión, 401/400/404 | Correcto |
| Catálogos y opciones | Municipios, parroquias, tipos de proyecto, líneas, crear/editar comunidad, consejo comunal y metodología | Correcto |
| Grupos ST | Crear, estudiante repetido rechazado, opciones de filtros (admin y docente), grupos sin proyecto, buscar grupo, editar agregando estudiante | Correcto |
| Proyectos ST | Crear, buscar, grupos con proyecto, editar, avances, buscador, proyecto para defensa, subida válida/rechazada/ruta saneada, defensa, finalizados, datos completos admin y público, nuevo ID, registro completo | Correcto |
| Grupos y proyectos SC | Crear con período nuevo, opciones/edición de período, grupos sin proyecto, crear/buscar/editar proyecto, subir archivo, finalizar, consultas posteriores, convalidación | Correcto |
| Reportes | Formato 1 y 3 (Excel ~138 KB), formato 2 (JSON), descarga de formato 2 (PDF ~62 KB), formato 4 (Excel ~93 KB) | Correcto |
| Rechazos y seguridad | Sin token 401, token inválido 401, JSON roto 400, ruta inexistente 404, archivo `.html` rechazado, `../../evil` saneado, límite de intentos 429 | Correcto |

**Defectos reales encontrados y corregidos durante la prueba**

1. El servidor se caía al registrar un proyecto completo con `datoArchivos` vacío
   (índice `-1`). Se agregaron guardas para listas vacías de archivos y jurados.
2. Los reportes fallaban con `Cannot access 'functionProyecto' before initialization`
   al usar `await` sobre el acceso a datos. Se difirió el callback de `configDB` con
   `setImmediate` y se añadió red de seguridad para promesas/excepciones no controladas.
3. `editProjectSC` fallaba si no se enviaba `datoArchivos`. Se validó y se respondió 500
   en el `catch` en lugar de dejar la petición colgada.
4. La convalidación SC insertaba el grupo sin `id_registrado_por` y con un período
   inexistente. Se resolvió/creó el período y se guardó el usuario registrador.
5. El descargador de formato 2 no validaba el parámetro `data` y dejaba la petición
   colgada si no era JSON. **Corregido** (27/12/2026): responde 400 si no es JSON o si
   faltan los arreglos esperados.

> La base de datos local se reinició al terminar (solo esquema y operador inicial) y se
> eliminaron los archivos subidos durante las pruebas.

### 8. Cierre de pendientes (27/12/2026)

| Acción | Resultado |
|---|---|
| Descargador `formato2_st` con `data=prueba`, `{}` y vacío | 400 inmediato con mensaje claro |
| ESLint del cliente | **0 errores, 0 advertencias** (se corrigieron claves duplicadas, `rel="noreferrer"` en 16 enlaces, `htmlFor` en etiquetas y título de iframe; reglas heredadas desactivadas y justificadas en el README) |
| `npm run build` del cliente | **Compiled successfully**, sin advertencias |
| Pruebas de interfaz (Jest + Testing Library) | **3 suites, 11/11 pruebas en verde** |
| Prueba general del servidor | **65/65** comprobaciones |

**Pendiente** de autorización para instalar paquetes nuevos: pruebas E2E con Playwright.

### 9. Migración a Vite y Vitest (27/12/2026)

| Acción | Resultado |
|---|---|
| Create React App → **Vite 5** (`@vitejs/plugin-react`) | `npm run build` en **3,6 s**, sin advertencias; paquete 878 kB (198 kB gzip) |
| `react-scripts` y `web-vitals` retirados | Se eliminaron 979 paquetes de `node_modules` |
| JSX en archivos `.js` heredados | Plugin propio en `vite.config.js` que compila con esbuild antes del análisis de Vite |
| Variables de entorno | `VITE_*` recomendadas; `vite.config.js` mantiene compatibilidad con `REACT_APP_*` |
| Pruebas: Jest → **Vitest 2** + jsdom | **3 suites, 11/11 pruebas en verde** |
| `npm run lint` | **0 errores, 0 advertencias** (se quitó un BOM residual de las pruebas) |
| Vista previa de producción (`vite preview`) | HTTP 200 en `/`, JS, CSS y ruta SPA `/admin/home` |
| Corrección añadida | Selector CSS inválido `#00a` cambiado por `img[id="00a"]` (aviso de minificación) |

**Pendiente**: dividir el paquete con `import()` dinámico y pruebas E2E.

### 10. Tema visual (27/12/2026)

| Acción | Resultado |
|---|---|
| Nuevo `cliente/src/styles/theme.css` importado tras `responsive.css` | Tipografía del sistema, botones redondeados con hover, inputs y tablas suaves, tarjetas con sombra ligera, menú activo limpio, SweetAlert redondeado |
| Colores institucionales | Rojo `#a5060a` y azul `#1d4ed8` conservados y unificados como variables CSS |
| Verificación | `npm run build` OK (3,8 s), Vitest **11/11**, ESLint **0/0** |
| Revisión visual real | Login, `/admin/home` y `/admin/st/groups`: sin desborde horizontal (0 px) |

### 11. Pruebas E2E con Playwright (27/12/2026)

Instalado `@playwright/test` usando el **Chrome ya instalado** en la PC (sin descargar
navegadores). Configuración en `cliente/playwright.config.cjs`; pruebas en `cliente/e2e/`.

| Prueba | Resultado |
|---|---|
| Login con credenciales inválidas muestra el aviso y se queda en la pantalla de inicio | Correcto |
| Admin inicia sesión, entra a `/admin/home`, abre el menú y navega a Grupos ST sin desborde | Correcto |
| Tema aplicado (fuente Segoe UI en el body) | Correcto |
| Teléfono 390 × 844: login, menú móvil, Grupos ST, sin desborde horizontal | Correcto |
| **Total** | **4/4 en verde (14,5 s)** |

`webServer` de Playwright inicia automáticamente la API simulada, el servidor y el build de
producción de Vite. Comando: `npm run test:e2e`.

### 12. División del paquete por ruta (27/12/2026)

| Acción | Resultado |
|---|---|
| 55 importaciones de páginas en `App.jsx` convertidas a `React.lazy` + `Suspense` | Cada pantalla se descarga solo al visitarla |
| `manualChunks` en `vite.config.js` | Librerías en un único `vendor` (sin dependencias circulares) |
| Paquete inicial | `index` 72 kB (11,8 kB gzip) + `vendor` 335 kB (106,9 kB gzip), frente a 878 kB antes |
| Total de chunks JS | 72 archivos; ninguna ruta individual pesa más de 49 kB |
| `npm run build` | Correcto en 3,7 s, sin advertencias |
| Verificación posterior | Vitest **11/11**, ESLint **0/0**, Playwright **4/4**, sin desborde en móvil |

### 13. Revisión de consola del navegador (26/12/2026)

Recorrido con Chrome real sobre `vite preview`: inicio de sesión, pantallas de los cuatro
roles (admin, admin_st, admin_sc, docente_st), páginas públicas y pantalla del operador.

| Hallazgo | Corrección |
|---|---|
| 401 repetidos de `/api/session/user` en el login sin sesión | `authState.js` no consulta el servidor sin token; un 401 con sesión vencida se limpia sin ruido |
| 404 en consola al abrir Grupos sin grupos registrados | `groupControllers.js` responde `[]` con estado 200 |
| Error de JavaScript en admin_st, admin_sc y docente_st al abrir el menú en pantallas ≤ 900 px (`ModalMenu` recibía `routes` indefinido) | Se pasa `routes={menuUser…}` a `ModalMenu` en `AdminST`, `AdminSC` y `TeacherST` |
| Desborde horizontal de 3 px en Inicio (imagen decorativa) | `overflow: hidden` en `.backgroundHomeDiv` y `max-width: 100%` en `.backgroundHome` |
| Desborde de 9 px en Proyectos ST/SC a 785 px (buscador de 300 px) | `.inputBuscador1 { max-width: 100% }` en `responsive.css` |
| Redirecciones de login a rutas inexistentes (`/profesor_proyecto_*`) | Corregidas a `/admin_st/home` y `/admin_sc/home` |
| Verificación | Consola limpia (0 errores, 0 advertencias) en todas las rutas revisadas; sin desborde horizontal. Vitest **11/11**, servidor **6/6**, ESLint **0/0**, Playwright **4/4** (sobre base limpia) |

**Observaciones no bloqueantes:** al recargar con F5 una ruta privada se perdía la ruta
(resuelto en la sección 14); el 401 de un login con credenciales inválidas queda en consola
porque es la respuesta esperada del servidor.

### 14. Recarga en rutas privadas (F5) y unificación de páginas por rol (26/12/2026)

**Recarga (F5) en rutas privadas**

| Acción | Resultado |
|---|---|
| `authState.js` | Nuevo estado `NO_SESSION` (`authenticated: false`); `authenticatedUser` valida la sesión guardada una sola vez y deja el token en las cabeceras al iniciar sesión |
| `ProtectedRoute.js` | Mientras `authenticated === null` muestra «Cargando…» en lugar de redirigir; solo valida si aún no hay resultado |
| Recarga en `/admin/st/groups`, `/admin/st/reports_sc`, `/admin_sc/reports_sc`, `/teacher_st/create_group`, `/teacher_st/proyecto_sc` | Conserva la ruta, un solo `GET /api/session/user`, consola limpia |
| Sin sesión o con token vencido en ruta privada | Redirige al login y limpia el token |
| `AvanzarST` y `DefenderST` sin datos previos (F5) | Muestran «Sin datos para mostrar» con botón para volver a la lista, en vez de fallar por contexto vacío |
| Pruebas añadidas | `ProtectedRoute` (espera, sesión, roles), `authReducer` y E2E «al recargar una ruta privada se conserva la pantalla» |

**Unificación de páginas duplicadas por rol**

Se creó `cliente/src/pages/comunes/` con 19 componentes compartidos (`LayoutRol`, `Inicio`,
`SinDatos`, 9 pantallas ST y 7 pantallas SC) y el ayudante `roles.js`. Cada pantalla recibe
la prop `rol` y calcula su ruta base con `baseDeRol(rol, área)`.

| Aspecto | Antes | Después |
|---|---|---|
| Archivos de páginas de rol | 48 archivos duplicados en 4 carpetas (`userAdmin`, `userAdminST`, `userAdminSC`, `userTeacherST`) | 19 componentes compartidos + `roles.js` (sin carpetas por rol) |
| Diferencias unificadas | Copias con rutas de navegación propias | `rol` decide la ruta base (`/admin/st`, `/admin_st`, `/teacher_st`, `/admin/sc`, `/admin_sc`) |
| Variantes por rol conservadas | — | Docente en `CrearGrupoST` (solo su propia sección y reintentos), `ProyectosST` (modal y datos según rol), docente en `GruposST` (opciones de su rol) |
| Errores corregidos al unificar | Docente navegaba a `/admin/st/...`; «Edotar grupo»; validación de lugar/veredicto de defensa usaba la expresión del título; `selectParraquia` al limpiar comunidad | Rutas del docente a `/teacher_st/...`, «Editar grupo», validaciones correctas, estado de comunidad/consejo correcto |
| Chunks JS del build | 72 archivos, 883 kB | 37 archivos, 641 kB (vendor 327 kB, app 67 kB) |
| Verificación | — | Vitest **4 suites, 14/14**, ESLint **0/0**, servidor **6/6**, Playwright **5/5**, consola limpia y 0 desborde en los 4 roles |

---

## Pendientes priorizados

1. **Actualizar dependencias** con vulnerabilidades conocidas: `jsonwebtoken` 8 → 9,
   `multer` 1 → 2, `axios` 1.2 → última, `pdfkit`, `pg` y `express-validator`/`validator`.
2. **Esquema de base de datos:** ya declara 32 llaves foráneas; falta revisar índices y
   optimizar las consultas más pesadas.
3. **Pruebas de integración** automatizadas de la API con una base de datos de prueba y
   ampliar Playwright a flujos con datos (grupos con integrantes, proyectos, reportes).
4. **Seguridad del cliente:** guardar el token en cookie `httpOnly` o en memoria con refresh.
5. **Prefetch de rutas frecuentes** tras el login.
6. **Duplicación restante:** controladores de reportes del servidor y componentes auxiliares
   (`ModalProjectST` / `ModalProjectSTAdmin`, `CardGroup*`).

---

## Conclusión

Esta iteración cierra los riesgos críticos detectados para publicar el código con
seguridad básica (secretos, `.env`, subidas y errores no controlados) y deja el cliente sin
las copias por rol. La aplicación conserva deuda técnica propia de un primer proyecto
(dependencias antiguas, controladores extensos); está documentada y priorizada para las
siguientes fases.
