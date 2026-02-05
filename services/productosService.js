// services/productosService.js
// Capa de acceso a datos para productos
import { sequelize } from "../config/db.js";
import productos from "../models/productos.js";
import { DataTypes } from "sequelize";

// Inicializar modelo
const Producto = productos.init(sequelize, DataTypes);

class ProductosService {
  // CREATE
  async create(data) {
    return await Producto.create(data);
  }

  // READ ALL
  async findAll() {
    return await Producto.findAll();
  }

  // READ ONE
  async findById(id) {
    return await Producto.findByPk(id);
  }

  // UPDATE
  async update(id, data) {
    const item = await Producto.findByPk(id);
    if (!item) return null;
    return await item.update(data);
  }

  // DELETE
  async delete(id) {
    const item = await Producto.findByPk(id);
    if (!item) return null;
    await item.destroy();
    return item;
  }
}

export default new ProductosService();
