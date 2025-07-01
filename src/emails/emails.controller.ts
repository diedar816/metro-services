import {
  Controller,
  Post,
  Body,
  UploadedFiles,
  UseInterceptors,
  BadRequestException,
  UseGuards,
  Req,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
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
  @UseInterceptors(FilesInterceptor('attachments[]', 10, {
    storage: memoryStorage(),
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  }))
  @ApiOperation({ summary: 'Simula el envío de un correo con plantilla y adjuntos' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: 'Formulario para enviar correo con plantilla HTML y archivos adjuntos',
    schema: {
      type: 'object',
      properties: {
        emailto: { type: 'string', example: 'destinatario@correo.com' },
        nameto: { type: 'string', example: 'Nombre Destinatario' },
        entidad: { type: 'string', example: 'Entidad XYZ' },
        solicitud: { type: 'string', example: 'Solicitud de información' },
        consecutivo: { type: 'string', example: '123456' },
        delito: { type: 'string', example: 'Delito X' },
        md5: { type: 'string', example: 'abc123xyz' },
        ccemail: { type: 'string', example: 'copias@correo.com' },
        nametoc: { type: 'string', example: 'Nombre Copia' },
        ft: { type: 'string', example: 'Fecha término' },
        tipoSolicitud: { type: 'string', example: 'Consulta a BSBD' },
        attachments: {
          type: 'array',
          items: {
            type: 'string',
            format: 'binary',
          },
          description: 'Array of files to attach (use field name: attachments[])',
        },
      },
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

    for (const file of files || []) {
      if (!allowedTypes.test(file.originalname)) {
        throw new BadRequestException(`Tipo de archivo no permitido: ${file.originalname}`);
      }
      if (file.size > maxSize) {
        throw new BadRequestException(`Archivo demasiado grande: ${file.originalname}`);
      }
    }

    // Extract form data from the multipart request
    const createEmailDto: CreateEmailDto = {
      emailto: req.body.emailto,
      nameto: req.body.nameto,
      entidad: req.body.entidad,
      solicitud: req.body.solicitud,
      consecutivo: req.body.consecutivo,
      delito: req.body.delito,
      md5: req.body.md5,
      ccemail: req.body.ccemail,
      nametoc: req.body.nametoc,
      ft: req.body.ft,
      tipoSolicitud: req.body.tipoSolicitud,
    };

    // Validate required fields
    if (!createEmailDto.emailto) {
      throw new BadRequestException('El campo emailto es requerido');
    }
    if (!createEmailDto.nameto) {
      throw new BadRequestException('El campo nameto es requerido');
    }
    if (!createEmailDto.entidad) {
      throw new BadRequestException('El campo entidad es requerido');
    }
    if (!createEmailDto.solicitud) {
      throw new BadRequestException('El campo solicitud es requerido');
    }
    if (!createEmailDto.consecutivo) {
      throw new BadRequestException('El campo consecutivo es requerido');
    }
    if (!createEmailDto.delito) {
      throw new BadRequestException('El campo delito es requerido');
    }
    if (!createEmailDto.md5) {
      throw new BadRequestException('El campo md5 es requerido');
    }

    return this.emailsService.sendEmailWithTemplate(createEmailDto, files);
  }
}
