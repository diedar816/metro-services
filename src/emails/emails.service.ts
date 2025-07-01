import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import * as Handlebars from 'handlebars';
import { readFileSync } from 'fs';
import { join } from 'path';

@Injectable()
export class EmailsService {
  async sendEmailWithTemplate(data: any, files: Express.Multer.File[]) {
    try {
      const templatePath = join(process.cwd(), 'src', 'emails', 'templates', 'solicitud.hbs');
      console.log('Ruta de la plantilla:', templatePath);
      const source = readFileSync(templatePath, 'utf8');
      const template = Handlebars.compile(source);
      const html = template(data);

      // SMTP Configuration with better error handling
      const smtpPort = Number(process.env.SMTP_PORT) || 587;
      const isSecurePort = smtpPort === 465; // Port 465 uses direct SSL, others use STARTTLS
      
      console.log('SMTP Configuration:', {
        host: process.env.SMTP_HOST,
        port: smtpPort,
        secure: isSecurePort,
        user: process.env.SMTP_USER ? '***' : 'not set'
      });
      
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: smtpPort,
        secure: isSecurePort, // true for 465, false for other ports
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
        // Additional options for better compatibility
        tls: {
          // Do not fail on invalid certificates (for development)
          rejectUnauthorized: false,
        },
        // For debugging connection issues
        debug: process.env.NODE_ENV === 'development',
        logger: process.env.NODE_ENV === 'development',
      });

      // Test the connection first
      await transporter.verify();
      console.log('SMTP connection verified successfully');

      const attachments = (files || []).map((file) => ({
        filename: file.originalname,
        content: file.buffer,
      }));

      const mailOptions = {
        from: `"${process.env.SMTP_FROM_NAME}" <${process.env.SMTP_FROM}>`,
        to: data.emailto,
        cc: data.ccemail,
        subject: `Solicitud de ${data.tipoSolicitud || 'Consulta a BSBD'} No. ${data.consecutivo} por ${data.delito} ${data.ft}`,
        html,
        attachments,
      };

      console.log('Sending email to:', data.emailto);
      const result = await transporter.sendMail(mailOptions);
      console.log('Email sent successfully:', result.messageId);

      return { message: 'Correo enviado correctamente', messageId: result.messageId };
    } catch (error) {
      console.error('Error sending email:', error);
      throw new Error(`Error enviando correo: ${error.message}`);
    }
  }
}
