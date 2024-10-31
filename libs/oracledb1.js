
module.exports = function (pool) {
  /// /////////////////////////
  // INSTANTIATE THE DRIVER //
  /// /////////////////////////
  var oracledb = require('oracledb')

  /// ///////////////////
  // GET A CONNECTION //
  /// ///////////////////
  var doConnect = function (callback) {
    pool.getConnection(function (err, connection) {
      // UNABLE TO GET CONNECTION - CALLBACK WITH ERROR
      if (err) {
        return callback(err)
      }

      // If pool is defined - show connectionsOpen and connectionsInUse
      if (typeof pool !== 'undefined') {
      }

      // Else everything looks good
      // Obtain the Oracle Session ID, then return the connection
      doExecute(connection, "SELECT SYS_CONTEXT('userenv', 'sid') AS session_id FROM DUAL", {}, function (err, result) {
        // Something went wrong, releae the connection and return the error
        if (err) {
          doRelease(connection)
          return callback(err)
        }

        // Log the connection ID (we do this to ensure the conncetions are being pooled correctly)

        // Return the connection for use in model
        return callback(err, connection)
      })
    })
  }

  /// //////////
  // EXECUTE //
  /// //////////
  var doExecute = function (connection, sql, params, callback) {
    connection.execute(sql, params, { autoCommit: false, outFormat: oracledb.OBJECT }, function (err, result) {
      // Something went wrong - handle the data and release the connection
      if (err) {
        console.log('ERROR: Unable to execute the SQL: ', sql, params, err)
        // releaseConnection(connection);
        return callback(err)
      }

      // Return the result to the request initiator
      return callback(err, result)
    })
  }

  /// /////////
  // COMMIT //
  /// /////////
  var doCommit = function (connection, callback) {
    connection.commit(function (err) {
      if (err) {
        console.log('ERROR: Unable to COMMIT transaction: ', err)
      }
      return callback(err, connection)
    })
  }

  /// ///////////
  // ROLLBACK //
  /// ///////////
  var doRollback = function (connection, callback) {
    connection.rollback(function (err) {
      if (err) {
        console.log('ERROR: Unable to ROLLBACK transaction: ', err)
      }
      return callback(err, connection)
    })
  }

  /// ///////////////////////
  // RELEASE A CONNECTION //
  /// ///////////////////////
  var doRelease = function (connection) {
    connection.release(function (err) {
      if (err) {
        console.log('ERROR: Unable to RELEASE the connection: ', err)
      }
    })
  }

  /// ///////////////////////////
  // EXPORT THE FUNCTIONALITY //
  /// ///////////////////////////
  module.exports.doConnect1 = doConnect
  module.exports.doExecute1 = doExecute
  module.exports.doCommit1 = doCommit
  module.exports.doRollback1 = doRollback
  module.exports.doRelease1 = doRelease
}
