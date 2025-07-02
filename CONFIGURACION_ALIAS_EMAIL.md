# 📧 Configuración de Alias de Email para Sistema Nuntius

## 🎯 **Objetivo**
Permitir que el sistema de notificaciones aparezca como enviado desde `notificaciones@fiscalia.gov.co` en lugar de `nuntius.veintiocho@fiscalia.gov.co`.

## 🔍 **Problema Actual**
Los correos enviados aparecen como:
```
De: "Sistema de Notificaciones" <nuntius.veintiocho@fiscalia.gov.co>
```

**Resultado deseado:**
```
De: "Sistema de Notificaciones" <notificaciones@fiscalia.gov.co>
```

## ⚠️ **Limitación Técnica**
Office365/Exchange **NO permite** que una cuenta envíe correos usando una dirección FROM diferente sin permisos especiales. Esto es una **medida de seguridad** para prevenir suplantación de identidad.

## 🛠️ **Soluciones Disponibles**

### **Opción 1: Permisos "Send As" (RECOMENDADA)**

**Descripción:** Otorgar permisos "Send As" al usuario `nuntius.veintiocho@fiscalia.gov.co` para enviar como `notificaciones@fiscalia.gov.co`.

**Comando PowerShell (administrador Exchange):**
```powershell
# Conectar a Exchange Online
Connect-ExchangeOnline

# Otorgar permisos Send As
Add-MailboxPermission -Identity "notificaciones@fiscalia.gov.co" -User "nuntius.veintiocho@fiscalia.gov.co" -AccessRights SendAs

# Verificar permisos
Get-MailboxPermission -Identity "notificaciones@fiscalia.gov.co" | Where-Object {$_.User -eq "nuntius.veintiocho@fiscalia.gov.co"}
```

**Ventajas:**
- ✅ Solución definitiva
- ✅ Los correos aparecen correctamente
- ✅ No requiere cambios de código
- ✅ Mantiene la seguridad

### **Opción 2: Buzón Compartido**

**Descripción:** Crear un buzón compartido y dar acceso al usuario actual.

**Comando PowerShell:**
```powershell
# Crear buzón compartido
New-Mailbox -Name "Notificaciones Fiscalía" -Alias "notificaciones" -Shared

# Dar permisos
Add-MailboxPermission -Identity "notificaciones@fiscalia.gov.co" -User "nuntius.veintiocho@fiscalia.gov.co" -AccessRights FullAccess,SendAs
```

### **Opción 3: Cambio de Credenciales SMTP**

**Descripción:** Usar directamente las credenciales de `notificaciones@fiscalia.gov.co`.

**Configuración requerida:**
```env
SMTP_USER=notificaciones@fiscalia.gov.co
SMTP_PASS=contraseña_de_notificaciones
```

**Consideraciones:**
- ⚠️ Requiere obtener las credenciales de la cuenta notificaciones
- ⚠️ Puede afectar otros sistemas que usen esa cuenta

### **Opción 4: Alias Visual (IMPLEMENTADO ACTUALMENTE)**

**Descripción:** Mejorar la presentación visual usando el nombre de visualización.

**Resultado actual:**
```
De: "notificaciones@fiscalia.gov.co - Sistema de Notificaciones" <nuntius.veintiocho@fiscalia.gov.co>
```

**Ventajas:**
- ✅ Ya implementado
- ✅ No requiere permisos adicionales
- ✅ Parcialmente resuelve el problema visual

**Desventajas:**
- ❌ La dirección real sigue siendo visible
- ❌ No es la solución ideal

## 📋 **Solicitud para el Área de IT**

**Para:** Administrador de Office365/Exchange  
**De:** Desarrollo - Sistema Nuntius  
**Asunto:** Solicitud de permisos "Send As" para sistema de notificaciones

---

**Solicitud:**
Necesitamos configurar permisos "Send As" para el sistema de notificaciones automatizadas.

**Detalles:**
- **Usuario origen:** `nuntius.veintiocho@fiscalia.gov.co`
- **Buzón destino:** `notificaciones@fiscalia.gov.co`
- **Propósito:** Sistema automatizado de notificaciones
- **Justificación:** Los usuarios finales deben ver las notificaciones como enviadas desde el buzón oficial `notificaciones@fiscalia.gov.co`

**Comando requerido:**
```powershell
Add-MailboxPermission -Identity "notificaciones@fiscalia.gov.co" -User "nuntius.veintiocho@fiscalia.gov.co" -AccessRights SendAs
```

**Verificación:**
Después de aplicar el comando, pueden verificar que el permiso se otorgó correctamente con:
```powershell
Get-MailboxPermission -Identity "notificaciones@fiscalia.gov.co" | Where-Object {$_.User -eq "nuntius.veintiocho@fiscalia.gov.co"}
```

---

## 🧪 **Pruebas Disponibles**

El sistema incluye endpoints para probar la configuración:

1. **Verificar configuración SMTP:**
   ```http
   GET /emails/verify-config
   ```

2. **Información sobre limitaciones:**
   ```http
   GET /emails/sender-info
   ```

3. **Probar envío con alias:**
   ```http
   POST /emails/test-sender
   {
     "emailto": "tu-email@example.com",
     "fromName": "Sistema de Notificaciones",
     "fromEmail": "notificaciones@fiscalia.gov.co"
   }
   ```

## 📞 **Contacto**

Para dudas técnicas sobre la implementación, contactar al equipo de desarrollo.
Para permisos de Office365, contactar al administrador de Exchange.

---

**Fecha de creación:** ${new Date().toLocaleDateString('es-CO')}  
**Sistema:** Nuntius - Servicio de Notificaciones  
**Prioridad:** Media - Mejora de experiencia de usuario
