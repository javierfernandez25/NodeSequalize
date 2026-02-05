// controllers/logController.js
// Controlador específico para log
// Este archivo extiende del base y permite añadir lógica personalizada
// Este archivo NO se sobrescribe al ejecutar autocrud.js

import logBaseController from "./base/logBaseController.js";

class LogController {
  // Delegar métodos básicos al controlador base
  create = logBaseController.create.bind(logBaseController);
  findAll = logBaseController.findAll.bind(logBaseController);
  findById = logBaseController.findById.bind(logBaseController);
  update = logBaseController.update.bind(logBaseController);
  delete = logBaseController.delete.bind(logBaseController);

  // Aquí puedes sobrescribir métodos o añadir nuevos
  // Ejemplo:
  // async create(req, res) {
  //   // Validación personalizada
  //   if (!req.body.nombre) {
  //     return res.status(400).json({ mensaje: "Nombre es requerido" });
  //   }
  //   // Llamar al método base
  //   return logBaseController.create(req, res);
  // }
}

export default new LogController();
