// controllers/base/log2BaseController.js
// Controlador base genérico para log2
// ESTE ARCHIVO SE REGENERA AUTOMÁTICAMENTE - NO EDITAR
// Para añadir lógica personalizada, edita controllers/log2Controller.js

import log2Service from "../../services/log2Service.js";

class Log2BaseController {
  // CREATE
  async create(req, res) {
    try {
      const nuevo = await log2Service.create(req.body);
      res.status(201).json(nuevo);
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al crear log2", 
        error: error.message 
      });
    }
  }

  // READ ALL
  async findAll(req, res) {
    try {
      const lista = await log2Service.findAll();
      res.json(lista);
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al obtener log2", 
        error: error.message 
      });
    }
  }

  // READ ONE
  async findById(req, res) {
    try {
      const item = await log2Service.findById(req.params.id);
      if (!item) {
        return res.status(404).json({ mensaje: "Log2 no encontrado" });
      }
      res.json(item);
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al obtener log2", 
        error: error.message 
      });
    }
  }

  // UPDATE
  async update(req, res) {
    try {
      const item = await log2Service.update(req.params.id, req.body);
      if (!item) {
        return res.status(404).json({ mensaje: "Log2 no encontrado" });
      }
      res.json(item);
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al actualizar log2", 
        error: error.message 
      });
    }
  }

  // DELETE
  async delete(req, res) {
    try {
      const item = await log2Service.delete(req.params.id);
      if (!item) {
        return res.status(404).json({ mensaje: "Log2 no encontrado" });
      }
      res.json({ 
        mensaje: "Log2 eliminado correctamente",
        data: item
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al eliminar log2", 
        error: error.message 
      });
    }
  }
}

export default new Log2BaseController();
