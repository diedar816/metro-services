import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import * as Handlebars from 'handlebars';
import { readFileSync, existsSync } from 'fs';
import { join } from 'path';

@Injectable()
export class EmailsService {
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

  async sendEmailWithTemplate(data: any, files: Express.Multer.File[]) {
    try {
      console.log('=== DEBUG: DATOS RECIBIDOS EN SERVICIO ===');
      console.log('data completo:', JSON.stringify(data, null, 2));
      console.log('data.fromName:', data.fromName);
      console.log('data.fromEmail:', data.fromEmail);
      console.log('Tipo de data.fromName:', typeof data.fromName);
      console.log('Longitud de data.fromName:', data.fromName ? data.fromName.length : 'undefined');
      console.log('========================================');
      
      // Usar la plantilla especificada en el parámetro templateName
      const templatePath = join(process.cwd(), 'src', 'emails', 'templates', `${data.templateName}.hbs`);
      console.log('Ruta de la plantilla:', templatePath);
      console.log('Working directory:', process.cwd());
      console.log('Template name:', data.templateName);
      
      // Verificar que la plantilla existe
      if (!existsSync(templatePath)) {
        console.error('Template file does not exist:', templatePath);
        
        // Verificar plantillas disponibles
        const templatesDir = join(process.cwd(), 'src', 'emails', 'templates');
        const availableTemplates: string[] = [];
        try {
          const files = require('fs').readdirSync(templatesDir);
          files.forEach((file: string) => {
            if (file.endsWith('.hbs')) {
              availableTemplates.push(file.replace('.hbs', ''));
            }
          });
        } catch (dirError) {
          console.error('Error reading templates directory:', dirError);
        }
        
        throw new Error(`Plantilla "${data.templateName}" no encontrada. Plantillas disponibles: ${availableTemplates.join(', ')}. Ruta buscada: ${templatePath}`);
      }
      
      console.log('Reading template file...');
      const source = readFileSync(templatePath, 'utf8');
      console.log('Template file read successfully, length:', source.length);
      
      const template = Handlebars.compile(source);
      const html = template(data);
      console.log('Template compiled successfully');

      // SMTP Configuration with better error handling and fallback
      const smtpHost = process.env.SMTP_HOST || 'smtp.ethereal.email'; // Fallback to test server
      const smtpPort = Number(process.env.SMTP_PORT) || 587;
      const smtpUser = process.env.SMTP_USER || 'test.user@ethereal.email';
      const smtpPass = process.env.SMTP_PASS || 'test.password';
      const isSecurePort = smtpPort === 465; // Port 465 uses direct SSL, others use STARTTLS
        
        console.log('SMTP Configuration:', {
          host: smtpHost,
          port: smtpPort,
          secure: isSecurePort,
          user: smtpUser ? '***' : 'not set',
          usingFallback: !process.env.SMTP_HOST ? 'YES - Using Ethereal test server' : 'NO'
        });
        
        // For test/development: create test account if using fallback
        let finalSmtpConfig = {
          host: smtpHost,
          port: smtpPort,
          user: smtpUser,
          pass: smtpPass
        };
        
        if (!process.env.SMTP_HOST && smtpHost === 'smtp.ethereal.email') {
          console.log('⚠️ SMTP_HOST no configurado, creando cuenta de prueba Ethereal...');
          try {
            const testAccount = await nodemailer.createTestAccount();
            finalSmtpConfig = {
              host: 'smtp.ethereal.email',
              port: 587,
              user: testAccount.user,
              pass: testAccount.pass
            };
            console.log('✅ Cuenta de prueba Ethereal creada:', {
              user: testAccount.user,
              pass: '***',
              previewUrl: 'https://ethereal.email'
            });
          } catch (testError) {
            console.warn('No se pudo crear cuenta de prueba Ethereal, usando valores por defecto');
          }
        }
        
        const transporter = nodemailer.createTransport({
          host: finalSmtpConfig.host,
          port: finalSmtpConfig.port,
          secure: isSecurePort, // true for 465, false for other ports
          auth: {
            user: finalSmtpConfig.user,
            pass: finalSmtpConfig.pass,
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

        console.log('Attachments prepared:', attachments.length);
        if (attachments.length > 0) {
          console.log('Attachment details:', attachments.map(a => ({
            filename: a.filename,
            size: `${(a.content.length / 1024).toFixed(2)}KB`
          })));
        }

        // Generar asunto dinámicamente basado en la plantilla y datos disponibles
        const subject = this.generateEmailSubject(data);

        // Configuración del remitente con nombre profesional
        const authUser = finalSmtpConfig.user; // Usuario real para autenticación
        const fromEmail = authUser; // Siempre usar la cuenta real para evitar problemas
        
        console.log('📧 Configuración de usuario final:', {
          authUser: authUser,
          fromEmail: fromEmail,
          isTestAccount: finalSmtpConfig.host === 'smtp.ethereal.email'
        });
        
        // Generar nombre de visualización profesional
        const displayName = this.generateSenderDisplayName(data, authUser);
        
        console.log('=== CONFIGURACIÓN FINAL DEL REMITENTE ===');
        console.log('Datos recibidos:', {
          'data.fromName': data.fromName,
          'data.fromEmail': data.fromEmail,
          'data.templateName': data.templateName
        });
        console.log(`Nombre final generado: "${displayName}"`);
        console.log(`FROM completo: "${displayName}" <${fromEmail}>`);
        console.log('==========================================');
        
        if (data.fromEmail && data.fromEmail !== authUser) {
          console.warn(`NOTA: Email deseado "${data.fromEmail}" usado solo para generar nombre. Email real: ${authUser}`);
        }

        console.log('Email configuration:', {
          authUser: authUser, // Usuario real para SMTP y FROM
          displayName: displayName, // Nombre personalizable que verá el destinatario
          fullFrom: `"${displayName}" <${fromEmail}>`,
          to: data.emailto,
          cc: data.ccemail || 'N/A',
          subject,
          templateUsed: data.templateName,
          note: 'Usando nombre profesional personalizado'
        });

        const mailOptions = {
          from: `"${displayName}" <${fromEmail}>`, // Solo cambiar nombre, no dirección
          to: data.emailto,
          cc: data.ccemail || undefined,
          subject,
          html,
          attachments,
          headers: {
            'X-Mailer': 'Fiscalia-Nuntius-Service',
            'From': `"${displayName}" <${fromEmail}>`, // Forzar header From explícito
            'Sender': `"${displayName}" <${fromEmail}>`, // Añadir header Sender
            'Reply-To': fromEmail,
            // Headers adicionales para forzar el nombre
            'X-Sender': displayName,
            'X-From-Name': displayName
          }
        };

        console.log('=== MAIL OPTIONS FINAL ===');
        console.log('from:', mailOptions.from);
        console.log('headers.From:', mailOptions.headers['From']);
        console.log('headers.Sender:', mailOptions.headers['Sender']);
        console.log('displayName usado:', displayName);
        console.log('==========================');

        console.log('Sending email to:', data.emailto);
        console.log('Subject:', subject);
        const result = await transporter.sendMail(mailOptions);
        console.log('Email sent successfully:', result.messageId || 'unknown');
        
        // Si estamos usando Ethereal, mostrar URL de preview
        if (finalSmtpConfig.host === 'smtp.ethereal.email' && result.messageId) {
          const previewUrl = nodemailer.getTestMessageUrl(result);
          console.log('📧 Preview URL (Ethereal):', previewUrl);
        }

        // Log email event
        this.logEmailEvent(data, 'success', result, files);

        return { 
          message: 'Correo enviado correctamente', 
          messageId: result.messageId || 'unknown',
          timestamp: new Date().toISOString(),
          previewUrl: finalSmtpConfig.host === 'smtp.ethereal.email' ? nodemailer.getTestMessageUrl(result) : undefined,
          details: {
            from: displayName,
            to: data.emailto,
            cc: data.ccemail,
            subject: subject,
            template: data.templateName,
            attachments: files?.length || 0,
            smtpServer: finalSmtpConfig.host
          },
          stats: {
            totalSent: this.emailStats.totalSent,
            totalErrors: this.emailStats.totalErrors
          }
        };
        
    } catch (error) {
      console.error('Error sending email:', error);
      // Log error event
      this.logEmailEvent(data, 'error', null, error);
      throw new Error(`Error enviando correo: ${error.message}`);
    }
  }

  private generateEmailSubject(data: any): string {
    // Determinar el prefijo del sistema basado en fromName o fromEmail
    let systemPrefix = '';
    
    if (data.fromName && data.fromName !== 'Fiscalía General de la Nación') {
      // Si hay un fromName personalizado, usarlo como prefijo
      systemPrefix = `[${data.fromName}] `;
    } else if (data.fromEmail && data.fromEmail !== process.env.SMTP_USER) {
      // Si hay un fromEmail, generar prefijo basado en él
      const emailParts = data.fromEmail.split('@');
      const localPart = emailParts[0];
      
      const emailToSystemMap: { [key: string]: string } = {
        'notificaciones': 'NOTIFICACIONES',
        'consultas': 'CONSULTAS',
        'solicitudes': 'SOLICITUDES',
        'avisos': 'AVISOS',
        'alertas': 'ALERTAS',
        'citaciones': 'CITACIONES',
        'tramites': 'TRÁMITES',
        'fusion': 'FUSIONDATA',
        'bsbd': 'BSBD'
      };
      
      const systemName = emailToSystemMap[localPart.toLowerCase()] || localPart.toUpperCase();
      systemPrefix = `[${systemName}] `;
    }
    
    // Generar asunto basado en la plantilla y datos disponibles
    switch (data.templateName) {
      case 'solicitud':
        if (data.consecutivo && data.delito) {
          return `${systemPrefix}Solicitud de ${data.tipoSolicitud || 'Consulta a BSBD'} No. ${data.consecutivo} por ${data.delito}${data.ft ? ' - ' + data.ft : ''}`;
        } else if (data.consecutivo) {
          return `${systemPrefix}Solicitud No. ${data.consecutivo} - ${data.tipoSolicitud || 'Consulta a BSBD'}`;
        } else {
          return `${systemPrefix}Solicitud de ${data.tipoSolicitud || 'Consulta a BSBD'} - Fiscalía General de la Nación`;
        }
      case 'sendmailRequest':
        if (data.consecutivo && data.solicitud && data.ft) {
          return `${systemPrefix}Notificación Oficial No. ${data.consecutivo} - ${data.solicitud} - ${data.ft }`;
        } else if (data.consecutivo) {
          return `${systemPrefix}Notificación Oficial No. ${data.consecutivo}`;
        } else if (data.solicitud) {
          return `${systemPrefix}Notificación Oficial - ${data.solicitud}`;
        } else {
          return `${systemPrefix}Notificación Oficial -  Fiscalía General de la Nación`;
        }
      case 'sendmailRequester':
        if (data.consecutivo && data.solicitud) {
          return `${systemPrefix}Respuesta Oficial No. ${data.consecutivo} - ${data.solicitud}`;
        } else if (data.consecutivo) {
          return `${systemPrefix}Respuesta Oficial No. ${data.consecutivo}`;
        } else if (data.titulo) {
          return `${systemPrefix}${data.titulo}`;
        } else {
          return `${systemPrefix}Respuesta Oficial - Fiscalía General de la Nación`;
        }
      case 'reiteracion':
        if (data.consecutivo && data.delito) {
          return `${systemPrefix}⚠️ REITERACIÓN URGENTE No. ${data.consecutivo} - ${data.delito}`;
        } else if (data.consecutivo) {
          return `${systemPrefix}⚠️ REITERACIÓN URGENTE No. ${data.consecutivo}`;
        } else if (data.solicitud) {
          return `${systemPrefix}⚠️ REITERACIÓN URGENTE - ${data.solicitud}`;
        } else {
          return `${systemPrefix}⚠️ REITERACIÓN URGENTE - Respuesta Requerida`;
        }
      case 'prorroga':
        if (data.consecutivo && data.solicitud) {
          return `${systemPrefix}✅ Prórroga Autorizada No. ${data.consecutivo} - ${data.solicitud}`;
        } else if (data.consecutivo) {
          return `${systemPrefix}✅ Prórroga Autorizada No. ${data.consecutivo}`;
        } else if (data.solicitud) {
          return `${systemPrefix}✅ Prórroga Autorizada - ${data.solicitud}`;
        } else {
          return `${systemPrefix}✅ Prórroga Autorizada - Fiscalía General de la Nación`;
        }
      case 'RequestCentralConsultasReg':
        if (data.consecutivo && data.entidad) {
          return `${systemPrefix}📋 Nueva Solicitud No. ${data.consecutivo} - ${data.entidad}`;
        } else if (data.consecutivo) {
          return `${systemPrefix}📋 Nueva Solicitud No. ${data.consecutivo} - FUSION DATA`;
        } else if (data.entidad) {
          return `${systemPrefix}📋 Nueva Solicitud para ${data.entidad} - FUSION DATA`;
        } else {
          return `${systemPrefix}📋 Nueva Solicitud - Plataforma FUSION DATA`;
        }
      case 'RequesterRegistraduria':
        if (data.consecutivo && data.nameto) {
          return `${systemPrefix}📄 Respuesta Consulta Registraduría No. ${data.consecutivo} - ${data.nameto}`;
        } else if (data.consecutivo) {
          return `${systemPrefix}📄 Respuesta Consulta Registraduría No. ${data.consecutivo}`;
        } else if (data.nameto) {
          return `${systemPrefix}📄 Respuesta Consulta Registraduría para ${data.nameto}`;
        } else {
          return `${systemPrefix}📄 Respuesta Consulta Registraduría - FUSION DATA`;
        }
      case 'sendmailResponser':
        if (data.consecutivo && data.entidad) {
          return `${systemPrefix}✅ Confirmación Respuesta No. ${data.consecutivo} - ${data.entidad}`;
        } else if (data.consecutivo) {
          return `${systemPrefix}✅ Confirmación Respuesta No. ${data.consecutivo}`;
        } else if (data.entidad) {
          return `${systemPrefix}✅ Confirmación Respuesta de ${data.entidad}`;
        } else {
          return `${systemPrefix}✅ Confirmación de Respuesta - FUSION DATA`;
        }
      default:
        return `${systemPrefix}Comunicación de la Fiscalía General de la Nación - ${data.templateName}`;
    }
  }

  /**
   * Genera un nombre de remitente profesional basado en el tipo de notificación
   */
  private generateSenderDisplayName(data: any, authUser: string): string {
    const defaultName = process.env.SMTP_FROM_NAME || 'Fiscalía General de la Nación';
    
    console.log('=== DEBUG GENERATE SENDER DISPLAY NAME ===');
    console.log('data:', JSON.stringify(data, null, 2));
    console.log('data.fromName:', data.fromName);
    console.log('data.fromEmail:', data.fromEmail);
    console.log('data.templateName:', data.templateName);
    console.log('authUser:', authUser);
    console.log('defaultName:', defaultName);
    
    // PRIORIDAD 1: Si se especifica un fromName personalizado, usarlo EXACTAMENTE como viene
    if (data.fromName) {
      console.log('✅ USANDO FROMNAME PERSONALIZADO:', data.fromName);
      const trimmedName = data.fromName.trim();
      console.log('✅ NOMBRE DESPUÉS DE TRIM:', trimmedName);
      return trimmedName;
    } else {
      console.log('❌ NO HAY FROMNAME, data.fromName es:', data.fromName);
    }
    
    // PRIORIDAD 2: Si se especifica un fromEmail, generar un nombre basado en el tipo de notificación
    if (data.fromEmail && data.fromEmail !== authUser) {
      console.log('✅ USANDO FROMEMAIL PARA GENERAR NOMBRE:', data.fromEmail);
      const emailParts = data.fromEmail.split('@');
      const localPart = emailParts[0];
      
      // Mapear nombres de email a nombres profesionales
      const emailToNameMap: { [key: string]: string } = {
        'notificaciones': 'Sistema de Notificaciones',
        'consultas': 'Sistema de Consultas',
        'solicitudes': 'Sistema de Solicitudes',
        'avisos': 'Sistema de Avisos',
        'alertas': 'Sistema de Alertas',
        'citaciones': 'Sistema de Citaciones',
        'tramites': 'Sistema de Trámites',
        'fusion': 'Plataforma FusionData',
        'bsbd': 'Sistema BSBD'
      };
      
      const professionalName = emailToNameMap[localPart.toLowerCase()] || 
                              localPart.charAt(0).toUpperCase() + localPart.slice(1);
      
      const generatedName = `${professionalName} - ${defaultName}`;
      console.log('✅ NOMBRE GENERADO DESDE FROMEMAIL:', generatedName);
      return generatedName;
    }
    
    // PRIORIDAD 3: Generar nombre basado en el tipo de plantilla
    let templateBasedName;
    switch (data.templateName) {
      case 'solicitud':
        templateBasedName = `Sistema de Solicitudes - ${defaultName}`;
        break;
      case 'sendmailRequest':
        templateBasedName = `Sistema de Notificaciones - ${defaultName}`;
        break;
      case 'sendmailRequester':
        templateBasedName = `Sistema de Respuestas - ${defaultName}`;
        break;
      case 'reiteracion':
        templateBasedName = `Sistema de Reiteraciones - ${defaultName}`;
        break;
      case 'prorroga':
        templateBasedName = `Sistema de Prórrogas - ${defaultName}`;
        break;
      case 'sendmailResponser':
        templateBasedName = `Sistema de Confirmaciones - ${defaultName}`;
        break;
      default:
        templateBasedName = defaultName;
    }
    
    console.log('✅ USANDO NOMBRE BASADO EN PLANTILLA:', templateBasedName);
    console.log('==========================================');
    return templateBasedName;
  }

  async verifySmtpConfig() {
    try {
      const smtpPort = Number(process.env.SMTP_PORT) || 587;
      const isSecurePort = smtpPort === 465;
      
      const authUser = process.env.SMTP_USER;
      const defaultAlias = process.env.SMTP_FROM || authUser;
      const defaultName = process.env.SMTP_FROM_NAME || 'Fiscalía General de la Nación';

      if (!process.env.SMTP_HOST) {
        throw new Error('SMTP_HOST no está configurado');
      }
      if (!process.env.SMTP_USER) {
        throw new Error('SMTP_USER no está configurado');
      }
      if (!process.env.SMTP_PASS) {
        throw new Error('SMTP_PASS no está configurado');
      }

      console.log('Verificando configuración SMTP:', {
        host: process.env.SMTP_HOST,
        port: smtpPort,
        secure: isSecurePort,
        authUser: authUser,
        defaultAlias: `"${defaultName}" <${defaultAlias}>`,
        note: 'Los alias pueden personalizarse por petición usando fromEmail/fromName',
      });

      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: smtpPort,
        secure: isSecurePort,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
        tls: {
          rejectUnauthorized: false,
        },
      });

      await transporter.verify();
      
      return {
        success: true,
        message: 'Configuración SMTP verificada correctamente',
        config: {
          host: process.env.SMTP_HOST,
          port: smtpPort,
          secure: isSecurePort,
          authUser: authUser,
          defaultAlias: `"${defaultName}" <${defaultAlias}>`,
          note: 'Los alias pueden personalizarse por petición usando fromEmail/fromName',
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

  private logEmailEvent(data: any, status: 'success' | 'error', result?: any, error?: any) {
    const logEntry = {
      timestamp: new Date(),
      from: this.generateSenderDisplayName(data, process.env.SMTP_USER || 'unknown'),
      to: data.emailto,
      cc: data.ccemail || undefined,
      subject: this.generateEmailSubject(data),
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

  async getEmailMonitor() {
    const now = new Date();
    const last24h = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    
    const recentLogs = this.emailStats.recentLogs.filter(log => log.timestamp > last24h);
    const successCount = recentLogs.filter(log => log.status === 'success').length;
    const errorCount = recentLogs.filter(log => log.status === 'error').length;
    
    // Estadísticas por template
    const templateStats = recentLogs.reduce((acc, log) => {
      if (!acc[log.template]) {
        acc[log.template] = { success: 0, error: 0 };
      }
      acc[log.template][log.status]++;
      return acc;
    }, {} as Record<string, { success: number; error: number }>);

    // Estadísticas por sistema remitente
    const senderStats = recentLogs.reduce((acc, log) => {
      if (!acc[log.from]) {
        acc[log.from] = { success: 0, error: 0 };
      }
      acc[log.from][log.status]++;
      return acc;
    }, {} as Record<string, { success: number; error: number }>);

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
      statistics: {
        byTemplate: templateStats,
        bySender: senderStats
      },
      recentLogs: this.emailStats.recentLogs.slice(0, 10).map(log => ({
        timestamp: log.timestamp.toISOString(),
        status: log.status,
        from: log.from,
        to: log.to,
        subject: log.subject,
        template: log.template,
        messageId: log.messageId,
        error: log.error
      })),
      system: {
        smtpUser: process.env.SMTP_USER,
        defaultName: process.env.SMTP_FROM_NAME || 'Fiscalía General de la Nación',
        templatesAvailable: ['solicitud', 'sendmailRequest', 'sendmailRequester', 'sendmailResponser', 'reiteracion', 'prorroga'],
        monitoringActive: true
      }
    };
  }
}
