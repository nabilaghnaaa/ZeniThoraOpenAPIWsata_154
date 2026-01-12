const { v4: uuidv4 } = require('uuid');

module.exports = (sequelize, DataTypes) => {
    const User = sequelize.define('User', {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        username: { type: DataTypes.STRING, allowNull: false },
        email: { type: DataTypes.STRING, allowNull: false, unique: true },
        password: { type: DataTypes.STRING, allowNull: false },
        apiKey: { 
            type: DataTypes.STRING, 
            defaultValue: () => uuidv4() 
        },
        role: {
                type: DataTypes.ENUM('user', 'admin'),
                defaultValue: 'user'
            }
        }, { tableName: 'users' });
        return User;
};