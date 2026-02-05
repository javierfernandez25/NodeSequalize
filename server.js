import express from "express";
import { sequelize } from "./config/db.js";
import initModels from "./models/init-models.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

// Inicializar modelos
const models = initModels(sequelize);
app.locals.models = models;

// Auto-importar todas las rutas desde el directorio routes/
const routesPath = path.join(__dirname, "routes");

if (fs.existsSync(routesPath)) {
  const routeFiles = fs
    .readdirSync(routesPath)
    .filter(file => file.endsWith("Routes.js"));

  for (const file of routeFiles) {
    const routeName = path.basename(file, "Routes.js");
    const routePath = `./routes/${file}`;

    import(routePath).then((module) => {
      app.use(`/${routeName}`, module.default);
      console.log(`Ruta registrada: /${routeName} -> ${file}`);
    }).catch(err => {
      console.error(`Error al cargar ruta ${file}:`, err);
    });
  }
}

// Verificar y sincronizar la base de datos
(async () => {
  try {
    await sequelize.authenticate();
    console.log("Conexion establecida con la base de datos:", sequelize.config.database);
    await sequelize.sync({ alter: true });
    console.log("Tablas sincronizadas correctamente.");
  } catch (error) {
    console.error("Error al sincronizar las tablas:", error);
  }
})();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor ejecutandose en http://localhost:${PORT}`);
  console.log("");
  console.log("Endpoints disponibles:");
  console.log("   Todas las rutas se registran automáticamente desde /routes/");
});