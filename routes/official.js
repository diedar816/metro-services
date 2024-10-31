const express = require('express')
const { check } = require('express-validator')
const passport = require('passport')
const objModel = require('../model/officialModel')
const { validateFields } = require('../util/validateFields')
//const multer = require('multer')
const config = require('../config/config')

var router = express.Router()


router.post('/searchByEmail', [
  check('email', 'El email del funcionario es obligatorio').not().isEmpty(),
  check('email').isEmail(),
  validateFields
],
  
  async (req, res, next) => {
    const respuesta = await objModel.searchByEmail(req.body, next)
    res.status(200).json(respuesta);
  }
)

router.post('/searchByDocument', [
  check('tipoDocumento', 'Tipo de documento del funcionario es obligatorio').not().isEmpty(),
  check('identificacion', 'Identificación del funcionario es obligatoria').not().isEmpty(),
  validateFields], async (req, res, next) => {
    try {
        let respuesta = await objModel.searchByDocument(req.body);
        res.status(200).json(respuesta);
    } catch (error) {
        next(error);
    }
});

router.post('/searchAbsense', [
  check('tipoDocumento', 'Tipo de documento del funcionario es obligatorio').not().isEmpty(),
  check('identificacion', 'Identificación del funcionario es obligatoria').not().isEmpty(),
  validateFields], async (req, res, next) => {
    try {
        let respuesta = await objModel.searchAbsense(req.body);
        res.status(200).json(respuesta);
    } catch (error) {
        next(error);
    }
});

router.post('/searchByName', [
  check('nombres', 'Nombres del funcionario debe contener una cadena válida').not().isEmpty(),
  check('primerApellido', 'Primer apellido del funcionario debe contener una cadena válida').not().isEmpty(),
  validateFields], async (req, res, next) => {
    try {
        let respuesta = await objModel.searchByName(req.body);
        res.status(200).json(respuesta);
    } catch (error) {
        next(error);
    }
});

module.exports = router
