// services/logService.js
// Capa de acceso a datos para log
import { sequelize } from "../config/db.js";
import log from "../models/log.js";
import { DataTypes } from "sequelize";

// Inicializar modelo
const Log = log.init(sequelize, DataTypes);

class LogService {
  // CREATE
  async create(data) {
    return await Log.create(data);
  }

  // READ ALL
  async findAll() {
    return await Log.findAll();
  }

  // READ ONE
  async findById(id) {
    return await Log.findByPk(id);
  }

  // UPDATE
  async update(id, data) {
    const item = await Log.findByPk(id);
    if (!item) return null;
    return await item.update(data);
  }

  // DELETE
  async delete(id) {
    const item = await Log.findByPk(id);
    if (!item) return null;
    await item.destroy();
    return item;
  }
}

export default new LogService();
