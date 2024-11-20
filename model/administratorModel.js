const AdministratorDB = require('./db/administratorDB')
const {createAccessTokenJWT} = require ('../util/jwtGenerate')
const administratorDB = new AdministratorDB()
const axios = require('axios');
const https = require('https')
const bcrypt = require('bcrypt');

module.exports = {
  async getLogin(fields) {
    let resp = await administratorDB.getLogin(fields);
    if (resp.status && resp.data.length > 0) {
      const storedHash = resp.data[0].PASSWORD;
      const isPasswordValid = await bcrypt.compare(fields.password, storedHash);
      if (isPasswordValid) {
        // Crear y devolver el token
        const currentTimestamp = Math.floor(Date.now() / 1000); // Timestamp actual en segundos
        const expirationTimestamp = currentTimestamp + 3600;    // Adicionar una hora
        const userData = {
          client_Id        : fields.client_Id,
          application_Id   : fields.application_Id,
          application_name : resp.data[0].APPLICATION_NAME,
          iat: currentTimestamp, 
          exp: expirationTimestamp 
        }
        const token = createAccessTokenJWT(userData, resp.data[0].SECRET_KEY);
        let insertResp = await administratorDB.saveApi({
          client_Id      : fields.client_Id,
          application_Id : fields.application_Id,
          token          : token,
          iat            : currentTimestamp,
          exp            : expirationTimestamp
        });
        return {
          status: 200,
          data: token
        };
      } else {
        return res.status(401).send('Not Authenticated');
      }
    } else {
      return { data: [] }
    }
  },
  async originsList() {
    let resp = await administratorDB.getOrigins()
    if (resp.ok && resp.data.length > 0) {
      //Se recorren los sobrantes y se mapean
      return { data: resp.data }
    } else {
      return { data: [] }
    }
  },
  async post(fields) {
    try {
         return await administratorDB.create(fields);
    } catch (e) {
            console.log('Error al registrar nuevo cliente: ', e);
            return { ok: false, message: 'Ocurrio el siguiente error "' + e.toString() + '", Vuelva a ingresar los datos.' }
    }
  }, 
  async saveApplication(fields) {
    try {
         return await administratorDB.saveApplication(fields);
    } catch (e) {
            console.log('Error al registrar nueva aplicación: ', e);
            return { ok: false, message: 'Ocurrio el siguiente error "' + e.toString() + '", Vuelva a ingresar los datos.' }
    }
  }, 
  async saveAPI(fields) {
    try {
         return await administratorDB.saveAPI(fields);
    } catch (e) {
            console.log('Error al registrar nueva API: ', e);
            return { ok: err, message: 'Ocurrio el siguiente error "' + e.toString() + '", Vuelva a ingresar los datos.' }
    }
  }, 
  put(id, fields, next) {
    return administratorDB.update(id, fields).then()
  },
  delete(id, next) {
    return administratorDB.delete(id).then()
  }
}
