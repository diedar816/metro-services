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
import { ElectoEmailService } from './electo-email.service';
import { ElectoEmailDto, InscripcionEmailDto } from './dto/electo-email.dto';

@ApiTags('Emails')
@Controller('emails')
@UseGuards(ApiKeyGuard)
@ApiSecurity("API-KEY")
export class EmailsController {
  constructor(
    private readonly emailsService: EmailsService,
    private readonly electoEmailService: ElectoEmailService
  ) {}

  @Post('send')
  @UseInterceptors(AnyFilesInterceptor({
    storage: memoryStorage(),
    limits: { 
      fileSize: 10 * 1024 * 1024, // 10MB por archivo
      files: 10 // máximo 10 archivos
    },
  }))
  @ApiOperation({ summary: 'Enviar correo con plantilla y archivos adjuntos' })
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
          enum: ['solicitud', 'sendmailRequest', 'sendmailRequester', 'sendmailResponser', 'reiteracion', 'prorroga', 'RequestCentralConsultasReg', 'RequesterRegistraduria']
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
          description: 'Email del sistema remitente (aparece en el asunto y cuerpo)'
        },
        fromName: { 
          type: 'string', 
          example: 'Sistema de Notificaciones',
          description: 'Nombre del sistema remitente (aparece en el asunto y cuerpo)'
        },
        // Campos adicionales para compatibilidad completa
        titulo: { type: 'string', example: 'Título personalizado' },
        mensaje: { type: 'string', example: 'Mensaje principal del correo' },
        fecha: { type: 'string', example: '2025-01-07' },
        expediente: { type: 'string', example: 'EXP-2025-001' },
        tipoDocumento: { type: 'string', example: 'Oficio' },
        observaciones: { type: 'string', example: 'Observaciones adicionales' },
        tipoRespuesta: { type: 'string', example: 'Respuesta informativa' },
        plazoRespuesta: { type: 'string', example: '15 días hábiles' },
        urlSeguimiento: { type: 'string', example: 'https://sistema.fiscalia.gov.co/consulta/123' },
        codigoVerificacion: { type: 'string', example: 'VER-2025-123' },
        area_responsable: { type: 'string', example: 'Área Responsable', description: 'Área responsable para la plantilla RequestCentralConsultasReg' },
        cargo: { type: 'string', example: 'Director Regional', description: 'Cargo del destinatario para plantilla RequesterRegistraduria' },
        dependencia: { type: 'string', example: 'Dirección Regional Norte', description: 'Dependencia del destinatario para plantilla RequesterRegistraduria' },
        responsable: { type: 'string', example: 'Nombre del Responsable', description: 'Responsable del proceso para plantilla RequesterRegistraduria' },
        interno: { type: 'string', example: 'INT-2025-001', description: 'Número de seguimiento interno para plantilla sendmailResponser' },
        consecutivoRespuesta: { type: 'string', example: 'RESP-2025-001', description: 'Número de respuesta para plantilla sendmailResponser' },
        attachments: {
          type: 'array',
          items: {
            type: 'string',
            format: 'binary',
          },
          description: 'Archivos adjuntos. Acepta cualquier nombre de campo.',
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

    // Extraer datos del formulario multipart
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
      // Nuevos campos añadidos
      titulo: req.body.titulo,
      mensaje: req.body.mensaje,
      fecha: req.body.fecha,
      expediente: req.body.expediente,
      tipoDocumento: req.body.tipoDocumento,
      observaciones: req.body.observaciones,
      tipoRespuesta: req.body.tipoRespuesta,
      plazoRespuesta: req.body.plazoRespuesta,
      urlSeguimiento: req.body.urlSeguimiento,
      codigoVerificacion: req.body.codigoVerificacion,
      // Campos específicos para sendmailResponser
      interno: req.body.interno,
      consecutivoRespuesta: req.body.consecutivoRespuesta,
    };

    // Validar campos requeridos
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

  @Get('monitor')
  @ApiOperation({ 
    summary: 'Monitor de envíos de correo',
    description: 'Muestra estadísticas y logs recientes del sistema de envío de correos'
  })
  @ApiResponse({ status: 200, description: 'Estadísticas del monitor' })
  async getMonitor() {
    return this.emailsService.getEmailMonitor();
  }

  @Post('verify-config')
  @ApiOperation({ summary: 'Verificar configuración SMTP' })
  @ApiResponse({ status: 200, description: 'Configuración verificada correctamente.' })
  @ApiResponse({ status: 400, description: 'Error en la configuración SMTP.' })
  async verifyConfig() {
    return this.emailsService.verifySmtpConfig();
  }

  @Get('info')
  @ApiOperation({ 
    summary: 'Información del sistema de correos',
    description: 'Información sobre configuración y limitaciones del sistema'
  })
  @ApiResponse({ status: 200, description: 'Información del sistema' })
  async getSystemInfo() {
    const authUser = process.env.SMTP_USER;
    const defaultName = process.env.SMTP_FROM_NAME || 'Fiscalía General de la Nación';
    
    return {
      version: '1.0.0',
      currentConfig: {
        smtpUser: authUser,
        defaultDisplayName: defaultName,
        realSenderAddress: authUser
      },
      templates: ['solicitud', 'sendmailRequest', 'sendmailRequester', 'sendmailResponser', 'reiteracion', 'prorroga'],
      supportedFileTypes: ['.png', '.jpeg', '.jpg', '.pdf', '.doc', '.docx', '.zip'],
      maxFileSize: '10MB',
      maxFiles: 10,
      limitations: {
        office365Restriction: 'Office365 requiere que el FROM sea la cuenta autenticada o una cuenta con permisos "Send As"',
        currentBehavior: 'Solo se puede cambiar el nombre de visualización, no la dirección de correo',
        solution: 'Se usa prefijo en asunto y banner en el cuerpo para identificar el sistema remitente'
      },
      endpoints: {
        send: 'POST /emails/send - Enviar correo principal',
        monitor: 'GET /emails/monitor - Ver estadísticas',
        test: 'POST /emails/test - Enviar correo de prueba',
        info: 'GET /emails/info - Esta información'
      }
    };
  }

  @Post('test')
  @ApiOperation({ 
    summary: 'Enviar correo de prueba',
    description: 'Envía un correo de prueba con configuración específica'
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
          enum: ['notificaciones', 'solicitudes', 'respuestas', 'reiteraciones', 'prorrogas', 'custom'],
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
  async sendTestEmail(@Body() testData: { 
    emailto: string; 
    testType: 'notificaciones' | 'solicitudes' | 'respuestas' | 'reiteraciones' | 'prorrogas' | 'custom';
    customName?: string;
  }) {
    const testConfigs = {
      notificaciones: {
        fromName: 'Sistema de Notificaciones',
        fromEmail: 'notificaciones@fiscalia.gov.co',
        templateName: 'sendmailRequest',
        titulo: 'Correo de Prueba - Sistema de Notificaciones',
        mensaje: 'Este es un correo de prueba del sistema de notificaciones.'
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
      respuestas: {
        fromName: 'Sistema de Respuestas',
        fromEmail: 'respuestas@fiscalia.gov.co',
        templateName: 'sendmailRequester',
        titulo: 'Respuesta de Prueba',
        mensaje: 'Esta es una respuesta de prueba del sistema.',
        tipoRespuesta: 'Respuesta informativa'
      },
      reiteraciones: {
        fromName: 'Sistema de Reiteraciones',
        fromEmail: 'reiteraciones@fiscalia.gov.co',
        templateName: 'reiteracion',
        solicitud: 'Reiteración de Prueba',
        mensaje: 'Esta es una reiteración urgente de prueba.',
        plazoRespuesta: '5 días hábiles'
      },
      prorrogas: {
        fromName: 'Sistema de Prórrogas',
        fromEmail: 'prorrogas@fiscalia.gov.co',
        templateName: 'prorroga',
        solicitud: 'Prórroga de Prueba',
        mensaje: 'Se ha autorizado una prórroga para su solicitud.',
        ft: '2025-02-15'
      },
      custom: {
        fromName: testData.customName || 'Sistema Personalizado',
        templateName: 'sendmailRequest',
        titulo: 'Correo de Prueba Personalizado',
        mensaje: 'Este correo usa un nombre completamente personalizado.'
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

  @Post('voto')
  @ApiOperation({ 
    summary: 'Enviar notificación de voto registrado',
    description: 'Envía notificación de confirmación de voto registrado'
  })
  @ApiBody({
    description: 'Datos para notificar el voto registrado',
    schema: {
      type: 'object',
      properties: {
        emailto: { 
          type: 'string', 
          example: 'votante@fiscalia.gov.co',
          description: 'Correo electrónico del votante'
        },
        nameto: { 
          type: 'string', 
          example: 'Juan Pérez',
          description: 'Nombre del votante'
        },
        procesoElectoral: { 
          type: 'string', 
          example: 'Elección de Representante Principal',
          description: 'Nombre del proceso electoral'
        },
        hora: {
          type: 'string',
          example: '10:30 a.m.',
          description: 'Hora del registro del voto'
        },
        fecha: {
          type: 'string',
          example: '4 de julio de 2025',
          description: 'Fecha del registro del voto'
        },
        templateName: {
          type: 'string',
          example: 'solicitud',
          description: 'Nombre de la plantilla a usar',
          enum: ['solicitud']
        }
      },
      required: [
        'emailto', 
        'nameto', 
        'procesoElectoral', 
        'hora',
        'fecha',
        'templateName'
      ]
    }
  })
  @ApiResponse({ status: 201, description: 'Notificación enviada correctamente.' })
  @ApiResponse({ status: 400, description: 'Error en los datos proporcionados.' })
  async enviarEmailVoto(@Body() data: ElectoEmailDto) {
    return this.electoEmailService.enviarEmailVoto(data);
  }

  @Post('inscripcion')
  @ApiOperation({ 
    summary: 'Enviar notificación de inscripción',
    description: 'Envía confirmación de inscripción al proceso electoral'
  })
  @ApiBody({
    description: 'Datos para notificar la inscripción',
    schema: {
      type: 'object',
      properties: {
        emailto: { 
          type: 'string', 
          example: 'candidato@fiscalia.gov.co',
          description: 'Correo electrónico del candidato'
        },
        nameto: { 
          type: 'string', 
          example: 'Juan Pérez',
          description: 'Nombre del candidato'
        },
        titulo: {
          type: 'string',
          example: 'Elección de Representante Principal',
          description: 'Título del proceso electoral'
        },
        emailSuplente: {
          type: 'string',
          example: 'suplente@fiscalia.gov.co',
          description: 'Correo electrónico del suplente (opcional)'
        },
        plancha: {
          type: 'string',
          example: '001',
          description: 'Número de plancha o inscripción'
        },
        templateName: {
          type: 'string',
          example: 'inscripcion',
          description: 'Nombre de la plantilla a usar',
          enum: ['inscripcion']
        }
      },
      required: [
        'emailto', 
        'nameto', 
        'titulo',
        'plancha',
        'templateName'
      ]
    }
  })
  @ApiResponse({ status: 201, description: 'Notificación enviada correctamente.' })
  @ApiResponse({ status: 400, description: 'Error en los datos proporcionados.' })
  async enviarEmailInscripcion(@Body() data: InscripcionEmailDto) {
    return this.electoEmailService.enviarEmailInscripcion(data);
  }
}
