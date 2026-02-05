// services/clientesService.js
// Capa de acceso a datos para clientes
import { sequelize } from "../config/db.js";
import clientes from "../models/clientes.js";
import { DataTypes } from "sequelize";

// Inicializar modelo
const Cliente = clientes.init(sequelize, DataTypes);

class ClientesService {
  // CREATE
  async create(data) {
    return await Cliente.create(data);
  }

  // READ ALL
  async findAll() {
    return await Cliente.findAll();
  }

  // READ ONE
  async findById(id) {
    return await Cliente.findByPk(id);
  }

  // UPDATE
  async update(id, data) {
    const item = await Cliente.findByPk(id);
    if (!item) return null;
    return await item.update(data);
  }

  // DELETE
  async delete(id) {
    const item = await Cliente.findByPk(id);
    if (!item) return null;
    await item.destroy();
    return item;
  }
}

export default new ClientesService();
