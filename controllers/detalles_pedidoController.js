// controllers/detalles_pedidoController.js
// Controlador específico para detalles_pedido
// Este archivo extiende del base y permite añadir lógica personalizada
// Este archivo NO se sobrescribe al ejecutar autocrud.js

import detalles_pedidoBaseController from "./base/detalles_pedidoBaseController.js";

class Detalles_pedidoController {
  // Delegar métodos básicos al controlador base
  create = detalles_pedidoBaseController.create.bind(detalles_pedidoBaseController);
  findAll = detalles_pedidoBaseController.findAll.bind(detalles_pedidoBaseController);
  findById = detalles_pedidoBaseController.findById.bind(detalles_pedidoBaseController);
  update = detalles_pedidoBaseController.update.bind(detalles_pedidoBaseController);
  delete = detalles_pedidoBaseController.delete.bind(detalles_pedidoBaseController);

  // Aquí puedes sobrescribir métodos o añadir nuevos
  // Ejemplo:
  // async create(req, res) {
  //   // Validación personalizada
  //   if (!req.body.nombre) {
  //     return res.status(400).json({ mensaje: "Nombre es requerido" });
  //   }
  //   // Llamar al método base
  //   return detalles_pedidoBaseController.create(req, res);
  // }
}

export default new Detalles_pedidoController();
