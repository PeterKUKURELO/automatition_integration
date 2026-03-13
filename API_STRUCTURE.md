# Estructura de API - Sistema de Integraciones

Este documento describe la estructura de API recomendada para conectar el frontend con un backend.

## Base URL
```
https://api.payme-integrations.alignet.com/v1
```

## Endpoints Principales

### Autenticación

#### POST /auth/login
Autenticar usuario
```json
Request:
{
  "email": "usuario@alignet.com",
  "password": "password"
}

Response:
{
  "token": "jwt_token",
  "user": {
    "id": "1",
    "name": "Carlos Mendoza",
    "email": "carlos.mendoza@alignet.com",
    "role": "admin"
  }
}
```

### Tareas de Integración

#### GET /tasks
Obtener todas las tareas
```
Query params:
- commercial: string
- integrator: string
- schema: string
- environment: sandbox | production
- priority: high | medium | low
- status: pending | in_progress | completed | blocked
```

#### GET /tasks/:id
Obtener una tarea específica

#### POST /tasks
Crear nueva tarea
```json
{
  "merchantName": "TechStore Perú",
  "commercial": "Ana García",
  "integrator": "Carlos Mendoza",
  "schema": "MODAL",
  "environment": "sandbox",
  "priority": "high",
  "merchantData": {
    "businessName": "TechStore Perú SAC",
    "ruc": "20123456789",
    "email": "tech@techstore.pe",
    "currency": "PEN",
    "mcc": "5732"
  }
}
```

#### PUT /tasks/:id
Actualizar tarea

#### DELETE /tasks/:id
Eliminar tarea

#### PATCH /tasks/:id/checklist
Actualizar checklist
```json
{
  "type": "integration" | "production",
  "itemId": "1",
  "completed": true
}
```

### Notas Diarias

#### GET /notes
Obtener todas las notas
```
Query params:
- commercial: string
- merchant: string
- status: pending | in_progress | completed | blocked
- dateFrom: ISO date
- dateTo: ISO date
```

#### POST /notes
Crear nueva nota
```json
{
  "commercial": "Ana García",
  "merchant": "TechStore Perú",
  "status": "in_progress",
  "content": "Cliente solicita acelerar proceso",
  "taskId": "INT-001"
}
```

### Reuniones

#### GET /meetings
Obtener reuniones
```
Query params:
- merchant: string
- dateFrom: ISO date
- dateTo: ISO date
```

#### POST /meetings
Crear reunión
```json
{
  "merchant": "TechStore Perú",
  "date": "2026-03-15T10:00:00Z",
  "purpose": "Revisión de avances",
  "notes": "Cliente confirma ambiente de pruebas",
  "attendees": ["Ana García", "Carlos Mendoza"]
}
```

### Métricas

#### GET /metrics/dashboard
Obtener métricas del dashboard
```json
Response:
{
  "totalPending": 2,
  "highPriority": 2,
  "mediumPriority": 2,
  "completed": 1,
  "averageDuration": 12,
  "overdue": 1
}
```

### Configuración

#### GET /config
Obtener configuración completa

#### GET /config/integrators
Obtener lista de integradores

#### POST /config/integrators
Agregar integrador

#### PUT /config/integrators/:id
Actualizar integrador

#### DELETE /config/integrators/:id
Eliminar integrador

*Similar para: commercials, environments, schemas, currencies, statuses*

## Autenticación

Todos los endpoints (excepto /auth/login) requieren autenticación JWT.

```
Headers:
Authorization: Bearer {jwt_token}
```

## Códigos de Error

- 200: OK
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 500: Internal Server Error

## WebSockets (Opcional)

Para notificaciones en tiempo real:

```
wss://api.payme-integrations.alignet.com/ws
```

Eventos:
- task.created
- task.updated
- task.deleted
- note.created
- meeting.created
- notification.new
