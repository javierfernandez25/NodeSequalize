// controllers/productosController.js
// Controlador específico para productos
// Este archivo extiende del base y permite añadir lógica personalizada
// Este archivo NO se sobrescribe al ejecutar autocrud.js

import productosBaseController from "./base/productosBaseController.js";

class ProductosController {
  // Delegar métodos básicos al controlador base
  create = productosBaseController.create.bind(productosBaseController);
  findAll = productosBaseController.findAll.bind(productosBaseController);
  findById = productosBaseController.findById.bind(productosBaseController);
  update = productosBaseController.update.bind(productosBaseController);
  delete = productosBaseController.delete.bind(productosBaseController);

  // Aquí puedes sobrescribir métodos o añadir nuevos
  // Ejemplo:
  // async create(req, res) {
  //   // Validación personalizada
  //   if (!req.body.nombre) {
  //     return res.status(400).json({ mensaje: "Nombre es requerido" });
  //   }
  //   // Llamar al método base
  //   return productosBaseController.create(req, res);
  // }
}

export default new ProductosController();
