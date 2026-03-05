import { sequelize } from "../config/config";
import { DataTypes } from "sequelize";
import User from "./UserModel";
import Address from "./AddressModel";
import Payment from "./PaymentModel";
import Cupom from "./CupomModel";

const Order = sequelize.define(
  'orders',
  {
    id: { 
      type: DataTypes.INTEGER, 
      primaryKey: true, 
      autoIncrement: true 
    },
    status: { 
      type: DataTypes.STRING 
    },
    total: { 
      type: DataTypes.DECIMAL 
    },
    totalDiscount: { 
      field: 'total_discount',
      type: DataTypes.DECIMAL 
    }
  },
  {
    freezeTableName: true,
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  }
);

Order.belongsTo(User, {
  foreignKey: { name: 'idUserCustomer', field: 'id_user_customer', allowNull: false },
  onDelete: 'NO ACTION'
});

Order.belongsTo(User, {
  foreignKey: { name: 'idUserDeliver', field: 'id_user_deliver' },
  onDelete: 'NO ACTION'
});

Order.belongsTo(Address, {
  foreignKey: { name: 'idAddress', field: 'id_address' },
  onDelete: 'NO ACTION'
});

Order.belongsTo(Payment, {
  foreignKey: { name: 'idPayment', field: 'id_payment', allowNull: false },
  onDelete: 'NO ACTION'
});

Order.belongsTo(Cupom, {
  foreignKey: { name: 'idCupom', field: 'id_cupom' },
  onDelete: 'NO ACTION'
});

export default Order;