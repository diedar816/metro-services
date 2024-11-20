
var db = require('../../libs/oracledb1')

const exec1 = (sql, binds, dml, callback, callbackErr) => {
  db.doConnect1(function (err, connection) {
    if (err) {
      console.log('ERROR: Unable to get a connection ')
      return callbackErr(err)
    } else {
      db.doExecute1(
        connection, sql
        , binds // PASS BIND PARAMS IN HERE - SEE ORACLEDB DOCS
        , function (err, result) {
          if (dml && !err) {
            db.doCommit1(connection, function (err, connection) {
              // console.log('transacción finalizada', err)
              db.doRelease1(connection) // RELEASE CONNECTION
            })
          } else {
            db.doRelease1(connection) // RELEASE CONNECTION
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
  // getConfiguration1(schema, callback, callbackErr) {
  //   var sql = 'SELECT * FROM INVE_CONFIGURATION WHERE CONF_SCHEMA = :schema'
  //   var objFilter = []
  //   objFilter.push(schema)
  //   exec1(sql, objFilter, false, callback, callbackErr)
  // }, 
  exec1
}

