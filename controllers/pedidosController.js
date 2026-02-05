// controllers/pedidosController.js
// Controlador específico para pedidos
// Este archivo extiende del base y permite añadir lógica personalizada
// Este archivo NO se sobrescribe al ejecutar autocrud.js

import pedidosBaseController from "./base/pedidosBaseController.js";

class PedidosController {
  // Delegar métodos básicos al controlador base
  create = pedidosBaseController.create.bind(pedidosBaseController);
  findAll = pedidosBaseController.findAll.bind(pedidosBaseController);
  findById = pedidosBaseController.findById.bind(pedidosBaseController);
  update = pedidosBaseController.update.bind(pedidosBaseController);
  delete = pedidosBaseController.delete.bind(pedidosBaseController);

  // Aquí puedes sobrescribir métodos o añadir nuevos
  // Ejemplo:
  // async create(req, res) {
  //   // Validación personalizada
  //   if (!req.body.nombre) {
  //     return res.status(400).json({ mensaje: "Nombre es requerido" });
  //   }
  //   // Llamar al método base
  //   return pedidosBaseController.create(req, res);
  // }
}

export default new PedidosController();
