import { DataTypes, Model } from 'sequelize';
import sequelize from '../app';

class Order extends Model {
  public id!: string;
  public customerName!: string;
  public customerPhone!: string;
  public total!: number;
  public status!: 'pending' | 'processing' | 'completed' | 'cancelled';
  public telegramMessageId?: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Order.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  customerName: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  customerPhone: {
    type: DataTypes.STRING(20),
  },
  total: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('pending', 'processing', 'completed', 'cancelled'),
    defaultValue: 'pending',
  },
  telegramMessageId: {
    type: DataTypes.STRING(50),
  },
}, {
  sequelize,
  modelName: 'Order',
  tableName: 'orders',
});

export default Order;
