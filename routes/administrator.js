const express = require('express')
const { check } = require('express-validator')
const passport = require('passport')
const objModel = require('../model/administratorModel')
const { validateFields } = require('../util/validateFields')
//const multer = require('multer')
const config = require('../config/config')

var router = express.Router()
// const storage = multer.diskStorage({
//   destination: 'uploads/replacements',
//   filename: function (req, file, cb) {
//     let splitName = file.originalname.split('.');
//     let nameNormalize = splitName[0].normalize("NFD").replace(/[\u0300-\u036f]/g, "")
//     cb(null, req.body['assetId'] + '-' + nameNormalize + '-' + req.body[`${file.originalname}`] + '.' + splitName[1])
//   }
// })
// const upload = multer({ storage: storage })

// GET
router.get('/',
  [
    check('identification', 'El DOCUMENTO FUNCIONARIO es obligatorio')
      .not()
      .isEmpty(),
    validateFields
  ],
  
  async (req, res, next) => {
    const page = req.query.page || 1
    const sectional = req.query.sectional || null
    const dependencia = req.query.dependencia || null
    const estado = req.query.estado || null
    const descripcionBien = req.query.descripcionBien || null
    const placa = req.query.placa || null
    const novedad = req.query.novedad || null
    const serie = req.query.serie || null
    const orderDescripcion = req.query.orderDescripcion || null
    const orderPlaca = req.query.orderPlaca || null
    const orderSerie = req.query.orderSerie || null
    const orderRegional = req.query.orderRegional || null
    // eslint-disable-next-line standard/array-bracket-even-spacing
    const records = await objModel.get(
      req.query.identification,
      page,
      sectional,
      dependencia,
      estado,
      descripcionBien,
      placa,
      novedad,
      serie,
      [orderDescripcion, orderPlaca, orderSerie, orderRegional],
      next
    )
    res.send({
      page: +page,
      total: records.count,
      countSeccional: records.countSeccional,
      data: records.data,
      verificationLimit: records.verificationLimit,
      culminationDate: records.culminationDate
    })
  }
)

router.get('/countWithoutUpdate',
  [
    check('identification', 'El DOCUMENTO FUNCIONARIO es obligatorio')
      .not()
      .isEmpty(),
    validateFields
  ],
  
  async (req, res, next) => {
    const page = req.query.page || 1
    const sectional = req.query.sectional || null
    const dependencia = req.query.dependencia || null
    const estado = req.query.estado || null
    const descripcionBien = req.query.descripcionBien || null
    const placa = req.query.placa || null
    const novedad = req.query.novedad || null
    const serie = req.query.serie || null
    const orderDescripcion = req.query.orderDescripcion || null
    const orderPlaca = req.query.orderPlaca || null
    const orderSerie = req.query.orderSerie || null
    // eslint-disable-next-line standard/array-bracket-even-spacing
    const records = await objModel.getCountWithoutUpdate(
      req.query.identification,
      page,
      sectional,
      dependencia,
      estado,
      descripcionBien,
      placa,
      novedad,
      serie,
      [orderDescripcion, orderPlaca, orderSerie],
      next
    )
    res.send({
      total: records.count,
      data: records.data,
      cheklistExist: [records.cheklistExist]
    })
  }
)

router.get('/WithoutUpdate',
  [
    check('identification', 'El DOCUMENTO FUNCIONARIO es obligatorio')
      .not()
      .isEmpty(),
    validateFields
  ],
  
  async (req, res, next) => {
    const page = req.query.page || 1
    const sectional = req.query.sectional || null
    const dependencia = req.query.dependencia || null
    const estado = req.query.estado || null
    const descripcionBien = req.query.descripcionBien || null
    const placa = req.query.placa || null
    const novedad = req.query.novedad || null
    const serie = req.query.serie || null
    const orderDescripcion = req.query.orderDescripcion || null
    const orderPlaca = req.query.orderPlaca || null
    const orderSerie = req.query.orderSerie || null
    // eslint-disable-next-line standard/array-bracket-even-spacing
    const records = await objModel.getWithoutUpdate(
      req.query.identification,
      page,
      sectional,
      dependencia,
      estado,
      descripcionBien,
      placa,
      novedad,
      serie,
      [orderDescripcion, orderPlaca, orderSerie],
      next
    )

    res.send({
      total: records.data.length,
      data: records.data
    })
  }
)
router.get('/all',
  [
    check('identification', 'El DOCUMENTO FUNCIONARIO es obligatorio')
      .not()
      .isEmpty(),
    validateFields
  ],
  
  async (req, res, next) => {
    const year = req.query.year || ''
    const features = req.query.features || false
    const records = await objModel.getAll(req.query.identification, year, features, next)
    res.send(records.data)
  }
)

router.get('/all/surpluses', async (req, res, next) => {
  res.send(await objModel.getSurpluses())
})

router.get('/surplus', async (req, res, next) => {
  let surplus = await objModel.getSurplus(req.query.placa, req.query.serie)
  res.send(surplus)
})

router.get('/onesurplus', async (req, res, next) => {
  let onesurplus = await objModel.getOneSurpluses(req.query.placa, req.query.serie)
  res.send(onesurplus)
})

router.get('/surplus/complete', async (req, res, next) => {
  let page = req.query.page || 1
  res.send(await objModel.surplusesList(page))
})

router.get('/Missing',
  [
    check('identification', 'El DOCUMENTO FUNCIONARIO es obligatorio')
      .not()
      .isEmpty(),
    validateFields
  ],
  
  async (req, res, next) => {
    const page = req.query.page || 1
    const sectional = req.query.sectional || null
    const dependencia = req.query.dependencia || null
    const estado = req.query.estado || null
    const descripcionBien = req.query.descripcionBien || null
    const placa = req.query.placa || null
    const novedad = req.query.novedad || null
    const serie = req.query.serie || null
    const orderDescripcion = req.query.orderDescripcion || null
    const orderPlaca = req.query.orderPlaca || null
    const orderSerie = req.query.orderSerie || null
    const records = await objModel.getWithouts(
      req.query.identification,
      page,
      sectional,
      dependencia,
      estado,
      descripcionBien,
      placa,
      novedad,
      serie,
      [orderDescripcion, orderPlaca, orderSerie],
      next
    )

    res.send({
      page: +page,
      ok: records.ok,
      data: records.data,
      novedades: records.novedades
    })
  }
)

router.get('/ReportMissing',
  [
    check('identification', 'El DOCUMENTO FUNCIONARIO es obligatorio')
      .not()
      .isEmpty(),
    validateFields
  ],
  
  async (req, res, next) => {
    const page = req.query.page || 1
    const sectional = req.query.sectional || null
    const dependencia = req.query.dependencia || null
    const estado = req.query.estado || null
    const descripcionBien = req.query.descripcionBien || null
    const placa = req.query.placa || null
    const novedad = req.query.novedad || null
    const serie = req.query.serie || null
    const orderDescripcion = req.query.orderDescripcion || null
    const orderPlaca = req.query.orderPlaca || null
    const orderSerie = req.query.orderSerie || null
    const orderRegional = req.query.orderRegional || null

    const records = await objModel.getReportWithout(
      page,
      sectional,
      dependencia,
      estado,
      descripcionBien,
      placa,
      novedad,
      serie,
      [orderDescripcion, orderPlaca, orderSerie, orderRegional],
      next
    )

    res.send({
      page: +page,
      ok: records.ok,
      data: records.data,
      novedades: records.novedades,
      total: records.totalFaltantes,
      documents: records.documents
    })
  }
)

router.get('/TransactTypesDocuments',
  [],
  
  async (req, res, next) => {

    const records = await objModel.getTransactTypeDocument()

    res.send({
      ok: records.ok,
      data: records.data
    })
  }
)

router.get('/certification',
  [
    check('identification', 'El DOCUMENTO FUNCIONARIO es obligatorio')
      .not()
      .isEmpty(),
    validateFields
  ],
  
  async (req, res, next) => {
    const year = req.query.year || ''
    const records = await objModel.getCertificate(req.query.identification, year, next)
    res.send(records.data)
  }
)

router.get('/impresion', [
  check('identification', 'El DOCUMENTO FUNCIONARIO es obligatorio').not().isEmpty(),
  validateFields
],
  
  async (req, res, next) => {
    const serie = req.query.serie || ''
    const placa = req.query.placa || ''
    const records = await objModel.getForImpresion(req.query.identification, placa, serie, next)
    if (records.data.length > 0) {
      res.send(records.data)
    } else {
      res.status(400)
      res.send({ message: 'No se encontro un bien con esa placa' })
    }
  }
)

router.get('/downloadFiles/:id',
  async (req, res, next) => {
    let file = await objModel.getFile(req.params.id)
    let route = __dirname.replace('routes', '')

    res.sendFile(route + file.data[0].REPO_PATH); // Set disposition and send it.
  }
)

// POST
router.get('/origins', async (req, res, next) => {
    res.send(await objModel.originsList())
  })
  
router.post('/', [
  check('client_Id', 'El id del cliente es obligatorio').not().isEmpty(),
  check('url',       'La URL es obligatoria').not().isEmpty(),
  validateFields
],
  
  async (req, res, next) => {
    const respuesta = await objModel.post(req.body, next)
    res.send(respuesta)
  }
)

router.post('/application', [
  check('client_Id', 'El id del cliente es obligatorio').not().isEmpty(),
  check('applicationName', 'El nombre de la aplicación es obligatorio').not().isEmpty(),
  validateFields], async (req, res, next) => {
    let data = await objModel.saveApplication(req.body,  next)
    res.send(data)
  }
)

router.post('/api', [
  check('application_id', 'La id de la aplicación es obligatoria').not().isEmpty(),
  check('client_id', 'El id del cliente es obligatorio').not().isEmpty(),
  validateFields
], async (req, res, next) => {
  let data = await objModel.surplusRegistration(req.body, req.query.identification)
  res.send(data)
})

// router.post('/uploadFiles', [
//   validateFields
// ], upload.array('files'),
  
//   async (req, res, next) => {

//     let resp = await req.files.map(async file => {

//       let maxSize = process.env.LIMIT_FILE_SIZE / config.config.file_size_MB / config.config.file_size_MB // Convierte byte a MB
//       let fileSize = file.size / config.config.file_size_MB / config.config.file_size_MB // Convierte byte a MB

//       if (fileSize <= maxSize) {
//         file.path = file.path.replace(/\\/g,'/')
//         let insert = await objModel.postFiles(file, req.body['assetId'], req.body[`${file.originalname}`])

//         return { ok: true, data: insert, message: 'Archivo ' + file.originalname + ' subido con exito' }
//       } else {
//         return { ok: false, message: 'El archivo es demasiado grande, maximo ' + maxSize + 'MB y su archivo es de: ' + fileSize + 'MB' }
//       }
//     });

//     res.send(await Promise.all(resp))
//   }
// )

//PUT
router.put('/:id', async (req, res, next) => {
  const respuesta = await objModel.put(req.params.id, req.body, next)
  res.send(respuesta)
})

router.put('/surplus/updateSurplus', async (req, res, next) => {
  res.send(await objModel.updateSurplusState(req.query.identification, req.body, next))
})

//DELETE
router.delete('/delete/files', [
  validateFields
], async (req, res, next) => {
  const respuesta = await objModel.deleteFiles(req.body.deleteDocs, req.body.nameDelete, next)

  res.send(respuesta)
})
router.delete('/:id', async (req, res, next) => {
  const respuesta = await objModel.delete(req.params.id, next)
  res.send(respuesta)
})

module.exports = router
