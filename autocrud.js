import fs from "fs";
import path from "path";

// ============================================
// AutoCRUD - Generador Automático MVC
// ============================================
// Este script genera automáticamente:
// - Services (capa de acceso a datos)
// - Base Controllers (controladores genéricos)
// - Extended Controllers (controladores específicos con herencia)
// - Routes (rutas de la API)

const modelsPath = "./models";
const servicesPath = "./services";
const controllersBasePath = "./controllers/base";
const controllersPath = "./controllers";
const routesPath = "./routes";

// Crear carpetas si no existen
fs.mkdirSync(servicesPath, { recursive: true });
fs.mkdirSync(controllersBasePath, { recursive: true });
fs.mkdirSync(controllersPath, { recursive: true });
fs.mkdirSync(routesPath, { recursive: true });

// Filtrar solo los archivos de modelos (sin incluir init-models.js)
const models = fs
  .readdirSync(modelsPath)
  .filter(f => f.endsWith(".js") && f !== "init-models.js");

console.log("Modelos detectados:", models.map(m => path.basename(m, ".js")).join(", "));
console.log("");

for (const modelFile of models) {
  const modelName = path.basename(modelFile, ".js"); // ejemplo: productos, log
  const modelClass = modelName.charAt(0).toUpperCase() + modelName.slice(1); // Productos, Log

  // Determinar singular (simplificado - mejorable con librería de pluralización)
  let singular = modelName;
  if (modelName.endsWith("s") && modelName !== "log") {
    singular = modelName.slice(0, -1); // productos -> producto
  }

  const singularClass = singular.charAt(0).toUpperCase() + singular.slice(1); // Producto

  // ============================================
  // GENERAR SERVICE
  // ============================================
  const serviceContent = `// services/${modelName}Service.js
// Capa de acceso a datos para ${modelName}
import { sequelize } from "../config/db.js";
import ${modelName} from "../models/${modelFile}";
import { DataTypes } from "sequelize";

// Inicializar modelo
const ${singularClass} = ${modelName}.init(sequelize, DataTypes);

class ${modelClass}Service {
  // CREATE
  async create(data) {
    return await ${singularClass}.create(data);
  }

  // READ ALL
  async findAll() {
    return await ${singularClass}.findAll();
  }

  // READ ONE
  async findById(id) {
    return await ${singularClass}.findByPk(id);
  }

  // UPDATE
  async update(id, data) {
    const item = await ${singularClass}.findByPk(id);
    if (!item) return null;
    return await item.update(data);
  }

  // DELETE
  async delete(id) {
    const item = await ${singularClass}.findByPk(id);
    if (!item) return null;
    await item.destroy();
    return item;
  }
}

export default new ${modelClass}Service();
`;

  fs.writeFileSync(`${servicesPath}/${modelName}Service.js`, serviceContent);

  // ============================================
  // GENERAR BASE CONTROLLER
  // ============================================
  const baseControllerContent = `// controllers/base/${modelName}BaseController.js
// Controlador base genérico para ${modelName}
// ESTE ARCHIVO SE REGENERA AUTOMÁTICAMENTE - NO EDITAR
// Para añadir lógica personalizada, edita controllers/${modelName}Controller.js

import ${modelName}Service from "../../services/${modelName}Service.js";

class ${modelClass}BaseController {
  // CREATE
  async create(req, res) {
    try {
      const nuevo = await ${modelName}Service.create(req.body);
      res.status(201).json(nuevo);
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al crear ${singular}", 
        error: error.message 
      });
    }
  }

  // READ ALL
  async findAll(req, res) {
    try {
      const lista = await ${modelName}Service.findAll();
      res.json(lista);
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al obtener ${modelName}", 
        error: error.message 
      });
    }
  }

  // READ ONE
  async findById(req, res) {
    try {
      const item = await ${modelName}Service.findById(req.params.id);
      if (!item) {
        return res.status(404).json({ mensaje: "${singularClass} no encontrado" });
      }
      res.json(item);
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al obtener ${singular}", 
        error: error.message 
      });
    }
  }

  // UPDATE
  async update(req, res) {
    try {
      const item = await ${modelName}Service.update(req.params.id, req.body);
      if (!item) {
        return res.status(404).json({ mensaje: "${singularClass} no encontrado" });
      }
      res.json(item);
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al actualizar ${singular}", 
        error: error.message 
      });
    }
  }

  // DELETE
  async delete(req, res) {
    try {
      const item = await ${modelName}Service.delete(req.params.id);
      if (!item) {
        return res.status(404).json({ mensaje: "${singularClass} no encontrado" });
      }
      res.json({ 
        mensaje: "${singularClass} eliminado correctamente",
        data: item
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al eliminar ${singular}", 
        error: error.message 
      });
    }
  }
}

export default new ${modelClass}BaseController();
`;

  fs.writeFileSync(`${controllersBasePath}/${modelName}BaseController.js`, baseControllerContent);

  // ============================================
  // GENERAR EXTENDED CONTROLLER (SOLO SI NO EXISTE)
  // ============================================
  const extendedControllerPath = `${controllersPath}/${modelName}Controller.js`;

  if (!fs.existsSync(extendedControllerPath)) {
    const extendedControllerContent = `// controllers/${modelName}Controller.js
// Controlador específico para ${modelName}
// Este archivo extiende del base y permite añadir lógica personalizada
// Este archivo NO se sobrescribe al ejecutar autocrud.js

import ${modelName}BaseController from "./base/${modelName}BaseController.js";

class ${modelClass}Controller {
  // Delegar métodos básicos al controlador base
  create = ${modelName}BaseController.create.bind(${modelName}BaseController);
  findAll = ${modelName}BaseController.findAll.bind(${modelName}BaseController);
  findById = ${modelName}BaseController.findById.bind(${modelName}BaseController);
  update = ${modelName}BaseController.update.bind(${modelName}BaseController);
  delete = ${modelName}BaseController.delete.bind(${modelName}BaseController);

  // Aquí puedes sobrescribir métodos o añadir nuevos
  // Ejemplo:
  // async create(req, res) {
  //   // Validación personalizada
  //   if (!req.body.nombre) {
  //     return res.status(400).json({ mensaje: "Nombre es requerido" });
  //   }
  //   // Llamar al método base
  //   return ${modelName}BaseController.create(req, res);
  // }
}

export default new ${modelClass}Controller();
`;
    fs.writeFileSync(extendedControllerPath, extendedControllerContent);
  }

  // ============================================
  // GENERAR ROUTES
  // ============================================
  const routeContent = `// routes/${modelName}Routes.js
import express from "express";
import ${modelName}Controller from "../controllers/${modelName}Controller.js";

const router = express.Router();

// CRUD Endpoints
router.get("/", ${modelName}Controller.findAll);
router.get("/:id", ${modelName}Controller.findById);
router.post("/", ${modelName}Controller.create);
router.put("/:id", ${modelName}Controller.update);
router.delete("/:id", ${modelName}Controller.delete);

export default router;
`;

  fs.writeFileSync(`${routesPath}/${modelName}Routes.js`, routeContent);

  console.log(`${modelName} - CRUD generado`);
}

console.log("");
console.log("Generacion completa");

