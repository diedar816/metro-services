# Sistema de Envío de Correos - Fiscalía General de la Nación

## 📧 Descripción General

Este sistema reemplaza las funcionalidades de correo del sistema PHP legacy, proporcionando un endpoint NestJS moderno y flexible para el envío de notificaciones oficiales con plantillas dinámicas, archivos adjuntos y monitoreo completo.

## 🚀 Características Implementadas

### ✅ Funcionalidades Principales
- **Envío de correos con plantillas dinámicas** - 5 plantillas disponibles
- **Soporte completo para archivos adjuntos** - Hasta 10 archivos de 10MB cada uno
- **Sistema de aliases de remitente** - Solución para limitaciones de Office365
- **Monitoreo y logging completo** - Estadísticas en tiempo real
- **Compatibilidad total con sistema PHP legacy** - Todos los parámetros soportados
- **Validación de archivos y datos** - Seguridad y integridad
- **Documentación automática con Swagger** - API autodocumentada

### 🎨 Plantillas Disponibles

1. **`solicitud`** - Para solicitudes oficiales y consultas a BSBD
2. **`notificacion`** - Notificaciones generales y comunicaciones
3. **`respuesta`** - Respuestas a comunicaciones recibidas
4. **`reiteracion`** - Reiteraciones urgentes con advertencias
5. **`prorroga`** - Notificaciones de prórrogas autorizadas

### 📊 Sistema de Monitoreo

- **Estadísticas en tiempo real** - Total enviados, errores, tasa de éxito
- **Logs estructurados** - Últimos 50 envíos con detalles completos
- **Análisis por plantilla** - Estadísticas segmentadas por tipo
- **Análisis por remitente** - Seguimiento por sistema
- **Métricas de últimas 24 horas** - Análisis temporal

## 🔧 Endpoints Disponibles

### 📤 Envío Principal
```
POST /emails/send
```
**Descripción:** Endpoint principal para envío de correos con plantillas y adjuntos.

**Parámetros principales:**
- `templateName` (requerido): Plantilla a usar
- `emailto` (requerido): Email destinatario
- `nameto` (requerido): Nombre destinatario
- `fromName` (opcional): Nombre del sistema remitente
- `fromEmail` (opcional): Email del sistema (solo visual)

**Parámetros específicos por plantilla:**
- `entidad`: Entidad destinataria
- `solicitud`: Descripción de la solicitud
- `consecutivo`: Número consecutivo
- `delito`: Delito investigado
- `md5`: Hash de verificación
- `ft`: Fecha límite
- `tipoSolicitud`: Tipo de solicitud
- `titulo`: Título personalizado
- `mensaje`: Mensaje principal
- `fecha`: Fecha del documento
- `expediente`: Número de expediente
- `observaciones`: Observaciones adicionales
- `plazoRespuesta`: Plazo para responder
- `urlSeguimiento`: URL de seguimiento
- `codigoVerificacion`: Código de verificación

### 📊 Monitoreo
```
GET /emails/monitor
```
**Descripción:** Estadísticas completas del sistema de envío.

**Respuesta incluye:**
- Resumen general (total enviados, errores, tasa de éxito)
- Estadísticas últimas 24 horas
- Análisis por plantilla y remitente
- Logs recientes con detalles

### 🔍 Información del Sistema
```
GET /emails/info
```
**Descripción:** Información de configuración y limitaciones.

### ✅ Verificación SMTP
```
POST /emails/verify-config
```
**Descripción:** Verifica la conexión y configuración SMTP.

### 🧪 Pruebas
```
POST /emails/test
```
**Descripción:** Envío de correos de prueba con diferentes configuraciones.

## 📋 Compatibilidad con Sistema Legacy PHP

### ✅ Métodos PHP Soportados

El sistema NestJS soporta completamente todos los métodos del sistema PHP legacy:

1. **`sendmailRequest`** → Plantilla `solicitud`
2. **`sendmailRequestCOPIA`** → Plantilla `solicitud` con copia
3. **`sendmailRequester`** → Plantilla `respuesta`
4. **`sendmailRequesterCorteIngles`** → Plantilla `respuesta` (especializada)
5. **`sendmailRequesterRegistraduria`** → Plantilla `respuesta` (especializada)
6. **`sendmailResponser`** → Plantilla `respuesta` con BCC
7. **`sendmailProrroga`** → Plantilla `prorroga`
8. **`sendmailReiteration`** → Plantilla `reiteracion`
9. **`sendmailRequestCentralConsultasReg`** → Plantilla `solicitud` (especializada)
10. **`sendmailToRequesterRegistraduria`** → Plantilla `respuesta` (especializada)

### 🔄 Mapeo de Parámetros

Todos los parámetros del sistema PHP están mapeados en el DTO:

```typescript
// Parámetros principales
emailto, nameto, ccemail, nametoc
entidad, solicitud, consecutivo, delito, md5, ft, tipoSolicitud

// Parámetros adicionales para compatibilidad completa
titulo, mensaje, fecha, expediente, tipoDocumento
observaciones, tipoRespuesta, plazoRespuesta
urlSeguimiento, codigoVerificacion
```

## 🎯 Solución para Limitaciones de Office365

### ⚠️ Problema Identificado
Office365/Exchange no permite cambiar la dirección FROM del correo, siempre muestra la cuenta SMTP autenticada.

### ✅ Solución Implementada

1. **Prefijo en el asunto:** `[Sistema de Notificaciones] Solicitud No. 123...`
2. **Banner en el cuerpo:** Indica claramente el sistema remitente
3. **Nombre de visualización:** Personalizado según el tipo de notificación
4. **Headers adicionales:** Para compatibilidad con diferentes clientes

### 📋 Alternativas para Implementación Futura

1. **Permisos "Send As"** en Office365
2. **Buzón compartido** con permisos
3. **Cambio de credenciales SMTP** a cuenta específica
4. **Configuración de alias** en Exchange

## 🔒 Seguridad y Validación

### 📁 Archivos Adjuntos
- **Tipos permitidos:** `.png`, `.jpeg`, `.jpg`, `.pdf`, `.doc`, `.docx`, `.zip`
- **Tamaño máximo:** 10MB por archivo
- **Límite de archivos:** 10 archivos por correo
- **Validación de contenido:** Verificación de tipo de archivo

### 🛡️ Seguridad de Datos
- **Validación de DTO** con class-validator
- **Sanitización de entrada** automática
- **Logs estructurados** para auditoría
- **Autenticación con API Key** requerida

## 📁 Estructura de Archivos

```
src/emails/
├── dto/
│   └── create-email.dto.ts          # DTO con todos los parámetros
├── templates/
│   ├── solicitud.hbs               # Plantilla solicitudes
│   ├── notificacion.hbs            # Plantilla notificaciones
│   ├── respuesta.hbs               # Plantilla respuestas
│   ├── reiteracion.hbs             # Plantilla reiteraciones
│   └── prorroga.hbs                # Plantilla prórrogas
├── emails.controller.ts             # Controlador con endpoints
├── emails.service.ts                # Servicio con lógica de negocio
└── emails.module.ts                 # Módulo NestJS
```

## 🚀 Uso y Ejemplos

### 📤 Envío de Solicitud
```javascript
const formData = new FormData();
formData.append('templateName', 'solicitud');
formData.append('emailto', 'destinatario@entidad.gov.co');
formData.append('nameto', 'Juan Pérez');
formData.append('fromName', 'Sistema de Solicitudes');
formData.append('entidad', 'Policía Nacional');
formData.append('consecutivo', 'SOL-2025-001');
formData.append('tipoSolicitud', 'Consulta a BSBD');
formData.append('delito', 'Hurto calificado');
formData.append('md5', 'abc123def456');
formData.append('ft', '2025-01-15');

// Adjuntar archivos
formData.append('attachments', file1);
formData.append('attachments', file2);

fetch('/emails/send', {
  method: 'POST',
  headers: { 'API-KEY': 'su-api-key' },
  body: formData
});
```

### 📊 Consultar Estadísticas
```javascript
fetch('/emails/monitor', {
  headers: { 'API-KEY': 'su-api-key' }
}).then(response => response.json())
  .then(stats => {
    console.log('Total enviados:', stats.summary.totalSent);
    console.log('Tasa de éxito:', stats.summary.successRate);
  });
```

## 🔧 Configuración Requerida

### 📧 Variables de Entorno SMTP
```env
SMTP_HOST=smtp.office365.com
SMTP_PORT=587
SMTP_USER=usuario@fiscalia.gov.co
SMTP_PASS=password_segura
SMTP_FROM_NAME=Fiscalía General de la Nación
```

### 🔑 API Key
```env
API_KEY=su-api-key-segura
```

## 📈 Estado de Implementación

### ✅ Completado
- [x] Sistema de plantillas dinámicas (5 plantillas)
- [x] Soporte completo para archivos adjuntos
- [x] Sistema de monitoreo y logging
- [x] Compatibilidad con todos los métodos PHP legacy
- [x] Solución para limitaciones de Office365
- [x] Validación completa de datos y archivos
- [x] Documentación con Swagger
- [x] Sistema de aliases de remitente
- [x] Endpoints de prueba y verificación

### 🎯 Mejoras Futuras Opcionales
- [ ] Implementación de permisos "Send As" en Office365
- [ ] Sistema de colas para envíos masivos
- [ ] Notificaciones de estado por webhook
- [ ] Integración con base de datos para persistir logs
- [ ] Dashboard web para monitoreo
- [ ] Sistema de plantillas editables

## 👥 Soporte y Mantenimiento

### 📞 Contacto
Para consultas técnicas o problemas con el sistema de correos, contacte al equipo de desarrollo.

### 📚 Documentación API
La documentación completa está disponible en `/api` (Swagger UI) cuando el servicio está ejecutándose.

### 🔍 Debugging
- Logs estructurados en consola para desarrollo
- Monitor en tiempo real disponible en `/emails/monitor`
- Endpoint de verificación en `/emails/verify-config`

---

**Versión:** 1.0.0  
**Fecha:** Enero 2025  
**Autor:** Sistema implementado para reemplazar funcionalidades PHP legacy
