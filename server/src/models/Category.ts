import { DataTypes, Model } from 'sequelize';
import sequelize from '../app';

class Category extends Model {
  public id!: string;
  public name!: string;
  public displayOrder!: number;
}

Category.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING(50),
    allowNull: false,
  },
  displayOrder: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
}, {
  sequelize,
  modelName: 'Category',
  tableName: 'categories',
});

export default Category;
