// controllers/clientesController.js
// Controlador específico para clientes
// Este archivo extiende del base y permite añadir lógica personalizada
// Este archivo NO se sobrescribe al ejecutar autocrud.js

import clientesBaseController from "./base/clientesBaseController.js";

class ClientesController {
  // Delegar métodos básicos al controlador base
  create = clientesBaseController.create.bind(clientesBaseController);
  findAll = clientesBaseController.findAll.bind(clientesBaseController);
  findById = clientesBaseController.findById.bind(clientesBaseController);
  update = clientesBaseController.update.bind(clientesBaseController);
  delete = clientesBaseController.delete.bind(clientesBaseController);

  // Aquí puedes sobrescribir métodos o añadir nuevos
  // Ejemplo:
  // async create(req, res) {
  //   // Validación personalizada
  //   if (!req.body.nombre) {
  //     return res.status(400).json({ mensaje: "Nombre es requerido" });
  //   }
  //   // Llamar al método base
  //   return clientesBaseController.create(req, res);
  // }
}

export default new ClientesController();
