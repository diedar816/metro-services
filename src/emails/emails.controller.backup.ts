import {
  Controller,
  Post,
  Body,
  UploadedFiles,
  UseInterceptors,
  BadRequestException,
  UseGuards,
  Req,
  Get,
} from '@nestjs/common';
import { AnyFilesInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import { EmailsService } from './emails.service';
import { CreateEmailDto } from './dto/create-email.dto';
import { Express } from 'express';
import {
  ApiTags,
  ApiOperation,
  ApiConsumes,
  ApiBody,
  ApiResponse,
  ApiSecurity,
} from '@nestjs/swagger';
import { ApiKeyGuard } from 'src/guards/api-key.guard';
import { Request } from 'express';

@ApiTags('Emails')
@Controller('emails')
@UseGuards(ApiKeyGuard)
@ApiSecurity("API-KEY")
export class EmailsController {
  constructor(private readonly emailsService: EmailsService) {}

  @Post('send')
  @UseInterceptors(AnyFilesInterceptor({
    storage: memoryStorage(),
    limits: { 
      fileSize: 10 * 1024 * 1024, // 10MB por archivo
      files: 10 // máximo 10 archivos
    },
  }))
  @ApiOperation({ summary: 'Simula el envío de un correo con plantilla y adjuntos' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: 'Formulario para enviar correo con plantilla HTML y archivos adjuntos',
    schema: {
      type: 'object',
      properties: {
        templateName: { 
          type: 'string', 
          example: 'solicitud',
          description: 'Nombre de la plantilla a usar (sin .hbs)',
        },
        emailto: { type: 'string', example: 'destinatario@correo.com' },
        nameto: { type: 'string', example: 'Nombre Destinatario' },
        ccemail: { type: 'string', example: 'copias@correo.com' },
        nametoc: { type: 'string', example: 'Nombre Copia' },
        entidad: { type: 'string', example: 'Entidad XYZ' },
        solicitud: { type: 'string', example: 'Solicitud de información' },
        consecutivo: { type: 'string', example: '123456' },
        delito: { type: 'string', example: 'Delito X' },
        md5: { type: 'string', example: 'abc123xyz' },
        ft: { type: 'string', example: 'Fecha término' },
        tipoSolicitud: { type: 'string', example: 'Consulta a BSBD' },
        fromEmail: { 
          type: 'string', 
          example: 'notificaciones@fiscalia.gov.co',
          description: 'Dirección de correo del remitente personalizada (opcional)'
        },
        fromName: { 
          type: 'string', 
          example: 'Sistema de Notificaciones - Fiscalía',
          description: 'Nombre del remitente personalizado (opcional)'
        },
        attachments: {
          type: 'array',
          items: {
            type: 'string',
            format: 'binary',
          },
          description: 'Archivos adjuntos. Acepta cualquier nombre de campo: attachments, attachments[], files, etc.',
        },
      },
      required: ['templateName', 'emailto', 'nameto'],
    },
  })
  @ApiResponse({ status: 201, description: 'Correo enviado correctamente.' })
  @ApiResponse({ status: 400, description: 'Error en los datos o archivos inválidos.' })
  async sendEmail(
    @Req() req: Request,
    @UploadedFiles() files: Array<Express.Multer.File>,
  ) {
    console.log('Files received:', files?.length || 0);
    console.log('File field names:', files?.map(f => f.fieldname) || []);
    
    const allowedTypes = /\.(png|jpeg|jpg|pdf|doc|docx|zip)$/i;
    const maxSize = 10 * 1024 * 1024;

    // Validar archivos si existen
    if (files && files.length > 0) {
      for (const file of files) {
        if (!allowedTypes.test(file.originalname)) {
          throw new BadRequestException(`Tipo de archivo no permitido: ${file.originalname}`);
        }
        if (file.size > maxSize) {
          throw new BadRequestException(`Archivo demasiado grande: ${file.originalname} (${(file.size / 1024 / 1024).toFixed(2)}MB). Máximo: 10MB`);
        }
      }
    }

    // Extract form data from the multipart request
    console.log('=== DEBUG: DATOS RECIBIDOS EN CONTROLADOR ===');
    console.log('req.body completo:', req.body);
    console.log('req.body.fromName:', req.body.fromName);
    console.log('req.body.fromEmail:', req.body.fromEmail);
    console.log('Tipo de fromName:', typeof req.body.fromName);
    console.log('============================================');
    
    const createEmailDto: CreateEmailDto = {
      templateName: req.body.templateName,
      emailto: req.body.emailto,
      nameto: req.body.nameto,
      ccemail: req.body.ccemail,
      nametoc: req.body.nametoc,
      fromEmail: req.body.fromEmail,
      fromName: req.body.fromName,
      entidad: req.body.entidad,
      solicitud: req.body.solicitud,
      consecutivo: req.body.consecutivo,
      delito: req.body.delito,
      md5: req.body.md5,
      ft: req.body.ft,
      tipoSolicitud: req.body.tipoSolicitud,
    };

    console.log('=== DEBUG: DTO CREADO ===');
    console.log('createEmailDto.fromName:', createEmailDto.fromName);
    console.log('createEmailDto.fromEmail:', createEmailDto.fromEmail);
    console.log('========================');

    // Validate required fields
    if (!createEmailDto.templateName) {
      throw new BadRequestException('El campo templateName es requerido');
    }
    if (!createEmailDto.emailto) {
      throw new BadRequestException('El campo emailto es requerido');
    }
    if (!createEmailDto.nameto) {
      throw new BadRequestException('El campo nameto es requerido');
    }

    return this.emailsService.sendEmailWithTemplate(createEmailDto, files);
  }

  @Post('verify-config')
  @ApiOperation({ summary: 'Verifica la configuración SMTP sin enviar correo' })
  @ApiResponse({ status: 200, description: 'Configuración verificada correctamente.' })
  @ApiResponse({ status: 400, description: 'Error en la configuración SMTP.' })
  async verifyConfig() {
    return this.emailsService.verifySmtpConfig();
  }

  @Get('sender-info')
  @ApiOperation({ 
    summary: 'Información sobre limitaciones del remitente',
    description: 'Explica las limitaciones de Office365 y las opciones disponibles para usar alias'
  })
  @ApiResponse({ status: 200, description: 'Información del sistema de envío' })
  async getSenderInfo() {
    const authUser = process.env.SMTP_USER;
    const defaultName = process.env.SMTP_FROM_NAME || 'Fiscalía General de la Nación';
    
    return {
      currentConfig: {
        smtpUser: authUser,
        defaultDisplayName: defaultName,
        realSenderAddress: authUser
      },
      limitations: {
        office365Restriction: 'Office365 requiere que el FROM sea la cuenta autenticada o una cuenta con permisos "Send As"',
        currentBehavior: 'Solo se puede cambiar el nombre de visualización, no la dirección de correo',
        visibleResult: `Los correos aparecerán como enviados desde: "${defaultName}" <${authUser}>`
      },
      solutions: [
        {
          option: 'Permisos Send As',
          description: 'Solicitar al admin de Office365 permisos "Send As" para usar notificaciones@fiscalia.gov.co',
          command: 'Add-MailboxPermission -Identity "notificaciones@fiscalia.gov.co" -User "' + authUser + '" -AccessRights SendAs'
        },
        {
          option: 'Buzón Compartido',
          description: 'Crear un buzón compartido notificaciones@fiscalia.gov.co y dar permisos al usuario actual'
        },
        {
          option: 'Cambiar Credenciales',
          description: 'Usar directamente las credenciales de notificaciones@fiscalia.gov.co en SMTP_USER'
        },
        {
          option: 'Alias Visual',
          description: 'Usar fromEmail y fromName para mejorar la presentación visual (solución actual)'
        }
      ],
      testEndpoint: '/emails/test-sender',
      note: 'Para implementar un alias real, es necesaria intervención del administrador de Office365/Exchange'
    };
  }

  @Post('test-sender')
  @ApiOperation({ 
    summary: 'Probar envío con diferentes configuraciones de remitente',
    description: 'Envía un correo de prueba para verificar cómo aparece el remitente'
  })
  @ApiResponse({ status: 200, description: 'Correo de prueba enviado' })
  @ApiResponse({ status: 400, description: 'Error enviando correo' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        emailto: { type: 'string', example: 'test@example.com', description: 'Email de destino' },
        fromName: { type: 'string', example: 'Sistema de Notificaciones', description: 'Nombre de visualización' },
        fromEmail: { type: 'string', example: 'notificaciones@fiscalia.gov.co', description: 'Email deseado (solo visual)' }
      },
      required: ['emailto']
    }
  })
  async testSender(@Body() testData: { emailto: string; fromName?: string; fromEmail?: string }) {
    const emailData = {
      templateName: 'notificacion',
      emailto: testData.emailto,
      fromName: testData.fromName || 'Prueba de Remitente',
      fromEmail: testData.fromEmail,
      titulo: 'Correo de Prueba',
      mensaje: 'Este es un correo de prueba para verificar la configuración del remitente.',
      fecha: new Date().toLocaleDateString('es-CO'),
      consecutivo: 'TEST-' + Date.now()
    };

    return this.emailsService.sendEmailWithTemplate(emailData, []);
  }

  @Post('test-professional-sender')
  @ApiOperation({ 
    summary: 'Probar nombres de remitente profesionales',
    description: 'Envía correos de prueba con diferentes configuraciones de nombres profesionales'
  })
  @ApiResponse({ status: 200, description: 'Correo de prueba enviado' })
  @ApiResponse({ status: 400, description: 'Error enviando correo' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        emailto: { type: 'string', example: 'test@example.com', description: 'Email de destino' },
        testType: { 
          type: 'string', 
          enum: ['notificaciones', 'solicitudes', 'consultas', 'fusion', 'custom'],
          example: 'notificaciones',
          description: 'Tipo de prueba para generar nombres profesionales'
        },
        customFromEmail: { 
          type: 'string', 
          example: 'alertas@fiscalia.gov.co', 
          description: 'Email personalizado (solo para testType=custom)'
        },
        customFromName: { 
          type: 'string', 
          example: 'Sistema de Alertas Especiales', 
          description: 'Nombre personalizado (solo para testType=custom)'
        }
      },
      required: ['emailto', 'testType']
    }
  })
  async testProfessionalSender(@Body() testData: { 
    emailto: string; 
    testType: 'notificaciones' | 'solicitudes' | 'consultas' | 'fusion' | 'custom';
    customFromEmail?: string;
    customFromName?: string;
  }) {
    const testConfigs = {
      notificaciones: {
        fromEmail: 'notificaciones@fiscalia.gov.co',
        templateName: 'notificacion',
        titulo: 'Prueba del Sistema de Notificaciones',
        mensaje: 'Este correo prueba cómo aparece el remitente cuando se configura como "notificaciones@fiscalia.gov.co".'
      },
      solicitudes: {
        fromEmail: 'solicitudes@fiscalia.gov.co',
        templateName: 'solicitud',
        entidad: 'Entidad de Prueba',
        solicitud: 'Prueba del Sistema de Solicitudes',
        tipoSolicitud: 'Consulta de Prueba'
      },
      consultas: {
        fromEmail: 'consultas@fiscalia.gov.co',
        templateName: 'notificacion',
        titulo: 'Prueba del Sistema de Consultas',
        mensaje: 'Este correo prueba cómo aparece el remitente cuando se configura como "consultas@fiscalia.gov.co".'
      },
      fusion: {
        fromEmail: 'fusion@fiscalia.gov.co',
        templateName: 'solicitud',
        entidad: 'Plataforma FusionData',
        solicitud: 'Prueba de integración FusionData',
        tipoSolicitud: 'Consulta automatizada'
      },
      custom: {
        fromEmail: testData.customFromEmail || 'custom@fiscalia.gov.co',
        fromName: testData.customFromName,
        templateName: 'notificacion',
        titulo: 'Prueba con configuración personalizada',
        mensaje: 'Este correo usa configuración completamente personalizada.'
      }
    };

    const config = testConfigs[testData.testType];
    
    const emailData = {
      ...config,
      emailto: testData.emailto,
      nameto: 'Usuario de Prueba',
      consecutivo: `TEST-${testData.testType.toUpperCase()}-${Date.now()}`,
      fecha: new Date().toLocaleDateString('es-CO')
    };

    return this.emailsService.sendEmailWithTemplate(emailData, []);
  }

  @Post('test-fromname')
  @ApiOperation({ 
    summary: 'Probar fromName personalizado',
    description: 'Envía un correo de prueba para verificar que el fromName se aplica correctamente'
  })
  @ApiResponse({ status: 200, description: 'Correo de prueba enviado' })
  @ApiResponse({ status: 400, description: 'Error enviando correo' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        emailto: { type: 'string', example: 'test@example.com', description: 'Email de destino' },
        fromName: { 
          type: 'string', 
          example: 'Mi Nombre Personalizado Exacto', 
          description: 'Nombre exacto que debe aparecer como remitente'
        },
        templateName: {
          type: 'string',
          example: 'notificacion',
          description: 'Plantilla a usar'
        }
      },
      required: ['emailto', 'fromName']
    }
  })
  async testFromName(@Body() testData: { 
    emailto: string; 
    fromName: string;
    templateName?: string;
  }) {
    console.log('=== PRUEBA DE FROMNAME ===');
    console.log('fromName recibido:', testData.fromName);
    console.log('========================');
    
    const emailData = {
      templateName: testData.templateName || 'notificacion',
      emailto: testData.emailto,
      nameto: 'Usuario de Prueba',
      fromName: testData.fromName, // Este debe aparecer exactamente así
      titulo: 'Prueba de fromName Personalizado',
      mensaje: `Este correo debe aparecer enviado desde: "${testData.fromName}"`,
      fecha: new Date().toLocaleDateString('es-CO'),
      consecutivo: 'FROMNAME-TEST-' + Date.now()
    };

    return this.emailsService.sendEmailWithTemplate(emailData, []);
  }

  @Post('send-simple')
  @ApiOperation({ 
    summary: 'Enviar correo simple (JSON) - para debugging fromName',
    description: 'Envía correo usando JSON puro para verificar que fromName funciona'
  })
  @ApiResponse({ status: 201, description: 'Correo enviado correctamente.' })
  @ApiResponse({ status: 400, description: 'Error en los datos.' })
  @ApiBody({
    description: 'Datos del correo en formato JSON',
    schema: {
      type: 'object',
      properties: {
        templateName: { type: 'string', example: 'notificacion' },
        emailto: { type: 'string', example: 'test@example.com' },
        nameto: { type: 'string', example: 'Usuario de Prueba' },
        fromName: { type: 'string', example: 'Mi Nombre Personalizado' },
        fromEmail: { type: 'string', example: 'notificaciones@fiscalia.gov.co' },
        titulo: { type: 'string', example: 'Título del correo' },
        mensaje: { type: 'string', example: 'Mensaje del correo' }
      },
      required: ['templateName', 'emailto', 'nameto']
    }
  })
  async sendSimpleEmail(@Body() emailData: any) {
    console.log('=== DEBUG: ENDPOINT SIMPLE ===');
    console.log('emailData recibido:', JSON.stringify(emailData, null, 2));
    console.log('emailData.fromName:', emailData.fromName);
    console.log('==============================');

    // Añadir campos faltantes
    const completeData = {
      ...emailData,
      consecutivo: 'SIMPLE-' + Date.now(),
      fecha: new Date().toLocaleDateString('es-CO')
    };

    return this.emailsService.sendEmailWithTemplate(completeData, []);
  }

  @Post('test-extreme-fromname')
  @ApiOperation({ 
    summary: 'Prueba extrema de fromName',
    description: 'Envía correo con un fromName muy obvio para debugging'
  })
  @ApiResponse({ status: 200, description: 'Correo de prueba enviado' })
  @ApiResponse({ status: 400, description: 'Error enviando correo' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        emailto: { type: 'string', example: 'test@example.com', description: 'Email de destino' }
      },
      required: ['emailto']
    }
  })
  async testExtremeName(@Body() testData: { emailto: string }) {
    const emailData = {
      templateName: 'notificacion',
      emailto: testData.emailto,
      nameto: 'Usuario de Prueba',
      fromName: '🚨 PRUEBA EXTREMA - NOMBRE PERSONALIZADO 🚨', // Nombre súper obvio
      titulo: 'PRUEBA EXTREMA DE FROMNAME',
      mensaje: 'Si ves este correo y NO aparece "🚨 PRUEBA EXTREMA - NOMBRE PERSONALIZADO 🚨" como remitente, entonces hay un problema con Office365.',
      fecha: new Date().toLocaleDateString('es-CO'),
      consecutivo: 'EXTREME-TEST-' + Date.now()
    };

    console.log('=== PRUEBA EXTREMA ===');
    console.log('fromName configurado:', emailData.fromName);
    console.log('=====================');

    return this.emailsService.sendEmailWithTemplate(emailData, []);
  }

  @Post('test-raw-nodemailer')
  @ApiOperation({ 
    summary: 'Prueba directa de Nodemailer sin funciones helper',
    description: 'Envía correo usando Nodemailer de forma directa para debugging'
  })
  @ApiResponse({ status: 200, description: 'Correo de prueba enviado' })
  @ApiResponse({ status: 400, description: 'Error enviando correo' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        emailto: { type: 'string', example: 'test@example.com', description: 'Email de destino' },
        testName: { type: 'string', example: 'MI NOMBRE CUSTOM', description: 'Nombre para probar' }
      },
      required: ['emailto', 'testName']
    }
  })
  async testRawNodemailer(@Body() testData: { emailto: string; testName: string }) {
    try {
      const transporter = require('nodemailer').createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT) || 587,
        secure: false,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
        tls: {
          rejectUnauthorized: false,
        }
      });

      const authUser = process.env.SMTP_USER;
      const testName = testData.testName;

      console.log('=== PRUEBA RAW NODEMAILER ===');
      console.log('authUser:', authUser);
      console.log('testName:', testName);
      console.log('FROM que se enviará:', `"${testName}" <${authUser}>`);

      // Configuraciones diferentes para probar
      const configurations = [
        {
          name: 'Configuración 1 - FROM simple',
          options: {
            from: `"${testName}" <${authUser}>`,
            to: testData.emailto,
            subject: `Prueba 1: ${testName}`,
            html: `<h1>Prueba 1</h1><p>El remitente debería aparecer como: <strong>${testName}</strong></p>`
          }
        },
        {
          name: 'Configuración 2 - Con headers explícitos',
          options: {
            from: `"${testName}" <${authUser}>`,
            to: testData.emailto,
            subject: `Prueba 2: ${testName}`,
            html: `<h1>Prueba 2</h1><p>El remitente debería aparecer como: <strong>${testName}</strong></p>`,
            headers: {
              'From': `"${testName}" <${authUser}>`,
              'Sender': `"${testName}" <${authUser}>`,
              'X-Sender': testName
            }
          }
        }
      ];

      const results: Array<{
        configuration: string;
        success: boolean;
        messageId?: string;
        error?: string;
      }> = [];
      for (const config of configurations) {
        try {
          console.log(`Enviando ${config.name}...`);
          const result = await transporter.sendMail(config.options);
          results.push({
            configuration: config.name,
            success: true,
            messageId: result.messageId
          });
          console.log(`✅ ${config.name} enviado: ${result.messageId}`);
        } catch (error) {
          results.push({
            configuration: config.name,
            success: false,
            error: error.message
          });
          console.log(`❌ ${config.name} falló: ${error.message}`);
        }
      }

      return {
        message: 'Pruebas de configuración completadas',
        testName: testName,
        authUser: authUser,
        results: results
      };

    } catch (error) {
      console.error('Error en prueba raw:', error);
      throw new Error(`Error en prueba raw: ${error.message}`);
    }
  }

  @Post('test-final-solution')
  @ApiOperation({ 
    summary: 'Prueba de la solución final implementada',
    description: 'Envía correo con la solución final: prefijo en asunto y sistema remitente en el cuerpo'
  })
  @ApiResponse({ status: 200, description: 'Correo de prueba enviado' })
  @ApiResponse({ status: 400, description: 'Error enviando correo' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        emailto: { type: 'string', example: 'test@example.com', description: 'Email de destino' },
        testType: { 
          type: 'string', 
          enum: ['notificaciones', 'solicitudes', 'custom'],
          example: 'notificaciones',
          description: 'Tipo de sistema para probar'
        },
        customName: { 
          type: 'string', 
          example: 'Mi Sistema Personalizado', 
          description: 'Nombre personalizado (solo para testType=custom)'
        }
      },
      required: ['emailto', 'testType']
    }
  })
  async testFinalSolution(@Body() testData: { 
    emailto: string; 
    testType: 'notificaciones' | 'solicitudes' | 'custom';
    customName?: string;
  }) {
    const testConfigs = {
      notificaciones: {
        fromName: 'Sistema de Notificaciones',
        fromEmail: 'notificaciones@fiscalia.gov.co',
        templateName: 'notificacion',
        titulo: 'Prueba del Sistema de Notificaciones',
        mensaje: 'Este correo demuestra la solución final implementada.'
      },
      solicitudes: {
        fromName: 'Sistema de Solicitudes',
        fromEmail: 'solicitudes@fiscalia.gov.co',
        templateName: 'solicitud',
        entidad: 'Entidad de Prueba',
        solicitud: 'Prueba del Sistema de Solicitudes',
        tipoSolicitud: 'Consulta de Prueba',
        md5: 'test123'
      },
      custom: {
        fromName: testData.customName || 'Sistema Personalizado',
        templateName: 'notificacion',
        titulo: 'Prueba con nombre personalizado',
        mensaje: 'Este correo usa un nombre completamente personalizado.'
      }
    };

    const config = testConfigs[testData.testType];
    
    const emailData = {
      ...config,
      emailto: testData.emailto,
      nameto: 'Usuario de Prueba',
      consecutivo: `FINAL-${testData.testType.toUpperCase()}-${Date.now()}`,
      fecha: new Date().toLocaleDateString('es-CO')
    };

    console.log('=== PRUEBA SOLUCIÓN FINAL ===');
    console.log('Tipo de prueba:', testData.testType);
    console.log('fromName que se usará:', emailData.fromName);
    console.log('Resultado esperado:');
    console.log('- Asunto: debería empezar con [' + emailData.fromName + ']');
    console.log('- Cuerpo: debería mostrar "Sistema remitente: ' + emailData.fromName + '"');
    console.log('- Remitente: seguirá siendo "Nuntius Veintiocho" (limitación de Office365)');
    console.log('=============================');

    return this.emailsService.sendEmailWithTemplate(emailData, []);
  }
}
