const { exec } = require("./dbModel");
const bcrypt = require('bcrypt');
const crypto = require('crypto');
const { createAccessTokenJWT, getVersionApp } = require('../../util/jwtGenerate');
const oracledb = require('oracledb');
const { config } = require('../../config/config')
const saltRounds = 10;

const algorithm = 'aes-256-cbc'; 
const iv = crypto.randomBytes(16); // Vector de inicialización

function generarTextoAleatorio(longitud) {
    const caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let resultado = '';
    const caracteresLength = caracteres.length;

    for (let i = 0; i < longitud; i++) {
        resultado += caracteres.charAt(Math.floor(Math.random() * caracteresLength));
    }

    return resultado;
}

function encrypt(claveSecreta) {
    const cipher = crypto.createCipheriv(algorithm, Buffer.from(claveSecreta), iv);
    let encrypted = cipher.update(claveSecreta);
    encrypted = Buffer.concat([encrypted, cipher.final()]);
    return iv.toString('hex') + ':' + encrypted.toString('hex');
}


class AdministratorDB {

  create(fields) {
    return new Promise(function (resolve, reject) {
      const claveGenerada = generarTextoAleatorio(16); 
      // Encripta la clave generada
      bcrypt.hash(claveGenerada, saltRounds, function(err, claveHash) {
        if (err) {
          console.log("Error al encriptar la clave: ", err);
          return resolve({
            ok: false,
            mensaje: "Hubo un error al encriptar la clave"
          });
        }
  
        // Consulta para obtener el último CLIENT_ID
        const getLastClientIdSql = `SELECT COALESCE(MAX(CLIENT_ID), 0) + 1 AS NEXT_ID FROM CLIENTS`;

        exec(getLastClientIdSql, [], true, (data) => {
          const nextClientId = data.rows[0].NEXT_ID;
  
          // Ahora insertamos el nuevo cliente con el CLIENT_ID calculado
          const sql = `INSERT INTO CLIENTS (
                        CLIENT_ID, URL, PASSWORD, CREATION_DATE, STATUS
                      ) 
                      VALUES (:clientId, :url, :password, SYSDATE, 'A')`;
  
          var objFilter = [];
          objFilter.push(nextClientId);
          objFilter.push(fields.url);
          objFilter.push(claveHash); // Usamos el hash en lugar de la clave original
          console.log(nextClientId);
          exec(sql, objFilter, true, (data) => {
            let info = {
              ok: true,
              data: data,
              client_key: claveGenerada
            };
            resolve(info);
          }, function (err) {
            console.log("Error al crear un cliente de API: ", err);
            resolve({
              ok: false,
              mensaje: "Hubo un error al crear cliente"
            });
          });
        }, function (err) {
          console.log("Error al obtener el siguiente CLIENT_ID: ", err);
          resolve({
            ok: false,
            mensaje: "Hubo un error al obtener el siguiente CLIENT_ID"
          });
        });
      });
    });
  }


  saveApplication(fields) {

      return new Promise(function (resolve, reject) {
        const textoGenerado = generarTextoAleatorio(32);
        const getLastApplicationIdSql = `SELECT COALESCE(MAX(APPLICATION_ID), 0) + 1 AS NEXT_ID FROM APPLICATIONS`;
  
          exec(getLastApplicationIdSql, [], true, (data) => {
            const nextApplicationId = data.rows[0].NEXT_ID;
    

            const sql = `INSERT INTO APPLICATIONS (APPLICATION_ID, APPLICATION_NAME, CLIENT_ID, SECRET_KEY, CREATION_DATE) 
                values ( :applicationId, :applicationName, :client_Id, :secret_key, SYSDATE)`
    
            var objFilter = [];
            objFilter.push(nextApplicationId);
            objFilter.push(fields.applicationName);
            objFilter.push(fields.client_Id);
            objFilter.push(textoGenerado); 
            exec(sql, objFilter, true, (data) => {
              let info = {
                ok: true,
                data: data
              };
              resolve(info);
            }, function (err) {
              console.log("Error al crear una aplicación: ", err);
              resolve({
                ok: false,
                mensaje: "Hubo un error al crear la aplicación"
              });
            });
          }, function (err) {
            console.log("Error al obtener el siguiente APPLICATION_ID: ", err);
            resolve({
              ok: false,
              mensaje: "Hubo un error al obtener el siguiente APPLICATION_ID"
            });
          });
        });
  }

  saveApi(fields) {

    return new Promise(function (resolve, reject) {

        const getLastApiIdSql = `SELECT COALESCE(MAX(REQUEST_ID), 0) + 1 AS NEXT_ID FROM APIS`;

        exec(getLastApiIdSql, [], true, (data) => {
          const nextApiId = data.rows[0].NEXT_ID;
  

          const sql = `INSERT INTO APIS (REQUEST_ID, APPLICATION_ID, CLIENT_ID, TOKEN, CREATION_DATE, EXPIRED_DATE) 
              values ( :requestId, :application_Id, :client_Id, :token, :iat, :exp)`
  
          var objFilter = [];
          objFilter.push(nextApiId);
          objFilter.push(fields.application_Id);
          objFilter.push(fields.client_Id);
          objFilter.push(fields.token.access_token); 
          objFilter.push(fields.iat); 
          objFilter.push(fields.exp); 
          exec(sql, objFilter, true, (data) => {
            let info = {
              status: 200,
              data: data
            };
            resolve(info);
          }, function (err) {
            console.log("Error al crear una solicitud API: ", err);
            resolve({
              ok: err,
              mensaje: "Hubo un error al crear una solicitud API"
            });
          });
        }, function (err) {
          console.log("Error al obtener la siguiente solicitud API: ", err);
          resolve({
            ok: err,
            mensaje: "Hubo un error al obtener la siguiente solicitud API"
          });
        });
      });
}


  getLogin(fields) {
    return new Promise(function (resolve, reject) {
      const sql = `SELECT A.PASSWORD, A.URL, B.APPLICATION_NAME, B.SECRET_KEY FROM CLIENTS A 
                   INNER JOIN APPLICATIONS B ON A.CLIENT_ID = B.CLIENT_ID
                   WHERE A.STATUS='A'   
                   AND A.CLIENT_ID    = : client_Id
                   AND B.APPLICATION_ID = : application_Id`;
  
      var objFilter = [];
      objFilter.push(fields.client_Id);
      objFilter.push(fields.application_Id);
  
      exec(sql, objFilter, false, (data) => {
        const info = {
          status: 200,
          data
        };
        resolve(info);
      }, function (err) {
        console.log('Error en Lista de origenes: ', err);
        reject(err); 
      });
    });
  }
  
  getOrigins() {
    return new Promise(function (resolve, reject) {
      const sql = `SELECT DISTINCT URL FROM CLIENTS WHERE STATUS='A'`
      var objFilter = []
      exec(sql, objFilter, false, (data) => {
        const info = {
          ok: true,
          data
        }
        resolve(info)
      }, function (err) {
        console.log('Error en Lista de origenes: ', err)
        resolve(false)
      })
    })
  }

}

module.exports = AdministratorDB