const {response} = require('express');
const { validator } = require('express-validator')
const ConfigAuditTableBD = require("../model/db/configAuditTableBD");
const configAudit = new ConfigAuditTableBD();

const validateAudit = async (req, res, next) => { 
    const urlRequest = req.baseUrl.split('/');
    const confURL = await configAudit.getConfigURL(urlRequest[1]).then();
    
    if(confURL.ok && confURL.data[0]){
        console.log("Entra a validar campos de auditoria");
        if(!req.body.user_id){
            return res.status(400).json({
                ok: false,
                errors: "El campo de Auditoria User ID es obligatorio"           
            });
        }
        if(!req.body.user_ip){
            return res.status(400).json({
                ok: false,
                errors: "El campo de Auditoria User IP es obligatorio"           
            });
        }
    }else{
        console.log("No entra a validar campos de auditoria")
    }
    
    next();
}

module.exports = { validateAudit }