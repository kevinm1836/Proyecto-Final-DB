# RescataMeow – Centro de adopción de gatitos

Sitio web para adoptar gatitos: registro e inicio de sesión, inventario, perfil
de cada gatito y favoritos guardados por usuario.

- **Base de datos:** `kittyhome_db` (PostgreSQL)
- **Backend:** Node.js + Express (API REST, 10 endpoints)
- **Frontend:** React + Vite (carpeta `rescatameow`)
- **Entorno:** Docker Compose (base de datos, pgAdmin y API)

## Estructura

```
proyectofinal/
├── backend/        API en Express (config, controllers, middleware, models, routes)
├── database/       init.sql (4 tablas y 10 gatitos de prueba)
├── rescatameow/    Frontend en React
├── docker-compose.yml
└── .env            Variables de entorno (no se sube a Git)
```

## Requisitos

- Docker Desktop
- Node.js LTS (solo para el frontend)
- Postman (para probar la API)

## Instalación

1. Crear el archivo `.env` en la raíz del proyecto (solo para desarrollo local):

```
# PostgreSQL
POSTGRES_DB=kittyhome_db
POSTGRES_USER=rescatameow
POSTGRES_PASSWORD=rescatameow2026

# Backend
PORT=3000
DB_HOST=database
DB_PORT=5432
DB_NAME=kittyhome_db
DB_USER=rescatameow
DB_PASSWORD=rescatameow2026

# pgAdmin
PGADMIN_DEFAULT_EMAIL=admin@rescatameow.com
PGADMIN_DEFAULT_PASSWORD=AdminDev2026
```

2. Abrir Docker Desktop y esperar a que indique *Engine running*.
3. En la raíz del proyecto:

```
docker compose up --build -d
docker compose ps
```

4. Revisar que el backend arrancó: `docker compose logs --tail 20 backend`
   (debe aparecer `Backend running on port 3000`).

## Servicios

| Servicio | Dirección |
|---|---|
| API | http://localhost:3000 (prueba: `/api/health`) |
| pgAdmin | http://localhost:5050 |
| PostgreSQL (desde el Mac) | localhost:5433 |
| Frontend | http://localhost:5173 |

**pgAdmin:** iniciar sesión con `admin@rescatameow.com` / `AdminDev2026`.
Para registrar el servidor: Host `database`, Puerto `5432`, Base `kittyhome_db`,
Usuario `rescatameow`, Contraseña `rescatameow2026`.

**Administrador de la aplicación** (se crea automáticamente al arrancar):
`administrador@rescatameow.com` / `Admin123*`

## Frontend

```
cd rescatameow
npm install
npm run dev
```

## Endpoints

| # | Método | Endpoint | Acceso |
|---|---|---|---|
| 1 | POST | `/api/auth/register` | Público |
| 2 | POST | `/api/auth/login` | Público |
| 3 | GET | `/api/cats` | Público |
| 4 | GET | `/api/cats/:id` | Público |
| 5 | POST | `/api/cats` | Administrador |
| 6 | PUT | `/api/cats/:id` | Administrador |
| 7 | DELETE | `/api/cats/:id` | Administrador |
| 8 | GET | `/api/favorites` | Usuario con sesión |
| 9 | POST | `/api/favorites` | Usuario con sesión |
| 10 | DELETE | `/api/favorites/:catId` | Usuario con sesión |

**Sesión:** el login devuelve un `token`. Se envía en cada petición protegida
con el encabezado `Authorization: Bearer <token>`. Las sesiones se guardan en la
memoria del servidor, por lo que se pierden al reiniciar el backend.

## Pruebas

La colección de Postman está en la carpeta `postman/`. Importarla desde Postman
con *Import*.

## Comandos útiles

| Acción | Comando |
|---|---|
| Encender todo | `docker compose up -d` |
| Reconstruir el backend | `docker compose up --build -d backend` |
| Ver logs del backend | `docker compose logs --tail 30 backend` |
| Apagar (conserva los datos) | `docker compose down` |

**No usar** `docker compose down -v`: borra el volumen y se pierden todos los datos.

## Estado

- Base de datos: completa (4 tablas y 10 gatitos de prueba).
- Backend: 10 endpoints REST, probados con Postman (carpeta `postman/`).
- Frontend: 4 vistas conectadas a la API (login/registro, inventario, perfil del gatito, mi perfil).
- Los favoritos se guardan en PostgreSQL y se conservan al cerrar sesión.