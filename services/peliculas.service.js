import { Pelicula } from '../modules/db.js';

export const obtenerTodas = async () => await Pelicula.findAll();

//Cambiamos findByPk por findOne
export const obtenerPorId = async (id) => {
    return await Pelicula.findOne({ where: { id: id } });
};

export const crear = async (datos) => await Pelicula.create(datos);

export const actualizar = async (id, datos) => {
    //Cambiamos findByPk por findOne
    const pelicula = await Pelicula.findOne({ where: { id: id } });
    if (pelicula) {
        return await pelicula.update(datos);
    }
    return null;
};

export const eliminar = async (id) => {
    //Cambiamos findByPk por findOne
    const pelicula = await Pelicula.findOne({ where: { id: id } });
    if (pelicula) {
        await pelicula.destroy();
        return true;
    }
    return false;
};