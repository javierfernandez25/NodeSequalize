// controllers/base/pedidosBaseController.js
// Controlador base genérico para pedidos
// ESTE ARCHIVO SE REGENERA AUTOMÁTICAMENTE - NO EDITAR
// Para añadir lógica personalizada, edita controllers/pedidosController.js

import pedidosService from "../../services/pedidosService.js";

class PedidosBaseController {
  // CREATE
  async create(req, res) {
    try {
      const nuevo = await pedidosService.create(req.body);
      res.status(201).json(nuevo);
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al crear pedido", 
        error: error.message 
      });
    }
  }

  // READ ALL
  async findAll(req, res) {
    try {
      const lista = await pedidosService.findAll();
      res.json(lista);
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al obtener pedidos", 
        error: error.message 
      });
    }
  }

  // READ ONE
  async findById(req, res) {
    try {
      const item = await pedidosService.findById(req.params.id);
      if (!item) {
        return res.status(404).json({ mensaje: "Pedido no encontrado" });
      }
      res.json(item);
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al obtener pedido", 
        error: error.message 
      });
    }
  }

  // UPDATE
  async update(req, res) {
    try {
      const item = await pedidosService.update(req.params.id, req.body);
      if (!item) {
        return res.status(404).json({ mensaje: "Pedido no encontrado" });
      }
      res.json(item);
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al actualizar pedido", 
        error: error.message 
      });
    }
  }

  // DELETE
  async delete(req, res) {
    try {
      const item = await pedidosService.delete(req.params.id);
      if (!item) {
        return res.status(404).json({ mensaje: "Pedido no encontrado" });
      }
      res.json({ 
        mensaje: "Pedido eliminado correctamente",
        data: item
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al eliminar pedido", 
        error: error.message 
      });
    }
  }
}

export default new PedidosBaseController();
