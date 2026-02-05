// controllers/base/detalles_pedidoBaseController.js
// Controlador base genérico para detalles_pedido
// ESTE ARCHIVO SE REGENERA AUTOMÁTICAMENTE - NO EDITAR
// Para añadir lógica personalizada, edita controllers/detalles_pedidoController.js

import detalles_pedidoService from "../../services/detalles_pedidoService.js";

class Detalles_pedidoBaseController {
  // CREATE
  async create(req, res) {
    try {
      const nuevo = await detalles_pedidoService.create(req.body);
      res.status(201).json(nuevo);
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al crear detalles_pedido", 
        error: error.message 
      });
    }
  }

  // READ ALL
  async findAll(req, res) {
    try {
      const lista = await detalles_pedidoService.findAll();
      res.json(lista);
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al obtener detalles_pedido", 
        error: error.message 
      });
    }
  }

  // READ ONE
  async findById(req, res) {
    try {
      const item = await detalles_pedidoService.findById(req.params.id);
      if (!item) {
        return res.status(404).json({ mensaje: "Detalles_pedido no encontrado" });
      }
      res.json(item);
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al obtener detalles_pedido", 
        error: error.message 
      });
    }
  }

  // UPDATE
  async update(req, res) {
    try {
      const item = await detalles_pedidoService.update(req.params.id, req.body);
      if (!item) {
        return res.status(404).json({ mensaje: "Detalles_pedido no encontrado" });
      }
      res.json(item);
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al actualizar detalles_pedido", 
        error: error.message 
      });
    }
  }

  // DELETE
  async delete(req, res) {
    try {
      const item = await detalles_pedidoService.delete(req.params.id);
      if (!item) {
        return res.status(404).json({ mensaje: "Detalles_pedido no encontrado" });
      }
      res.json({ 
        mensaje: "Detalles_pedido eliminado correctamente",
        data: item
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al eliminar detalles_pedido", 
        error: error.message 
      });
    }
  }
}

export default new Detalles_pedidoBaseController();
