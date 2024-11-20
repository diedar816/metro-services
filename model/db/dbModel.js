
var db = require('../../libs/oracledb')

const exec = (sql, binds, dml, callback, callbackErr) => {
  db.doConnect(function (err, connection) {
    if (err) {
      console.log('ERROR: Unable to get a connection ')
      return callbackErr(err)
    } else {
      db.doExecute(
        connection, sql
        , binds // PASS BIND PARAMS IN HERE - SEE ORACLEDB DOCS
        , function (err, result) {
          if (dml && !err) {
            db.doCommit(connection, function (err, connection) {
              // console.log('transacción finalizada', err)
              db.doRelease(connection) // RELEASE CONNECTION
            })
          } else {
            db.doRelease(connection) // RELEASE CONNECTION
          }
          if (err) {
            return callbackErr(err) // ERROR
          } else {
            if (dml) {
              callback(result)
            } else {
              // se procesan como booleanos los enteros de la base de datos
              for (let index = 0; index < result.rows.length; index++) {
                const element = result.rows[index]
                for (var property in element) {
                  if (property.startsWith('is') && element.hasOwnProperty(property)) {
                    if (element[property] === 1) {
                      element[property] = true
                    } else if (element[property] === 0) {
                      element[property] = false
                    }
                  }
                }
              }
              callback(result.rows)
            }
          }
        }
      )
    }
  })
}

module.exports = {
  getConfiguration(schema, callback, callbackErr) {
    console.log("LEYENDO METRO_CONFIGURATION", schema);
    var sql = 'SELECT * FROM METRO_CONFIGURATION WHERE CONF_SCHEMA = :schema'
    var objFilter = []
    objFilter.push(schema)
    exec(sql, objFilter, false, callback, callbackErr)
  }, 
  exec
}

