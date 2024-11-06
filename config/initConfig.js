require('dotenv').config();
var PropertiesReader = require('properties-reader')
const oracleModel = require('../model/db/dbModel')
const base64 = require('../util/Base64')



function readDB (schema) {
  return new Promise(function (resolve, reject) {
    oracleModel.getConfiguration(schema, function (data) {
      resolve(data)
    }, function (err) {
      console.log('Error en readDB :',err)
      resolve(false)
    })
  })
}

function initData () {

  //   if (process.env.PROPERTIES_LOCATION) {
  //   var properties = PropertiesReader(process.env.PROPERTIES_LOCATION)
  //   var data = properties.getAllProperties()
  //   for (var field in data) {
  //     process.env[field] = data[field]
  //   }
  // }
    if (process.env.ORACLE_METRO) {
      console.log('inicia configuración');
    }
    else {
      console.log('no existe la variable de entorno de propiedades PROPERTIES_LOCATION');
    }
}

async function processDB () {
  console.log('iniciando procesamiento de configuración', process.env.ORACLE_METRO)
  try {
    const args = process.argv.slice(2);
    const sincronizarArg = args.find(arg => arg.startsWith('--sincronizar='));
    const sincronizar = sincronizarArg ? sincronizarArg.split('=')[1] : '0';
    var schema = JSON.parse(process.env.ORACLE_METRO).schema
    schema = schema ? schema.split(',') : schema
    for (let idS = 0; idS < schema.length; idS++) {
      const element = schema[idS]
      var data = await readDB(element)
      if (data) {
        for (let idPar = 0; idPar < data.length; idPar++) {
          const elPar = data[idPar]
          process.env[elPar.CONF_ID] = base64.decodeConstant(elPar.CONF_DATA)
        }
          process.env['SINCRONIZAR'] = sincronizar;
      }
    }
  } catch (e) {
    console.log('error procesando configuración', e)
  }
  console.log('procesamiento de configuración finalizada - conexión oracleDB OK')
}
module.exports = {
  initData, processDB
}
