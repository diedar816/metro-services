var connectionData = {}
var connectionKactus = {}

function initConnection () {
  connectionData   = JSON.parse(process.env.ORACLE_METRO)
  connectionKactus = JSON.parse(process.env.ORACLE_KACTUS)
}

initConnection()

module.exports = {
  connectionData: connectionData , connectionKactus: connectionKactus
}

