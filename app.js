const oracledb = require('oracledb');
const oracledb1 = require('oracledb')
const AdministratorDB = require('./model/db/administratorDB');
const administratorDB = new AdministratorDB();
const axios = require('axios');
const https = require('https')
const jwt = require('jsonwebtoken');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger.json');
const express = require('express');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const cors = require('cors');
const config = require('./config/initConfig');
config.initData();
const dbconfig = require('./config/dbConfig');
const app = express();

// Configuración de la vista
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) {
    return res.status(401).json({ message: 'No ha enviado token' });
  }
  const decoded = jwt.decode(token);
  connection = await oracledb.getConnection();

  // Realiza la consulta para obtener la clave secreta
  const result = await connection.execute(`SELECT SECRET_KEY FROM APPLICATIONS WHERE CLIENT_ID = :client_Id 
  AND APPLICATION_ID = : application_Id `, [decoded.client_Id, decoded.application_Id]); // Modifica según tu esquema
  if (result.rows.length === 0) {
    return res.status(500).json({ message: 'Error al obtener identificación' });
  }

  const secretKey = result.rows[0][0];
  console.log(secretKey);

  jwt.verify(token, secretKey, (err, user) => {
    if (err) {
      // Verificar si el error es de expiración del token
      if (err.name === 'TokenExpiredError') {
        return res.status(403).json({ message: 'TokenExpiredError' });
      }
      return res.status(403).json({ message: 'Falla la autenticidad del token' });
    }

    // Verificar la fecha de expiración del token
    const currentTimestamp = Math.floor(Date.now() / 1000); // Timestamp actual en segundos
    if (user.exp && user.exp < currentTimestamp) {
      return res.status(403).json({ message: 'TokenExpiredError' });
    }

    req.user = user;
    next();
  });
};

// async function getWhitelist() {
//   try {
//       const response  = await axios.get(`${process.env.URL_BACKEND_METRO}/administrator/origins`);
//       return response.data;
//   } catch (error) {
//       console.error('Error al obtener la whitelist:', error);
//       return []; 
//   }
// }

async function initApp() {
  await config.processDB();
  const whitelist = await administratorDB.getOrigins();
  console.log('Whitelist cargada:', whitelist);
  // Rutas
  const baseRouter = require('./routes/base');
  const administratorRouter = require('./routes/administrator');
  const officialRouter = require('./routes/official');
  const loginAuth = require('./routes/login')



  app.use('/', baseRouter);
  app.use('/administrator',  administratorRouter);
  app.use('/official', authenticateToken, officialRouter);
  app.use('/auth', loginAuth);
  app.use('/swagger', swaggerUi.serve, swaggerUi.setup(swaggerDocument));


  // Configuración del CORS
  // const whitelist = await config.getWhitelist();
  
  app.use(cors({
    origin: function (origin, callback) {
      if (origin != undefined) {
        if (whitelist.indexOf(origin) !== -1) {
          callback(null, true);
        } else {
          callback(new Error('Not allowed by CORS'));
        }
      } else {
        console.log("DESDE POSTMAN");
        callback(null, true); // Permitir solicitudes de Postman
      }
    },
    credentials: true
  }));



  // Manejo de errores
  app.use(function (err, req, res, next) {
    console.log('Error de aplicación:', err);
    if (err.stack && (err.stack.includes('InvalidCredentialsError') || (err && err.includes && err.includes('Not Authenticated')))) {
      res.status(401).send({ success: false, error: err });
    } else if (req.xhr) {
      res.status(304).send({ error: err });
    } else {
      res.status(500).json(err || { message: 'Error interno del servidor' });
    }
  });

  // Manejador de errores genérico
  app.use(function (err, req, res, next) {
    res.locals.message = err.message;
    res.locals.error = req.app.get('env') === 'development' ? err : {};
    res.status(err.status || 500);
    res.render('error');
  });

  
}

oracledb.fetchAsString = [oracledb.CLOB];
oracledb.createPool({
  user: dbconfig.connectionData.user,
  password: dbconfig.connectionData.password,
  connectString: dbconfig.connectionData.connectString,
  poolMax: 450,
  poolMin: dbconfig.connectionData.poolMin || 15,
  poolIncrement: 5,
  poolTimeout: 70
}, function (err, pool) {
  if (err) {
    console.log('ERROR:', new Date(), ': createPool() callback:', err.message);
    return;
  }
  require('./libs/oracledb')(pool);
  initApp();
});

oracledb1.fetchAsString = [oracledb1.CLOB]
oracledb1.createPool({
  user: dbconfig.connectionKactus.user,
  password: dbconfig.connectionKactus.password,
  connectString: dbconfig.connectionKactus.connectString,
  poolMax: 450,
  poolMin: dbconfig.connectionKactus.poolMin || 15,
  poolIncrement: 5,
  poolTimeout: 70
}, function (err, pool1) {
  if (err) {
    console.log('ERROR: ', new Date(), ': createPool() callback: ' + err.message)
    return
  }
  require('./libs/oracledb1')(pool1)

})

module.exports = app;
