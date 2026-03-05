import { sequelize } from "../config/config";
import { DataTypes } from "sequelize";
import Category from "./CategoryModel";

const Product = sequelize.define(
  'products',
  {
    id: { 
      type: DataTypes.INTEGER, 
      primaryKey: true, 
      autoIncrement: true 
    },
    name: { 
      type: DataTypes.STRING,
      allowNull: false
    },
    price: { 
      type: DataTypes.DECIMAL(15, 2),
      allowNull: false
    },
    image: { 
      type: DataTypes.STRING(2000)
    },
    description: { 
      type: DataTypes.STRING(300)
    }
  },
  {
    freezeTableName: true,
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  }
);

Product.belongsTo(Category, {
  foreignKey: {
    name: 'idCategory',
    field: 'id_category',
    allowNull: false
  },
  onDelete: 'NO ACTION'
});

export default Product;