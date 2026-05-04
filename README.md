# CRUD Cursos y Materiales

Proyecto de examen con Express.js y PostgreSQL. Incluye CRUD completo para cursos y materiales, carga de imagen y relacion entre tablas.

## Requisitos

- Node.js 18+
- PostgreSQL 14+

## Instalacion

```bash
npm install
```

Crea un archivo `.env` usando `.env.example`. Para Render puedes usar `DATABASE_URL`.

## Base de datos

Ejecuta el archivo `schema.sql` en PostgreSQL.

## Ejecutar

```bash
npm run dev
```

Visita `http://localhost:3000`.

## Estructura

- `app.js`: servidor Express
- `db.js`: conexion PostgreSQL
- `routes/`: rutas de cursos y materiales
- `controllers/`: logica CRUD
- `views/`: interfaz EJS
- `uploads/`: imagenes subidas

## Despliegue (sugerencia)

- Base de datos PostgreSQL en Render o Aiven.
- App en Render (Node).
- Configura variables de entorno con los datos de tu DB.

## Notas

- La carga de imagen usa Multer y guarda archivos en `uploads/materiales`.
- Para edicion de material, la imagen es opcional.
