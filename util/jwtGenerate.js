const sign = require('jwt-encode')

function createAccessTokenJWT(user, key_secret) {
  console.log("TLA en util/jwtgenerate");
  console.log(user);
  const payload = user;
  console.log(key_secret);
  const access_token = sign(payload, key_secret);
  
  console.log('Generated Token:', access_token);
  return {
    access_token,
    application_Id    : payload.application_Id,
    client_Id         : payload.client_Id,
    application_name  : payload.application_name,
    iat               : payload.iat, 
    exp               : payload.exp
  }
}

module.exports.createAccessTokenJWT = createAccessTokenJWT
