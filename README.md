# UEPSC — Sistema de Gestión de Proyectos Socio-Tecnológicos

Sistema web para la gestión de proyectos de la Universidad Politécnica Territorial del
Oeste de Sucre «Clodosbaldo Russián» (UPTOS-CR). Permite administrar grupos de proyecto,
estudiantes y docentes, proyectos de trayecto y socio-tecnológicos, avances, defensas,
reconocimientos, reportes en Excel y PDF, y la autenticación de usuarios y operadores.

> **Proyecto académico** desarrollado como primer proyecto de la carrera (2022).
> Hoy se conserva como pieza de portafolio y se está modernizando por fases (ver
> [`CALIDAD.md`](./CALIDAD.md)).

---

## Arquitectura

```text
UEPSC/
├── cliente/      Aplicación web (React 18 + Bootstrap)
├── server/       API REST (Node.js + Express + PostgreSQL)
├── apiPrueba/    Simulador local de la API del directorio de la universidad
├── DB/           Esquema y datos iniciales (CEPSC.sql)
└── *.json        Catálogos: menciones, secciones, territorios, tipos de proyecto...
```

| Componente | Rol | Tecnologías |
|---|---|---|
| `cliente` | Interfaz para administradores, docentes y operadores | React 18, Vite 5, React Router 6, Bootstrap 5, Context API, Axios, SweetAlert2; Vitest + Testing Library |
| `server` | API REST, reglas de negocio, generación de reportes | Node.js, Express 4, PostgreSQL (`pg`), JWT, bcryptjs, express-validator, Multer, excel4node, PDFKit |
| `apiPrueba` | Simula el directorio de personas de la universidad para desarrollar sin red externa | Express 4 |
| `DB` | Base de datos `cepsc` | PostgreSQL |

Flujo típico: el navegador llama a `server` (`http://localhost:9633/api`); `server`
consulta PostgreSQL y, para validar cédulas, consulta `apiPrueba` (puerto 8520) o el
servidor real de la universidad según `OPTION_API`.

---

## Requisitos

- **Node.js 20 o superior** (probado con Node 24).
- **PostgreSQL 14 o superior**.
- npm (en Windows con PowerShell, usa `npm.cmd` si la política de ejecución bloquea `npm`).

---

## Puesta en marcha

### 1. Base de datos

```powershell
# Crear la base de datos (ejemplo con psql)
createdb -U postgres cepsc

# Cargar el esquema
psql -U postgres -d cepsc -f DB/CEPSC.sql
```

### 2. API simulada de la universidad (paso 1)

```powershell
cd apiPrueba
npm.cmd install
node src/server.js   # http://localhost:8520
```

Si prefieres usar el servidor real, ajusta `OPTION_API=1` en `server/.env`.

### 3. Servidor (paso 2)

```powershell
cd server
Copy-Item .env.example .env
npm.cmd install
npm.cmd start         # http://localhost:9633
```

Edita `server/.env` con los datos de tu PostgreSQL y un `JWT_SECRET` propio.
Para generar uno:

```powershell
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Comprueba que responde: `GET http://localhost:9633/api/salud`.

### 4. Cliente (paso 3)

```powershell
cd cliente
Copy-Item .env.example .env
npm.cmd install
npm.cmd run dev       # http://localhost:3699 (Vite)
```

Otros comandos del cliente: `npm.cmd run build` (genera `dist/`), `npm.cmd run preview`
(sirve el build en el puerto 3699), `npm.cmd test` (Vitest) y `npm.cmd run lint` (ESLint).

### Variables de entorno

`server/.env`

| Variable | Uso |
|---|---|
| `SERVER_PORT` | Puerto de la API (9633) |
| `CLIENT_PORT_URL` | Origen permitido por CORS (http://localhost:3699) |
| `PG_HOST`, `PG_PORT`, `PG_DATABASE`, `PG_USER`, `PG_PASSWORD` | Conexión a PostgreSQL |
| `JWT_SECRET` | Firma de los tokens. Obligatoria, mínimo 32 caracteres |
| `OPTION_API` | `0` usa `apiPrueba`; `1` usa el servidor de la universidad |
| `API_UPTOS_SERVER_URL`, `API_UPTOS_POINT_PERSON` | URL del directorio externo |
| `OPERADOR_USUARIO`, `OPERADOR_CLAVE_INICIAL` | Operador que se crea al iniciar si la tabla está vacía |

`cliente/.env`

| Variable | Uso |
|---|---|
| `VITE_BACK_URL` | Base de archivos y recursos (http://localhost:9633) |
| `VITE_BACK_API_URL` | Base de la API (http://localhost:9633/api) |
| `VITE_UPTOS_API_URL` | API simulada para periodos, planes, secciones y estudiantes (http://localhost:8520) |

> `vite.config.js` también acepta los nombres antiguos `REACT_APP_*` mediante `define`,
> pero se recomienda `VITE_*`. El puerto 3699 está fijado en `vite.config.js`.
> Los archivos `.env` no se suben al repositorio. Solo se versionan los `.env.example`.

---

## Pruebas

**Servidor**

```powershell
cd server
npm.cmd test        # node --test: 6 pruebas (seguridad y limitador de intentos)
```

**Cliente** (Vitest + Testing Library, sin `react-scripts`)

```powershell
cd cliente
npm.cmd test        # Vitest: 3 suites, 11 pruebas
npm.cmd run lint    # ESLint: 0 errores y 0 advertencias
npm.cmd run build   # Vite: compilación de producción en ~4 s
npm.cmd run test:e2e  # Playwright: 4 pruebas E2E con Chrome instalado
```

> `test:e2e` levanta automáticamente `apiPrueba`, el servidor y `vite preview` (si no están
> corriendo) y crea un usuario de prueba vía API. Requiere la base `CEPSC` con el esquema
> cargado y el operador inicial definido en `server/.env`.

Resultado actual: **3 suites, 11 pruebas en verde** (`ComponentInput`,
`ComponentTextarea` y `ProtectedRoute`). Verificación estática con ESLint:
**0 errores y 0 advertencias**.

> La configuración de ESLint desactiva reglas heredadas que no aplican a este código:
> `react/style-prop-object` (los componentes propios usan la prop `style` como clase),
> `eqeqeq`, `react-hooks/exhaustive-deps`, `no-unused-vars` e
> `import/no-anonymous-default-export`. Se corrigieron aparte los avisos reales
> (claves duplicadas, `rel="noreferrer"` en enlaces externos, `htmlFor`, título de iframe).

---

## Datos de prueba

Todos los datos personales del repositorio son ficticios y las rutas de la universidad
fueron retiradas del código y de la configuración:

- La API simulada (`apiPrueba`) atiende el directorio con las cédulas **V-10000001** a
  **V-10000005** (estudiantes) y **V-10000006**, **V-10000007** (docentes).
- También simula los catálogos de periodos, planes, materias, secciones y estudiantes
  que usa el cliente para crear grupos y proyectos.
- `OPTION_API=0` apunta a la API simulada local. No hay direcciones externas reales.
- Se eliminó el archivo `seccion.json`, que contenía una URL y datos de estudiantes
  descargados de un servicio externo.

El operador inicial se crea al arrancar si la tabla está vacía, con el usuario y la
clave definidos en `server/.env` (`OPERADOR_USUARIO`, `OPERADOR_CLAVE_INICIAL`).

---

## Adaptación de pantalla

Los estilos de adaptación están en `cliente/src/styles/responsive.css`, importado al
final de los estilos base.

| Rango | Objetivo | Comportamiento |
|---|---|---|
| Hasta 767 px | Teléfono | Menú modal, filtros y campos en una columna, tablas con desplazamiento horizontal, botones y textos reducidos |
| 768 – 1199 px | Tableta | Menú modal hasta 900 px; después menú lateral. Rellenos intermedios y tablas más compactas |
| 1200 – 1599 px | Laptop y escritorio | Distribución original de dos columnas |
| 1600 px o más | Televisor (Full HD) | Texto raíz a 18 px, contenedor centrado hasta 1600 px, tarjetas y tablas mayores |
| 2400 px o más | Televisor QHD / 4K | Texto raíz a 22 px, contenedor hasta 1900 px |

Se eliminó la restricción `min-width: 900px` del `body` que obligaba a desplazamiento
horizontal y que además impedía detectar el modo teléfono en `Admin.js`.

### Tema visual

`cliente/src/styles/theme.css` (importado al final en `src/index.js`) unifica la apariencia:
tipografía del sistema, cabecera con borde inferior, menú lateral con estado activo limpio,
botones redondeados con transición, campos y tablas con bordes suaves, tarjetas con sombra
ligera y diálogos de SweetAlert con esquinas redondeadas. Mantiene los colores
institucionales (rojo `#a5060a` y azul `#1d4ed8`) y los estilos responsivos anteriores.

---

## API principal

| Método y ruta | Descripción |
|---|---|
| `GET /api/salud` | Estado del servicio y de la base de datos |
| `POST /api/auth/session` | Inicio de sesión de usuario (JWT) |
| `GET /api/session/user` | Datos del usuario autenticado |
| `POST /api/operator/session` | Inicio de sesión de operador |
| `POST /api/operator/create_user` | Crear usuario |
| `POST /api/operator/edit_user` | Editar usuario |
| `GET /api/operator/show_user` | Listar usuarios |
| `/api/session/...` | Grupos, proyectos ST y SC, avances, defensas, archivos |
| `/api/session/reports/...` | Reportes en Excel y PDF |

Las rutas protegen el acceso con el encabezado `uptos-auth-token` (JWT). Las consultas
usan parámetros (`$1`, `$2`, …), no concatenación de SQL.

---

## Seguridad

- Contraseñas cifradas con bcrypt y tokens firmados con un secreto en variable de entorno.
- Límite de intentos en los inicios de sesión (20 peticiones cada 15 minutos por IP).
- Subida de archivos: lista blanca de extensiones, máximo 10 MB, nombres y carpetas saneados.
- Encabezados de seguridad básicos y límite de tamaño del cuerpo JSON (1 MB).
- Errores internos sin trazas expuestas al cliente.
- `.env`, `node_modules`, archivos subidos y documentos pesados excluidos de Git.

## Limitaciones conocidas y siguientes pasos

1. **Duplicación de páginas en el cliente:** hay versiones repetidas por rol
   (`userAdmin`, `userAdminSC`, `userAdminST`, `userTeacherST`). Conviene unificarlas en
   componentes por rol.
2. **Paquete del cliente:** dividido por ruta con `import()` dinámico. La carga inicial pasó
   de 878 kB (198 kB gzip) a 72 kB + 335 kB de librerías (118 kB gzip) repartidas en 72
   chunks. Se puede añadir prefetch de las rutas más usadas.
3. **Token en `localStorage`:** reduce la exposición a XSS migrando a cookie `httpOnly`
   o manteniendo el token en memoria con refresh.
4. **Esquema de base de datos:** tiene 32 llaves foráneas declaradas; conviene revisar
   índices y planes de consulta de las consultas más pesadas.
5. **Pruebas:** hay 11 pruebas de interfaz del cliente (Vitest), 6 unitarias del servidor y
   4 E2E con Playwright (escritorio y móvil, sobre el build de producción); faltan pruebas
   de integración de la API con base de datos de prueba y ampliar los E2E a flujos con datos.
6. **Archivos públicos:** las subidas se sirven de forma estática. Si el sistema se
   despliega, conviene servirlas mediante una ruta autenticada.
7. **Dependencias antiguas:** actualizar axios, jsonwebtoken (v9), multer (v2), pdfkit y
   pg en una rama aparte y verificar cada cambio.
8. **Recargar en una ruta privada (F5):** la aplicación redirige a `/admin/home` porque
   `ProtectedRoute` no distingue entre "validando sesión" y "sin sesión". Corregir el estado
   inicial de `authState` y `ProtectedRoute`.

---

## Estándares aplicados

| Aspecto | Definición |
|---|---|
| Norma de calidad | ISO/IEC 25010 (SQuaRE): idoneidad funcional, seguridad, fiabilidad, mantenibilidad, usabilidad, compatibilidad |
| Normas complementarias | ISO/IEC 25019 (calidad de datos), ISO/IEC 27001 (seguridad de la información), ISO/IEC 12207 (ciclo de vida) |
| Patrón de arquitectura | Cliente-servidor en tres capas: presentación (React) → lógica de negocio (API Express) → datos (PostgreSQL) |
| Metodología | Desarrollo incremental por fases con puertas de calidad al inicio y al cierre |
| Patrones de diseño | MVC en el servidor, Context API + reducer en el cliente, middleware en cadena, Repository a través de `configDB` |
| Herramientas | Node.js, Express, PostgreSQL, Multer, PDFKit, excel4node, `node:test`, Git |

---

## Licencia

ISC (ver `package.json` del servidor). El nombre y los datos de la universidad se usan con
fines académicos.
