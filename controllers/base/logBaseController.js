// controllers/base/logBaseController.js
// Controlador base genérico para log
// ESTE ARCHIVO SE REGENERA AUTOMÁTICAMENTE - NO EDITAR
// Para añadir lógica personalizada, edita controllers/logController.js

import logService from "../../services/logService.js";

class LogBaseController {
  // CREATE
  async create(req, res) {
    try {
      const nuevo = await logService.create(req.body);
      res.status(201).json(nuevo);
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al crear log", 
        error: error.message 
      });
    }
  }

  // READ ALL
  async findAll(req, res) {
    try {
      const lista = await logService.findAll();
      res.json(lista);
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al obtener log", 
        error: error.message 
      });
    }
  }

  // READ ONE
  async findById(req, res) {
    try {
      const item = await logService.findById(req.params.id);
      if (!item) {
        return res.status(404).json({ mensaje: "Log no encontrado" });
      }
      res.json(item);
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al obtener log", 
        error: error.message 
      });
    }
  }

  // UPDATE
  async update(req, res) {
    try {
      const item = await logService.update(req.params.id, req.body);
      if (!item) {
        return res.status(404).json({ mensaje: "Log no encontrado" });
      }
      res.json(item);
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al actualizar log", 
        error: error.message 
      });
    }
  }

  // DELETE
  async delete(req, res) {
    try {
      const item = await logService.delete(req.params.id);
      if (!item) {
        return res.status(404).json({ mensaje: "Log no encontrado" });
      }
      res.json({ 
        mensaje: "Log eliminado correctamente",
        data: item
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al eliminar log", 
        error: error.message 
      });
    }
  }
}

export default new LogBaseController();
