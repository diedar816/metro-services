var nodemailer = require('nodemailer')
module.exports = {
  async sendMail(subject, emailEnd, content, cc = []) {

    const MAIL_DRIVER = 'smtp'
    const MAIL_HOST = process.env.SMTP_HOST; //'10.1.7.218';
    const MAIL_PORT = process.env.SMTP_PORT; //'2540';
    const MAIL_USERNAME = process.env.SMTP_MAIL; //'notificacion@rhtconsultores.net';
    const MAIL_PASSWORD = process.env.SMTP_MAIL_PASS; //'429Sc63MCK47sa';
    const MAIL_ENCRYPTION = process.env.SMTP_SECURE == "true";
    const MAIL_FROM_NAME = 'Envio_Clave';

    var MailOptions = {}

    MailOptions = {
      from: MAIL_USERNAME,
      to: emailEnd,
      cc: cc,
      subject: subject,
      html: content
    }

    var transporter = nodemailer.createTransport({
      host: MAIL_HOST,
      secure: MAIL_ENCRYPTION,
      port: MAIL_PORT,
      auth: {
        user: MAIL_USERNAME,
        pass: MAIL_PASSWORD,
      },
      tls: {
        rejectUnauthorized: false,
        ciphers: 'SSLv3'
      }
    })

    try {
      console.log(MailOptions)
      var result = await transporter.sendMail(MailOptions)
      return {
        message: 'El correo fue enviado satisfactoriamente a '+emailEnd+'.',
        error: false,
        result
      }
    } catch (e) {
      console.log('Error trycath mailerModel/sendMail: ', e);

      return {
        message: `Ocurrio un error el TC-SM intente de nuevo mas tarde.`,
        error: true,
        messageError: `${e.toString()} (${e.errno})`
      }
    }
  }
}