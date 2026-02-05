# AutoCRUD - Sistema MVC para Sequelize

Sistema de generación automática de código CRUD para proyectos Node.js con Sequelize y MySQL.

## Instalacion de Dependencias

```bash
npm install
```

## Configuracion del archivo .env

Crea o edita el archivo `.env` en la raiz del proyecto:

```env
DB_NAME=api_rest_db
DB_USER=root
DB_PASSWORD=
DB_HOST=localhost
DB_DIALECT=mysql
PORT=3000
```

Ajusta los valores segun tu configuracion de MySQL.

## Migraciones y Datos

Para generar modelos desde una base de datos existente:

**Sin contraseña:**
```bash
npx sequelize-auto -h localhost -d api_rest_db -u root -e mysql -o ./models --lang es6
```

**Con contraseña:**
```bash
npx sequelize-auto -h localhost -d api_rest_db -u root -x "tu_contraseña" -e mysql -o ./models --lang es6
```

Despues de generar modelos nuevos, actualiza `models/init-models.js` para incluirlos.

## Ejecutar el AutoCRUD

Para generar automaticamente los archivos CRUD (Services, Controllers, Routes):

```bash
npm run autocrud
```

Esto generara:
- Services en `services/`
- Base Controllers en `controllers/base/`
- Extended Controllers en `controllers/` (solo si no existen)
- Routes en `routes/`

## Lanzar el Servidor

Modo desarrollo (con nodemon):

```bash
npm run dev
```

Modo produccion:

```bash
npm start
```

El servidor estara disponible en `http://localhost:3000`

## Ejemplos de Endpoints

### Productos

**Listar todos:**
```bash
GET http://localhost:3000/productos
```

**Obtener por ID:**
```bash
GET http://localhost:3000/productos/1
```

**Crear:**
```bash
POST http://localhost:3000/productos
Content-Type: application/json

{
  "nombre": "Laptop",
  "precio": 999.99,
  "stock": 10
}
```

**Actualizar:**
```bash
PUT http://localhost:3000/productos/1
Content-Type: application/json

{
  "precio": 899.99
}
```

**Eliminar:**
```bash
DELETE http://localhost:3000/productos/1
```

### Log

**Crear entrada de log:**
```bash
POST http://localhost:3000/log
Content-Type: application/json

{
  "log": "Mensaje de prueba"
}
```

**Listar logs:**
```bash
GET http://localhost:3000/log
```

## Estructura del Proyecto

```
Sequalizenode/
├── config/          # Configuracion de base de datos
├── models/          # Modelos de Sequelize
├── services/        # Capa de acceso a datos
├── controllers/
│   ├── base/       # Controladores base (auto-generados)
│   └── *.js        # Controladores extendidos (personalizables)
├── routes/          # Rutas de la API
├── autocrud.js      # Script generador
└── server.js        # Servidor Express
```

## Notas

- Los controladores base se regeneran siempre al ejecutar `npm run autocrud`
- Los controladores extendidos NO se sobrescriben si ya existen
- Para personalizar la logica, edita los controladores extendidos en `controllers/`