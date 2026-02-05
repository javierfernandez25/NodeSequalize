// services/detalles_pedidoService.js
// Capa de acceso a datos para detalles_pedido
import { sequelize } from "../config/db.js";
import detalles_pedido from "../models/detalles_pedido.js";
import { DataTypes } from "sequelize";

// Inicializar modelo
const Detalles_pedido = detalles_pedido.init(sequelize, DataTypes);

class Detalles_pedidoService {
  // CREATE
  async create(data) {
    return await Detalles_pedido.create(data);
  }

  // READ ALL
  async findAll() {
    return await Detalles_pedido.findAll();
  }

  // READ ONE
  async findById(id) {
    return await Detalles_pedido.findByPk(id);
  }

  // UPDATE
  async update(id, data) {
    const item = await Detalles_pedido.findByPk(id);
    if (!item) return null;
    return await item.update(data);
  }

  // DELETE
  async delete(id) {
    const item = await Detalles_pedido.findByPk(id);
    if (!item) return null;
    await item.destroy();
    return item;
  }
}

export default new Detalles_pedidoService();
