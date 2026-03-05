import { sequelize } from "../config/config";
import { DataTypes } from "sequelize";

const Cupom = sequelize.define(
  'cupoms',
  {
    id: { 
      type: DataTypes.INTEGER, 
      primaryKey: true, 
      autoIncrement: true 
    },
    code: { 
      type: DataTypes.STRING, 
      allowNull: false, 
      unique: true 
    },
    type: { 
      type: DataTypes.STRING, 
      allowNull: false 
    },
    value: { 
      type: DataTypes.DECIMAL, 
      allowNull: false 
    },
    uses: { 
      type: DataTypes.INTEGER 
    }
  },
  {
    freezeTableName: true,
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  }
);

export default Cupom;