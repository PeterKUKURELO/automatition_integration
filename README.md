# Sistema de Gestión de Integraciones de Pagos - Pay-me by Alignet

Sistema completo de gestión de integraciones para comercios que están implementando la pasarela de pagos Pay-me by Alignet.

## Características Principales

### 📊 Dashboard de Métricas
- Visualización de KPIs en tiempo real
- Total de pendientes, prioridades, completados
- Duración promedio de integraciones
- Gráfico de distribución por prioridad

### 📋 Gestión de Tareas
- Tabla completa con todas las integraciones
- Filtros por comercio, comercial, integrador, esquema, ambiente, prioridad y estado
- Acciones: Ver, Editar, Eliminar
- Panel lateral con detalles completos de cada tarea
- Checklist de integración y producción

### 📝 Notas Diarias
- Registro de notas de seguimiento
- Vinculación con tareas de integración
- Filtrado por comercial y comercio

### 📅 Calendario de Reuniones
- Programación de reuniones con comercios
- Vista mensual con reuniones marcadas
- Gestión de asistentes y evidencias

### ⚙️ Configuración
- Administración de datos maestros
- Gestión de integradores, comerciales, ambientes, esquemas
- Configuración de monedas y estados de tareas

## Esquemas de Integración Soportados

- MODAL
- SDK
- READYPAGO
- VPOS
- FLEX
- PRESTASHOP
- WOOCOMMERCE
- VTEX

## Sistema de Roles

- **Integrador**: Ver tareas asignadas
- **Comercial**: Ver notas y reuniones
- **Administrador**: Acceso total

## Paleta de Colores

### Colores Primarios (Gradiente Morado-Azul)
- `#C93CF5` → `#7B61FF` → `#4F7BFF` → `#2E9BFF`

### Colores Secundarios (Gradiente Verde-Azul Alignet)
- `#6ACB9A` → `#66C0B8` → `#5FAED9`

### Colores de Estado
- Alta prioridad: `#FF4D4F` (rojo)
- Media prioridad: `#FFC53D` (amarillo)
- Baja prioridad: `#52C41A` (verde)

### Ambientes
- Integración/Sandbox: Azul `#4F7BFF`
- Producción: Verde `#6ACB9A`

## Stack Tecnológico

- React 18
- TypeScript
- TailwindCSS v4
- Shadcn UI / Radix UI
- React Router v7
- Recharts (gráficos)
- Sonner (notificaciones)
- Date-fns (fechas)

## Estructura del Proyecto

```
/src/app
  /components       # Componentes reutilizables
  /pages           # Páginas principales
  /types           # Tipos TypeScript
  /data            # Datos mock
  /lib             # Utilidades
  routes.tsx       # Configuración de rutas
  App.tsx          # Componente principal
```

## Próximos Pasos Sugeridos

- Conectar con backend API
- Implementar autenticación
- Agregar validación de formularios
- Exportar reportes
- Sistema de notificaciones en tiempo real
- Generación automática de scripts de configuración
