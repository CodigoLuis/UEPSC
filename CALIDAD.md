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
| Duplicación | Alta en páginas del cliente (versiones por rol copiadas) y en controladores de reportes |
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

---

## Pendientes priorizados

1. **Actualizar dependencias** con vulnerabilidades conocidas: `jsonwebtoken` 8 → 9,
   `multer` 1 → 2, `axios` 1.2 → última, `pdfkit` y `pg` actuales.
2. **Quitar duplicación del cliente** y migrar de CRA a Vite.
3. **Resolver advertencias de ESLint del cliente** (propiedades `style` con texto y
   dependencias de hooks en `ProtectedRoute`).
4. **Esquema de base de datos:** ya declara 32 llaves foráneas; falta revisar índices y
   optimizar las consultas más pesadas.
5. **Pruebas de integración** automatizadas de la API con una base de datos de prueba.
6. **Pruebas de interfaz automatizadas** (Playwright) para los flujos y anchos revisados.

---

## Conclusión

Esta iteración cierra los riesgos críticos detectados para publicar el código con
seguridad básica (secretos, `.env`, subidas y errores no controlados). La aplicación
conserva deuda técnica propia de un primer proyecto (duplicación de vistas, CRA,
dependencias antiguas); está documentada y priorizada para las siguientes fases.
