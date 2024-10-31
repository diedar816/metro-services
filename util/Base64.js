const SYS_CRYPTO = 'suip_crypto='

function encodeConstant (cadena) {
  if (cadena !== null) {
    if (cadena !== '') {
      const buff = Buffer.from(cadena, 'utf-8')
      const base64 = buff.toString('base64')
      return SYS_CRYPTO.concat(base64)
    } else {
      return ''
    }
  } else {
    return null
  }
}

function decodeConstant (cadena) {
  if (cadena != null) {
    var decode = ''
    if (cadena.indexOf(SYS_CRYPTO) > -1) {
      const buff = Buffer.from(cadena.substring(12), 'base64')
      decode = buff.toString('utf-8')
    } else {
      decode = cadena
    }
    return decode
  } else {
    return null
  }
}

function encode (cadena) {
  if (cadena !== null) {
    if (cadena !== '') {
      const buff = Buffer.from(cadena, 'utf-8')
      const base64 = buff.toString('base64')
      return base64
    } else {
      return ''
    }
  } else {
    return null
  }
}

function decode (cadena) {
  if (cadena != null) {
    const buff = Buffer.from(cadena, 'base64')
    var decode = buff.toString('utf-8')
    return decode
  } else {
    return null
  }
}

module.exports.encodeConstant = encodeConstant
module.exports.decodeConstant = decodeConstant
module.exports.encode = encode
module.exports.decode = decode
