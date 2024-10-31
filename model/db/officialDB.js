const { exec1 } = require("./dbModel1");

class OfficialDB {

  searchByEmail(fields) {
    return new Promise(function (resolve, reject) {

      const sql = `SELECT COD_TIP_DOCUMENTO, NOM_TIP_DOCUMENTO, NUM_DOCUMENTO,
                   NOM_NOMBRES, NOM_NOMBRES, NOM_PRI_APELLIDO, NOM_SEG_APELLIDO,
                   COD_CARGO, NOM_CARGO, COD_DEP_UBICACION, NOM_DEP_UBICACION, NOM_CORREO
                   FROM kctinter.datos_funcionario
                   WHERE NOM_CORREO = :email AND COD_EST_PLANTA = 'A'
                   `;
  
          var objFilter = [];
          objFilter.push(fields.email);
          exec1(sql, objFilter, true, (data) => {
            if (data.rows && data.rows.length > 0) {
              const row = data.rows[0]; // Asumiendo que solo habrá una fila
              let info = {
                status: 200,
                data: {
                  cedula:      row.NUM_DOCUMENTO,
                  nombres:     row.NOM_NOMBRES,
                  papellido:   row.NOM_PRI_APELLIDO,
                  sapellido:   row.NOM_SEG_APELLIDO,
                  email:       row.NOM_CORREO,
                  dependencia: row.NOM_DEP_UBICACION,
                  cargo:       row.NOM_CARGO,
                }
              };
              console.log("TLA información SEARCHBYEMAIL");
              console.log(info);
              resolve(info);
            } else {
              resolve({
                ok: false,
                mensaje: "No existe funcionario con ese correo"
              });
            }
          }, function (err) {
              console.log("No existe funcionario con ese correo", err);
              resolve({
                ok: false,
                mensaje: "No existe funcionario con ese correo"
            });
          });
        });
  }


  searchByDocument(fields) {
    return new Promise(function (resolve, reject) {

      console.log(fields);
      const sql = `SELECT COD_TIP_DOCUMENTO, NOM_TIP_DOCUMENTO, NUM_DOCUMENTO,
                   NOM_NOMBRES, NOM_NOMBRES, NOM_PRI_APELLIDO, NOM_SEG_APELLIDO,
                   COD_CARGO, NOM_CARGO, COD_DEP_UBICACION, NOM_DEP_UBICACION
                   FROM kctinter.datos_funcionario
                   WHERE COD_TIP_DOCUMENTO = : cod_tip_documento 
                   AND   NUM_DOCUMENTO     = : num_documento
                   AND COD_EST_PLANTA = 'A'
                   `;
  
          var objFilter = [];
          objFilter.push(fields.tipoDocumento);
          objFilter.push(fields.identificacion);
          exec1(sql, objFilter, true, (data) => {
            if (data.rows && data.rows.length > 0) {
              const row = data.rows[0]; // Asumiendo que solo habrá una fila
              let info = {
                ok: true,
                data: {
                  Cedula:      row.NUM_DOCUMENTO,
                  nombres:     row.NOM_NOMBRES,
                  papellido:   row.NOM_PRI_APELLIDO,
                  sapellido:   row.NOM_SEG_APELLIDO,
                  email:       row.NOM_CORREO,
                  dependencia: row.NOM_DEP_UBICACION,
                  Cargo:       row.NOM_CARGO,
                }
              };
              res.status(200).json(info);
            } else {
              resolve({
                ok: false,
                mensaje: "No existe funcionario con esa identificación"
              });
            }
          }, function (err) {
              console.log("No existe funcionario con esa identificacion", err);
              resolve({
                ok: false,
                mensaje: "No existe funcionario con esa identificación"
            });
          });
        });
  }

  searchAbsense(fields) {
    return new Promise(function (resolve, reject) {

      console.log(fields);
      const sql = `SELECT COD_TIP_DOCUMENTO, NOM_TIP_DOCUMENTO, NUM_DOCUMENTO, COD_EST_PLANTA,
                   NOM_EST_AUSENTISMO, COD_TIP_AUSENTISMO, NOM_TIP_AUSENTISMO,
                   FEC_INI_AUSENTISMO, FEC_FIN_AUSENTISMO
                   FROM kctinter.datos_funcionario
                   WHERE COD_TIP_DOCUMENTO = : cod_tip_documento 
                   AND   NUM_DOCUMENTO     = : num_documento
                   `;
  
          var objFilter = [];
          objFilter.push(fields.tipoDocumento);
          objFilter.push(fields.identificacion);
          exec1(sql, objFilter, true, (data) => {
            if (data.rows && data.rows.length > 0) {
              const row = data.rows[0]; // Asumiendo que solo habrá una fila
              let info = {
                ok: true,
                data: {
                  Cedula:      row.NUM_DOCUMENTO,
                  nombres:     row.NOM_NOMBRES,
                  papellido:   row.NOM_PRI_APELLIDO,
                  sapellido:   row.NOM_SEG_APELLIDO,
                  email:       row.NOM_CORREO,
                  dependencia: row.NOM_DEP_UBICACION,
                  Cargo:       row.NOM_CARGO,
                  
                }
              };
              res.status(200).json(info);
            } else {
              resolve({
                ok: false,
                mensaje: "No existe funcionario con esa identificación"
              });
            }
          }, function (err) {
              console.log("No existe funcionario con esa identificacion", err);
              resolve({
                ok: false,
                mensaje: "No existe funcionario con esa identificación"
            });
          });
        });
  }

  searchByName(fields) {
    return new Promise(function (resolve, reject) {

      console.log(fields);
      const searchName      = `%${nombres}%`;
      const searchPapellido = `%${primerApellido}%`;
      const searchSapellido = `%${segundoApellido}%`;
      const sql = `SELECT COD_TIP_DOCUMENTO, NOM_TIP_DOCUMENTO, NUM_DOCUMENTO,
                   NOM_NOMBRES, NOM_NOMBRES, NOM_PRI_APELLIDO, NOM_SEG_APELLIDO,
                   COD_CARGO, NOM_CARGO, COD_DEP_UBICACION, NOM_DEP_UBICACION
                   FROM kctinter.datos_funcionario
                   WHERE NOM_NOMBRES       LIKE : nom_nombres
                   AND   NOM_PRI_APELLIDO  LIKE : nom_pri_apellido
                   AND   NOM_SEG_APELLIDO  LIKE : nom_seg_apellido
                   AND COD_EST_PLANTA = 'A'
                   `;
  
          var objFilter = [];
          objFilter.push(searchName);
          objFilter.push(searchPapellido);
          objFilter.push(searchSapellido);
          exec1(sql, objFilter, true, (data) => {
            if (data.rows && data.rows.length > 0) {
              const row = data.rows[0]; // Asumiendo que solo habrá una fila
              let info = {
                ok: true,
                data: {
                  Cedula:      row.NUM_DOCUMENTO,
                  nombres:     row.NOM_NOMBRES,
                  papellido:   row.NOM_PRI_APELLIDO,
                  sapellido:   row.NOM_SEG_APELLIDO,
                  email:       row.NOM_CORREO,
                  dependencia: row.NOM_DEP_UBICACION,
                  Cargo:       row.NOM_CARGO,
                }
              };
              res.status(200).json(info);
            } else {
              resolve({
                ok: false,
                mensaje: "No existe funcionario con esos criterios de busqueda"
              });
            }
          }, function (err) {
              console.log("No existe funcionario con esos criterios de busqueda", err);
              resolve({
                ok: false,
                mensaje: "No existe funcionario con esos criterios de busqueda"
            });
          });
        });
  }

}

module.exports = OfficialDB