import { sequelize } from "../config/config";
import { DataTypes } from "sequelize";
import Order from "./OrderModel";
import Product from "./ProductModel";

const OrderProduct = sequelize.define(
  'orders_products',
  {
    id: { 
      type: DataTypes.INTEGER, 
      primaryKey: true, 
      autoIncrement: true 
    },
    priceProducts: { 
      field: 'price_products',
      type: DataTypes.DECIMAL,
      allowNull: false
    },
    quantity: { 
      type: DataTypes.INTEGER,
      allowNull: false
    }
  },
  {
    freezeTableName: true,
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  }
);

OrderProduct.belongsTo(Order, {
  foreignKey: { name: 'idOrder', field: 'id_order', allowNull: false },
  onDelete: 'NO ACTION'
});

OrderProduct.belongsTo(Product, {
  foreignKey: { name: 'idProduct', field: 'id_product', allowNull: false },
  onDelete: 'NO ACTION'
});

export default OrderProduct;