var express = require('express')
var fs = require('fs')
// const passport = require('passport')

var router = express.Router()

router.get('/',   function (req, res, next) {
  var data = fs.readFileSync('./version', 'utf8')
  res.writeHead(200, { 'Content-Type': 'text/html' })
  res.write(data.replace(/\r|\n/g, '<br/>'))
  res.end()
})

module.exports = router
