// services/log2Service.js
// Capa de acceso a datos para log2
import { sequelize } from "../config/db.js";
import log2 from "../models/log2.js";
import { DataTypes } from "sequelize";

// Inicializar modelo
const Log2 = log2.init(sequelize, DataTypes);

class Log2Service {
  // CREATE
  async create(data) {
    return await Log2.create(data);
  }

  // READ ALL
  async findAll() {
    return await Log2.findAll();
  }

  // READ ONE
  async findById(id) {
    return await Log2.findByPk(id);
  }

  // UPDATE
  async update(id, data) {
    const item = await Log2.findByPk(id);
    if (!item) return null;
    return await item.update(data);
  }

  // DELETE
  async delete(id) {
    const item = await Log2.findByPk(id);
    if (!item) return null;
    await item.destroy();
    return item;
  }
}

export default new Log2Service();
