// controllers/base/productosBaseController.js
// Controlador base genérico para productos
// ESTE ARCHIVO SE REGENERA AUTOMÁTICAMENTE - NO EDITAR
// Para añadir lógica personalizada, edita controllers/productosController.js

import productosService from "../../services/productosService.js";

class ProductosBaseController {
  // CREATE
  async create(req, res) {
    try {
      const nuevo = await productosService.create(req.body);
      res.status(201).json(nuevo);
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al crear producto", 
        error: error.message 
      });
    }
  }

  // READ ALL
  async findAll(req, res) {
    try {
      const lista = await productosService.findAll();
      res.json(lista);
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al obtener productos", 
        error: error.message 
      });
    }
  }

  // READ ONE
  async findById(req, res) {
    try {
      const item = await productosService.findById(req.params.id);
      if (!item) {
        return res.status(404).json({ mensaje: "Producto no encontrado" });
      }
      res.json(item);
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al obtener producto", 
        error: error.message 
      });
    }
  }

  // UPDATE
  async update(req, res) {
    try {
      const item = await productosService.update(req.params.id, req.body);
      if (!item) {
        return res.status(404).json({ mensaje: "Producto no encontrado" });
      }
      res.json(item);
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al actualizar producto", 
        error: error.message 
      });
    }
  }

  // DELETE
  async delete(req, res) {
    try {
      const item = await productosService.delete(req.params.id);
      if (!item) {
        return res.status(404).json({ mensaje: "Producto no encontrado" });
      }
      res.json({ 
        mensaje: "Producto eliminado correctamente",
        data: item
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ 
        mensaje: "Error al eliminar producto", 
        error: error.message 
      });
    }
  }
}

export default new ProductosBaseController();
