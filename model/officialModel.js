const OfficialDB = require('./db/officialDB')
const officialDB = new OfficialDB()
const axios = require('axios');
const https = require('https')

module.exports = {
  async searchByEmail(fields) {
    try {
      return await officialDB.searchByEmail(fields); // Asegúrate de retornar los datos
    } catch (e) {
      console.log('Error al buscar por correo electrónico: ', e);
      return { ok: false, message: 'Ocurrió el siguiente error "' + e.toString() + '", vuelva a ingresar los datos.' };
    }
  },
  async searchByDocument(fields) {
    try {
      return await officialDB.searchByDocument(fields); // Asegúrate de retornar los datos
    } catch (e) {
      console.log('Error al buscar por identificación: ', e);
      return { ok: false, message: 'Ocurrió el siguiente error "' + e.toString() + '", vuelva a ingresar los datos.' };
    }
  },
  async searchAbsense(fields) {
    try {
      return await officialDB.searchAbsense(fields); // Asegúrate de retornar los datos
    } catch (e) {
      console.log('Error al buscar ausentismo: ', e);
      return { ok: false, message: 'Ocurrió el siguiente error "' + e.toString() + '", al buscar ausentismo.' };
    }
  },
  async searchByName(fields) {
    try {
      return await officialDB.searchByName(fields); // Asegúrate de retornar los datos
    } catch (e) {
      console.log('Error al buscar por nombre y apellido: ', e);
      return { ok: false, message: 'Ocurrió el siguiente error "' + e.toString() + '", al buscar por nombre y apellido.' };
    }
  },

};