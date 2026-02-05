// services/pedidosService.js
// Capa de acceso a datos para pedidos
import { sequelize } from "../config/db.js";
import pedidos from "../models/pedidos.js";
import { DataTypes } from "sequelize";

// Inicializar modelo
const Pedido = pedidos.init(sequelize, DataTypes);

class PedidosService {
  // CREATE
  async create(data) {
    return await Pedido.create(data);
  }

  // READ ALL
  async findAll() {
    return await Pedido.findAll();
  }

  // READ ONE
  async findById(id) {
    return await Pedido.findByPk(id);
  }

  // UPDATE
  async update(id, data) {
    const item = await Pedido.findByPk(id);
    if (!item) return null;
    return await item.update(data);
  }

  // DELETE
  async delete(id) {
    const item = await Pedido.findByPk(id);
    if (!item) return null;
    await item.destroy();
    return item;
  }
}

export default new PedidosService();
