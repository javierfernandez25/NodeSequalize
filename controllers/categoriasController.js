// controllers/categoriasController.js
// Controlador específico para categorias
// Este archivo extiende del base y permite añadir lógica personalizada
// Este archivo NO se sobrescribe al ejecutar autocrud.js

import categoriasBaseController from "./base/categoriasBaseController.js";

class CategoriasController {
  // Delegar métodos básicos al controlador base
  create = categoriasBaseController.create.bind(categoriasBaseController);
  findAll = categoriasBaseController.findAll.bind(categoriasBaseController);
  findById = categoriasBaseController.findById.bind(categoriasBaseController);
  update = categoriasBaseController.update.bind(categoriasBaseController);
  delete = categoriasBaseController.delete.bind(categoriasBaseController);

  // Aquí puedes sobrescribir métodos o añadir nuevos
  // Ejemplo:
  // async create(req, res) {
  //   // Validación personalizada
  //   if (!req.body.nombre) {
  //     return res.status(400).json({ mensaje: "Nombre es requerido" });
  //   }
  //   // Llamar al método base
  //   return categoriasBaseController.create(req, res);
  // }
}

export default new CategoriasController();
