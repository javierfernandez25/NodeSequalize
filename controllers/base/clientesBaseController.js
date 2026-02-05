// controllers/base/clientesBaseController.js
// Controlador base genérico para clientes
// ESTE ARCHIVO SE REGENERA AUTOMÁTICAMENTE - NO EDITAR
// Para añadir lógica personalizada, edita controllers/clientesController.js

import clientesService from "../../services/clientesService.js";

class ClientesBaseController {
  // CREATE
  async create(req, res) {
    try {
      const nuevo = await clientesService.create(req.body);
      res.status(201).json(nuevo);
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al crear cliente", 
        error: error.message 
      });
    }
  }

  // READ ALL
  async findAll(req, res) {
    try {
      const lista = await clientesService.findAll();
      res.json(lista);
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al obtener clientes", 
        error: error.message 
      });
    }
  }

  // READ ONE
  async findById(req, res) {
    try {
      const item = await clientesService.findById(req.params.id);
      if (!item) {
        return res.status(404).json({ mensaje: "Cliente no encontrado" });
      }
      res.json(item);
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al obtener cliente", 
        error: error.message 
      });
    }
  }

  // UPDATE
  async update(req, res) {
    try {
      const item = await clientesService.update(req.params.id, req.body);
      if (!item) {
        return res.status(404).json({ mensaje: "Cliente no encontrado" });
      }
      res.json(item);
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al actualizar cliente", 
        error: error.message 
      });
    }
  }

  // DELETE
  async delete(req, res) {
    try {
      const item = await clientesService.delete(req.params.id);
      if (!item) {
        return res.status(404).json({ mensaje: "Cliente no encontrado" });
      }
      res.json({ 
        mensaje: "Cliente eliminado correctamente",
        data: item
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al eliminar cliente", 
        error: error.message 
      });
    }
  }
}

export default new ClientesBaseController();
