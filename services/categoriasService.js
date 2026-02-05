// services/categoriasService.js
// Capa de acceso a datos para categorias
import { sequelize } from "../config/db.js";
import categorias from "../models/categorias.js";
import { DataTypes } from "sequelize";

// Inicializar modelo
const Categoria = categorias.init(sequelize, DataTypes);

class CategoriasService {
  // CREATE
  async create(data) {
    return await Categoria.create(data);
  }

  // READ ALL
  async findAll() {
    return await Categoria.findAll();
  }

  // READ ONE
  async findById(id) {
    return await Categoria.findByPk(id);
  }

  // UPDATE
  async update(id, data) {
    const item = await Categoria.findByPk(id);
    if (!item) return null;
    return await item.update(data);
  }

  // DELETE
  async delete(id) {
    const item = await Categoria.findByPk(id);
    if (!item) return null;
    await item.destroy();
    return item;
  }
}

export default new CategoriasService();
