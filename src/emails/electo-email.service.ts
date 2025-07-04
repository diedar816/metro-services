import { Injectable } from '@nestjs/common';
import { ElectoEmailDto, InscripcionEmailDto } from './dto/electo-email.dto';
import * as handlebars from 'handlebars';
import * as fs from 'fs';
import * as path from 'path';
import { createTransport } from 'nodemailer';

@Injectable()
export class ElectoEmailService {
  private transporter;
  // Sistema de monitoring
  private emailStats = {
    totalSent: 0,
    totalErrors: 0,
    lastSent: null as Date | null,
    recentLogs: [] as Array<{
      timestamp: Date;
      from: string;
      to: string;
      subject: string;
      template: string;
      status: 'success' | 'error';
      messageId?: string;
      error?: string;
      attachmentCount: number;
    }>
  };

  constructor() {
    const smtpPort = parseInt(process.env.SMTP_PORT || '587');
    const isSecure = smtpPort === 465; // SMTPS

    // SMTP Configuration with better error handling and fallback
    const smtpHost = process.env.SMTP_HOST || 'smtp.ethereal.email'; // Fallback to test server
    const smtpUser = process.env.SMTP_USER || 'test.user@ethereal.email';
    const smtpPass = process.env.SMTP_PASS || 'test.password';

    this.transporter = createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: isSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
      tls: {
        rejectUnauthorized: false,
        minVersion: 'TLSv1'
      },
      debug: process.env.NODE_ENV === 'development',
      logger: process.env.NODE_ENV === 'development',
    });

    // Verificar la conexión al iniciar
    this.transporter.verify((error, success) => {
      if (error) {
        console.error('Error en la configuración del servidor SMTP:', error);
      } else {
        console.log('Servidor SMTP está listo para enviar emails');
      }
    });
  }

  private async compilarTemplate(templateName: string, data: any): Promise<string> {
    const templatePath = path.join(process.cwd(), 'src', 'emails', 'templates', `${templateName}.hbs`);
    
    // Verificar que la plantilla existe
    if (!fs.existsSync(templatePath)) {
      console.error('Template file does not exist:', templatePath);
      
      // Verificar plantillas disponibles
      const templatesDir = path.join(process.cwd(), 'src', 'emails', 'templates');
      const availableTemplates: string[] = [];
      try {
        const files = fs.readdirSync(templatesDir);
        files.forEach((file: string) => {
          if (file.endsWith('.hbs')) {
            availableTemplates.push(file.replace('.hbs', ''));
          }
        });
      } catch (dirError) {
        console.error('Error reading templates directory:', dirError);
      }
      
      throw new Error(`Plantilla "${templateName}" no encontrada. Plantillas disponibles: ${availableTemplates.join(', ')}. Ruta buscada: ${templatePath}`);
    }

    try {
      console.log('Reading template file...');
      const template = fs.readFileSync(templatePath, 'utf8');
      console.log('Template file read successfully, length:', template.length);
      
      const compiledTemplate = handlebars.compile(template);
      const html = compiledTemplate(data);
      console.log('Template compiled successfully');
      return html;
    } catch (error) {
      throw new Error(`Error al procesar la plantilla ${templateName}: ${error.message}`);
    }
  }

  private logEmailEvent(data: any, status: 'success' | 'error', result?: any, error?: any) {
    const logEntry = {
      timestamp: new Date(),
      from: process.env.SMTP_FROM_NAME || 'Fiscalía General de la Nación',
      to: data.emailto,
      cc: data.emailSuplente || undefined,
      subject: data.procesoElectoral || data.titulo || 'Sin asunto',
      template: data.templateName,
      status,
      messageId: result?.messageId,
      error: error?.message,
      attachmentCount: 0
    };

    // Mantener solo los últimos 50 logs
    this.emailStats.recentLogs.unshift(logEntry);
    if (this.emailStats.recentLogs.length > 50) {
      this.emailStats.recentLogs = this.emailStats.recentLogs.slice(0, 50);
    }

    // Actualizar estadísticas
    if (status === 'success') {
      this.emailStats.totalSent++;
      this.emailStats.lastSent = new Date();
    } else {
      this.emailStats.totalErrors++;
    }

    // Log estructurado para debugging
    console.log('📧 EMAIL EVENT:', {
      status: status.toUpperCase(),
      timestamp: logEntry.timestamp.toISOString(),
      from: logEntry.from,
      to: logEntry.to,
      cc: logEntry.cc,
      subject: logEntry.subject,
      template: logEntry.template,
      messageId: logEntry.messageId,
      error: logEntry.error,
      totalSent: this.emailStats.totalSent,
      totalErrors: this.emailStats.totalErrors
    });
  }

  async enviarEmailVoto(data: ElectoEmailDto) {
    try {
      const html = await this.compilarTemplate(data.templateName, data);
      
      const displayName = process.env.SMTP_FROM_NAME || 'Sistema Electoral - Fiscalía General de la Nación';
      const fromEmail = process.env.SMTP_USER;

      const mailOptions = {
        from: `"${displayName}" <${fromEmail}>`,
        to: data.emailto,
        subject: `Proceso electoral para ${data.procesoElectoral}`,
        html: html,
        headers: {
          'X-Mailer': 'Fiscalia-Electoral-Service',
          'From': `"${displayName}" <${fromEmail}>`,
          'Sender': `"${displayName}" <${fromEmail}>`,
          'Reply-To': fromEmail
        }
      };

      console.log('Sending vote confirmation email to:', data.emailto);
      const result = await this.transporter.sendMail(mailOptions);
      
      // Log success
      this.logEmailEvent(data, 'success', result);

      return { 
        success: true, 
        message: 'Correo enviado exitosamente',
        messageId: result.messageId,
        timestamp: new Date().toISOString(),
        details: {
          to: data.emailto,
          subject: mailOptions.subject,
          template: data.templateName
        }
      };
    } catch (error) {
      console.error('Error sending vote confirmation email:', error);
      this.logEmailEvent(data, 'error', null, error);
      throw new Error(`Error al enviar el correo: ${error.message}`);
    }
  }

  async enviarEmailInscripcion(data: InscripcionEmailDto) {
    try {
      const html = await this.compilarTemplate(data.templateName, data);
      
      const displayName = process.env.SMTP_FROM_NAME || 'Sistema Electoral - Fiscalía General de la Nación';
      const fromEmail = process.env.SMTP_USER;

      const mailOptions = {
        from: `"${displayName}" <${fromEmail}>`,
        to: data.emailto,
        subject: `Inscripción Electoral - ${data.titulo}`,
        html: html,
        headers: {
          'X-Mailer': 'Fiscalia-Electoral-Service',
          'From': `"${displayName}" <${fromEmail}>`,
          'Sender': `"${displayName}" <${fromEmail}>`,
          'Reply-To': fromEmail
        }
      };

      if (data.emailSuplente) {
        mailOptions['cc'] = data.emailSuplente;
      }

      console.log('Sending registration confirmation email to:', data.emailto);
      const result = await this.transporter.sendMail(mailOptions);
      
      // Log success
      this.logEmailEvent(data, 'success', result);

      return { 
        success: true, 
        message: 'Correo enviado exitosamente',
        messageId: result.messageId,
        timestamp: new Date().toISOString(),
        details: {
          to: data.emailto,
          cc: data.emailSuplente,
          subject: mailOptions.subject,
          template: data.templateName
        }
      };
    } catch (error) {
      console.error('Error sending registration confirmation email:', error);
      this.logEmailEvent(data, 'error', null, error);
      throw new Error(`Error al enviar el correo: ${error.message}`);
    }
  }

  async getEmailMonitor() {
    const now = new Date();
    const last24h = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    
    const recentLogs = this.emailStats.recentLogs.filter(log => log.timestamp > last24h);
    const successCount = recentLogs.filter(log => log.status === 'success').length;
    const errorCount = recentLogs.filter(log => log.status === 'error').length;
    
    return {
      summary: {
        totalSent: this.emailStats.totalSent,
        totalErrors: this.emailStats.totalErrors,
        lastSent: this.emailStats.lastSent,
        successRate: this.emailStats.totalSent > 0 
          ? ((this.emailStats.totalSent / (this.emailStats.totalSent + this.emailStats.totalErrors)) * 100).toFixed(2) + '%'
          : 'N/A'
      },
      last24Hours: {
        totalSent: successCount,
        totalErrors: errorCount,
        successRate: (successCount + errorCount) > 0 
          ? ((successCount / (successCount + errorCount)) * 100).toFixed(2) + '%'
          : 'N/A'
      },
      recentLogs: this.emailStats.recentLogs.slice(0, 10)
    };
  }

  async verifySmtpConfig() {
    try {
      await this.transporter.verify();
      return {
        success: true,
        message: 'Configuración SMTP verificada correctamente',
        config: {
          host: process.env.SMTP_HOST,
          port: process.env.SMTP_PORT,
          secure: parseInt(process.env.SMTP_PORT || '587') === 465,
          authUser: process.env.SMTP_USER,
          fromName: process.env.SMTP_FROM_NAME
        }
      };
    } catch (error) {
      console.error('Error verificando configuración SMTP:', error);
      return {
        success: false,
        message: `Error en configuración SMTP: ${error.message}`,
        error: error.message
      };
    }
  }
}
