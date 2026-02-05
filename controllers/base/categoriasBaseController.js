// controllers/base/categoriasBaseController.js
// Controlador base genérico para categorias
// ESTE ARCHIVO SE REGENERA AUTOMÁTICAMENTE - NO EDITAR
// Para añadir lógica personalizada, edita controllers/categoriasController.js

import categoriasService from "../../services/categoriasService.js";

class CategoriasBaseController {
  // CREATE
  async create(req, res) {
    try {
      const nuevo = await categoriasService.create(req.body);
      res.status(201).json(nuevo);
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al crear categoria", 
        error: error.message 
      });
    }
  }

  // READ ALL
  async findAll(req, res) {
    try {
      const lista = await categoriasService.findAll();
      res.json(lista);
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al obtener categorias", 
        error: error.message 
      });
    }
  }

  // READ ONE
  async findById(req, res) {
    try {
      const item = await categoriasService.findById(req.params.id);
      if (!item) {
        return res.status(404).json({ mensaje: "Categoria no encontrado" });
      }
      res.json(item);
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al obtener categoria", 
        error: error.message 
      });
    }
  }

  // UPDATE
  async update(req, res) {
    try {
      const item = await categoriasService.update(req.params.id, req.body);
      if (!item) {
        return res.status(404).json({ mensaje: "Categoria no encontrado" });
      }
      res.json(item);
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al actualizar categoria", 
        error: error.message 
      });
    }
  }

  // DELETE
  async delete(req, res) {
    try {
      const item = await categoriasService.delete(req.params.id);
      if (!item) {
        return res.status(404).json({ mensaje: "Categoria no encontrado" });
      }
      res.json({ 
        mensaje: "Categoria eliminado correctamente",
        data: item
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al eliminar categoria", 
        error: error.message 
      });
    }
  }
}

export default new CategoriasBaseController();
