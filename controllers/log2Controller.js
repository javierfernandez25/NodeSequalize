// controllers/log2Controller.js
// Controlador específico para log2
// Este archivo extiende del base y permite añadir lógica personalizada
// Este archivo NO se sobrescribe al ejecutar autocrud.js

import log2BaseController from "./base/log2BaseController.js";

class Log2Controller {
  // Delegar métodos básicos al controlador base
  create = log2BaseController.create.bind(log2BaseController);
  findAll = log2BaseController.findAll.bind(log2BaseController);
  findById = log2BaseController.findById.bind(log2BaseController);
  update = log2BaseController.update.bind(log2BaseController);
  delete = log2BaseController.delete.bind(log2BaseController);

  // Aquí puedes sobrescribir métodos o añadir nuevos
  // Ejemplo:
  // async create(req, res) {
  //   // Validación personalizada
  //   if (!req.body.nombre) {
  //     return res.status(400).json({ mensaje: "Nombre es requerido" });
  //   }
  //   // Llamar al método base
  //   return log2BaseController.create(req, res);
  // }
}

export default new Log2Controller();
