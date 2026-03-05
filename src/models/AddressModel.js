import { sequelize } from "../config/config";
import { DataTypes } from "sequelize";
import User from "./UserModel";

const Address = sequelize.define(
    'addresses',
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        zipCode: {
            field: 'zip_code',
            type: DataTypes.STRING,
            allowNull: false,
        },
        state: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        city: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        street: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        district: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        numberForget: {
            field: 'number_forget',
            type: DataTypes.STRING,
        },
        idUser: {
            field: 'id_user',
            type: DataTypes.INTEGER,
            allowNull: false,
        }
    },
    {
        freezeTableName: true,
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: 'updated_at',
    }
);

Address.belongsTo(User, 
    { foreignKey: 
        {
            name: 'idUser', 
            field: 'id_user', 
            allowNull: false, 
        }, 
        onDelete: 'NO ACTION',
     } 
);

export default Address;
