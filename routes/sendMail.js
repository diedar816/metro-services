const express = require('express')
const passport = require('passport')
const objModel = require('../model/mailerModel')

var router = express.Router()

router.post('/', async (req, res, next) => {
  let subject = req.query.subject || ''
  let emailEnd = req.query.emailEnd || ''
  let content = req.body.content || ''
  let cc = req.body.cc || []
  res.send(await objModel.sendMail(subject, emailEnd, content,cc, next))
})

module.exports = router
