import { DataTypes, Model } from 'sequelize';
import sequelize from '../app';

class Inventory extends Model {
  public productId!: string;
  public quantity!: number;
  public lowStockThreshold!: number;
  public lastRestocked!: Date;
}

Inventory.init({
  productId: {
    type: DataTypes.UUID,
    primaryKey: true,
    references: {
      model: 'products',
      key: 'id',
    },
  },
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
  },
  lowStockThreshold: {
    type: DataTypes.INTEGER,
    defaultValue: 5,
  },
  lastRestocked: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
}, {
  sequelize,
  modelName: 'Inventory',
  tableName: 'inventory',
});

export default Inventory;
