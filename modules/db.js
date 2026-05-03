import sq from 'sequelize';
const { Sequelize, DataTypes } = sq;

export const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './database.sqlite'
});

export const Pelicula = sequelize.define('Pelicula', {
    titulo: { type: DataTypes.STRING, allowNull: false },
    director: { type: DataTypes.STRING, allowNull: false },
    anio: { type: DataTypes.INTEGER, allowNull: false }
});