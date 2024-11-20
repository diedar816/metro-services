const express = require('express');

const { exec } = require("../model/db/dbModel");
const { createAccessTokenJWT, getVersionApp } = require('../util/jwtGenerate');
const oracledb = require('oracledb');
const objModel = require('../model/administratorModel');
const router = express.Router();
const bcrypt = require('bcrypt');
const crypto = require('crypto');


function decrypt(text) {
  const textParts = text.split(':');
  const iv = Buffer.from(textParts.shift(), 'hex');
  const encryptedText = Buffer.from(textParts.join(':'), 'hex');
  const decipher = crypto.createDecipheriv(algorithm, Buffer.from(secretKey), iv);
  let decrypted = decipher.update(encryptedText);
  decrypted = Buffer.concat([decrypted, decipher.final()]);
  return decrypted.toString();
}

router.post('/login', async (req, res) => {
  const { client_Id, application_Id, password } = req.body;
  console.log("LLEGA A RUTA LOGIN");
  console.log(req.body);
  try {
    console.log("LLAMADO A TRAER LOGIN");
    const respuesta = await objModel.getLogin(req.body, res);
    console.log("respuesta:", respuesta);
    res.send(respuesta);
  } catch (err) {
    console.error("Error al leer el cliente API: ", err);
    res.status(500).send('Internal Server Error');
  }
});


// Ruta de perfil
router.get('/profile', function (req, res) {
  res.json(req.user);
});

// Ruta de versión
router.get('/version', async function (req, res) {
  const version = await getVersionApp();
  res.json(version);
});

module.exports = router;
