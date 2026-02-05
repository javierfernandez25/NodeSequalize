import _sequelize from 'sequelize';
const { Model, Sequelize } = _sequelize;

export default class log2 extends Model {
  static init(sequelize, DataTypes) {
  return super.init({
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    log: {
      type: DataTypes.TEXT,
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'log2',
    timestamps: false
  });
  }
}
