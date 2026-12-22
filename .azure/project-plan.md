# Project Plan

**Status**: Integrated
**Created**: 2026-12-17
**Mode**: NEW

---

## 1. Project Overview

**Goal**: Crear Portal SGA, una maqueta responsive para consultar y demostrar el flujo comercial de proyectos en nueve etapas. La experiencia utiliza datos y acciones simuladas en el navegador; cada módulo se diseña para poder probarse de forma independiente.

**App Type**: Static SPA (frontend-only)

**API Login**: No

**Mode**: NEW

**Deployment Plan**: No deployment plan found

**Alcance inicial**: Solo frontend React + TypeScript + Vite. No incluye backend, API real, datastore, persistencia, MSW ni autenticación real. Los comentarios, checklist y archivos simulados viven únicamente en memoria durante la sesión.

---

## 2. Frontend — Web App

| Component | Technology |
|-----------|-----------|
| **Language** | TypeScript |
| **Framework** | React + Vite |
| **Package Manager** | npm |
| **Test Runner** | vitest |
| **Mocking Library** | vi.mock |
| **Test Command** | npm test |

Estructura React por funcionalidades: páginas livianas, componentes reutilizables para navegación y estados SGA, tipos explícitos y repositorio mock local desacoplado de la UI. La autenticación de demostración mantiene la sesión en estado del cliente y permite cerrar sesión; no valida credenciales ni protege recursos de servidor.

---

## 3. Services Required

| Azure Service | Role in App | Environment Variable | Default Value (Local) | Classification |
|---------------|------------|---------------------|----------------------|----------------|
| Ninguno | SPA estática; ejecución y datos de demostración exclusivamente en el navegador. El alojamiento se decidirá fuera de este alcance. | — | — | No aplica |

No se requiere API, almacenamiento de objetos, base de datos, cola, caché ni cuenta de almacenamiento asociada.

---

## 4. Prerequisites

### Run

| Tool | Service(s) | Installed | Version |
|------|------------|-----------|---------|
| Node.js | Frontend | ✅ | 22.17.0 |
| npm | Frontend | ✅ | 11.6.1 |

### Debug

| Tool | Service(s) | Installed | Version |
|------|------------|-----------|---------|
| Visual Studio Code | Frontend | ✅ | 1.150.0 |

No se requieren Docker, Docker Compose, Azure Functions Core Tools ni extensiones de emuladores para este alcance frontend-only. Verificar los prerrequisitos antes de ejecutar el scaffold.

---

## 5. Design System & UI

**Component Library**: Fluent UI v9
**Style Direction**: Consola comercial empresarial, clara y compacta, con navegación persistente, superficies blancas elevadas y jerarquía visual que prioriza etapa, responsable y próxima acción. Bordes moderadamente redondeados y acentos azul petróleo/turquesa; evitar apariencia de wireframe.
**Typography**: Segoe UI Variable, system-ui

### Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `primary` | `#123B5D` | Navegación, botones principales y etapa activa del flujo SGA. |
| `accent` | `#008F8C` | Progreso, acciones secundarias destacadas y señales de avance. |
| `surface` | `#F3F6F9` | Fondo de la consola y zonas de trabajo. |
| `text` | `#172B3A` | Títulos, datos de proyectos y contenido principal. |
| `muted` | `#637789` | Metadatos, fechas, etiquetas auxiliares y ayuda. |
| `border` | `#D8E2EA` | Separadores, bordes de tarjetas y campos. |

### Pages

| Page | Route | Purpose | Layout |
|------|-------|---------|--------|
| Ingreso | `/login` | Entrada del prototipo que replica la estructura visual simplificada del Portal 3.0: identidad corporativa, acceso demostrativo y continuación al listado sin validar credenciales reales. | `split(form\|hero)` |
| Proyectos | `/projects` | Resumen, búsqueda, filtros y listado navegable de proyectos con su etapa, progreso y responsable. | `header, nav, sidebar, main, actions, card-list, table` |
| Detalle del proyecto | `/projects/:projectId` | Revisar avance de las nueve etapas, actividad, checklist de habilitación, comentarios y archivos simulados; ejecutar acciones contextuales de demo. | `header, nav, sidebar, main, action-bar, tabs, grid, card-list` |
| Nuevo proyecto | `/projects/new` | Capturar datos básicos de una oportunidad de demostración y añadirla al estado en memoria. | `header, nav, main, form, actions` |

### Modelo mock y flujo SGA

`Project` contiene `id`, `name`, `customer`, `channel`, `stageId`, `stageStatus`, `progress`, `owner`, `updatedAt`, `amount`, `crmOpportunityId`, `checklist`, `comments`, `files`, `viabilityRoute`, `prefactibilityDeadline`, `clientDecision` y `contractType`. `stageId` es una unión tipada de nueve identificadores; no se persiste ni se sincroniza con un sistema externo. `stageStatus` distingue `not-started`, `in-progress`, `completed` y `blocked`. Las acciones contextuales simulan enviar a Crédito, avanzar/retroceder estado, elegir ruta de viabilidad, registrar aceptación o reformulación, asignar responsable o registrar una nota y actualizan solo el estado en memoria.

La maqueta representa una máquina de estados con decisiones: en la etapa 3 se elige entre `medios-propios` y `terceros-pm-pilar` (dos rutas, no tres); la etapa 4 se habilita solo para medios propios y muestra una cuenta regresiva mock de 3 días y el alcance de 5 regiones; el rechazo de la propuesta en la etapa 5 vuelve al estado de reformulación de esa misma etapa y conserva el historial; y el contrato modificado en la etapa 7 activa la revisión Legal mientras el contrato estándar continúa con llenado manual del vendedor.

| # | Estado / etapa SGA | Contenido y acción contextual de demostración |
|---|--------------------|-----------------------------------------------|
| 1 | Creación de proyecto / canal | Crear ficha, asociar cliente y seleccionar canal comercial. |
| 2 | Aprobación de crédito | Mostrar resultado pendiente/aprobado/observado y responsable de revisión. |
| 3 | Selección de viabilidad | Seleccionar una sola ruta: medios propios (con enlace a SGA) o terceros (PM Pilar). La selección cambia las acciones y etapas disponibles. |
| 4 | Prefactibilidad | Solo para medios propios. Mostrar temporizador de 3 días, asignación RM y etiqueta de 5 regiones; completar cobertura y observaciones. Para terceros (PM Pilar), omitir esta etapa y continuar a propuesta. |
| 5 | Propuesta / cotizador | Preparar cartilla o cotizador, enviarlo por correo al cliente y mostrar fecha/estado del envío. Registrar aceptación, rechazo o reforma. Si rechaza: volver a reformular oferta en este mismo paso; si acepta: continuar al contrato. |
| 6 | Respuesta del cliente | Nudo de decisión integrado en la etapa 5, no una etapa lineal independiente. Permite aceptar, rechazar o solicitar reformulación y conserva una referencia a la última propuesta. |
| 7 | Contrato, anexos y firma | Contrato estándar: el vendedor completa los datos manualmente. Contrato modificado: marcar modificación contractual y activar revisión Legal pendiente. Cargar anexos de servicios y registrar aprobación manual o digital del cliente. |
| 8 | Mesa de Habilitación | Completar checklist y comparar alcance/documentos contra la oferta aprobada. |
| 9 | Liberación de SOLOT | Mostrar precondiciones y simular liberación final de SOLOT. |

En la Mesa de Habilitación, el checklist mock considera oferta/cotizador, alcance técnico, viabilidad, aprobación crediticia, contrato y anexos, firmas, revisión legal condicionada y validación de Mesa. Cada ítem expone responsable, estado y observación. La carga simulada acepta selección o arrastre de archivos, muestra nombre/tamaño/progreso y resultado visual; los objetos no salen del navegador y se pierden al recargar.

La búsqueda del listado filtra por proyecto, cliente, canal, etapa y responsable; incluye filtros rápidos de etapa/estado, ordenación, conteos y acceso al detalle. El detalle presenta barra de progreso y cronología de las nueve etapas, pestañas de resumen, checklist y actividad/documentos. Comentarios, estados de checklist y archivos son solo datos de sesión.

### Sample Content

Proyectos — entidad `Project`:

| Proyecto | Cliente | Canal | Etapa actual | Responsable | Avance |
|----------|---------|-------|--------------|-------------|--------|
| Fibra Norte · ampliación de acceso | Red Andina Telecom | Corporativo | Mesa de Habilitación | Camila Rojas | 78% |
| SD-WAN · 12 sucursales | Logística del Sur | Empresas | Respuesta del cliente | Diego Fuentes | 56% |
| Wi-Fi Campus Central | Universidad Metropolitana | Directo | Contrato, anexos y firma | Paula Méndez | 67% |
| Conectividad sedes clínicas | Clínica Santa Elena | Canal indirecto | Aprobación de crédito | Andrés Vega | 18% |

Detalle — `Fibra Norte · ampliación de acceso`:

| Campo | Valor | Campo | Valor |
|-------|-------|-------|-------|
| ID / CRM | SGA-2026-0142 / CRM-OP-8841 | Monto referencial | CLP 84.500.000 |
| Viabilidad | Terceros | Prefactibilidad | Cobertura confirmada |
| Checklist | 6 de 8 completados | Próximo paso | Adjuntar anexo técnico |
| Comentario reciente | “Oferta técnica contrastada; falta anexo de acceso.” | Actualización | 16 dic 2026 |

Nuevo proyecto — Canal: Corporativo · Cliente: Empresa de ejemplo · Responsable: Equipo Comercial · Nombre: Nueva oportunidad de conectividad.

### Integraciones API propuestas (fuera del alcance inicial)

Contratos tentativos para una fase futura, no implementados ni respaldados por un backend en esta planificación:

| Sistema | Operaciones propuestas | Uso futuro |
|---------|------------------------|-----------|
| CRM | `GET /api/crm/accounts?query=…`, `GET /api/crm/opportunities/{id}`, `POST /api/crm/opportunities` | Buscar/vincular cliente y sincronizar la oportunidad comercial. |
| SGA | `GET /api/sga/projects`, `GET /api/sga/projects/{id}`, `POST /api/sga/projects`, `PATCH /api/sga/projects/{id}/stage` | Consultar proyectos y coordinar cambios de etapa. |
| SGA — habilitación | `GET /api/sga/projects/{id}/checklist`, `PATCH /api/sga/projects/{id}/checklist/{itemId}`, `POST /api/sga/projects/{id}/documents` | Persistir checklist y registrar metadatos de documentos después de definir almacenamiento seguro. |

La app inicial usa un adaptador local tipado para facilitar el reemplazo futuro por un cliente HTTP; no ejecuta estas llamadas. La autenticación simulada no es credencial válida para CRM/SGA. Contratos, permisos, manejo de errores, idempotencia y límites de archivos deberán acordarse con los propietarios de ambas APIs antes de integrarlas.

### Responsive y estados de interfaz

En escritorio, navegación lateral y tablas densas; en tablet, navegación compacta y rejilla de dos columnas; en móvil, menú colapsado, tarjetas en lugar de tabla, controles apilados y acciones principales accesibles sin desplazamiento horizontal. Detalle pasa de dos columnas a una, conserva la cronología y convierte checklist/documentos en filas apiladas. Incluir estados cargando (skeleton), vacío (búsqueda sin resultados), error recuperable (banner con reintento) y datos, además de foco visible, etiquetas accesibles y controles táctiles.

---

## 6. Project Structure

```text
FrontCRMFijo/
├── .azure/
│   └── project-plan.md
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── app/
    │   ├── router.tsx
    │   └── providers.tsx
    ├── components/
    │   ├── AppShell/
    │   ├── SearchAndFilters/
    │   ├── SgaStageTimeline/
    │   ├── StatusBadge/
    │   └── SimulatedFileUpload/
    ├── features/
    │   ├── auth/                 # sesión demostrativa, solo cliente
    │   ├── projects/             # lista, detalle y formulario
    │   ├── checklist/
    │   └── activity/
    ├── pages/
    │   ├── LoginPage.tsx
    │   ├── ProjectsPage.tsx
    │   ├── ProjectDetailPage.tsx
    │   └── NewProjectPage.tsx
    ├── mocks/
    │   ├── projects.ts           # datos semilla en memoria; no MSW
    │   └── demoSession.ts
    ├── types/
    │   ├── project.ts
    │   └── sgaStage.ts
    ├── hooks/
    ├── lib/
    │   └── projectRepository.ts  # adaptador mock local, intercambiable a futuro
    ├── styles/
    └── test/
```

---

## 7. Route Definitions

| # | Method | Path | Description | Request Body | Response Body | Status Codes |
|---|--------|------|-------------|--------------|---------------|--------------|
| 1 | Navegación cliente | `/login` | Ingreso de demostración; al continuar, abre el listado sin validar credenciales reales. | Campos de demo opcionales | Vista de acceso / sesión en memoria | — |
| 2 | Navegación cliente | `/projects` | Buscar, filtrar y consultar el listado local de proyectos. | — | Proyectos mock del navegador | — |
| 3 | Navegación cliente | `/projects/:projectId` | Detalle, timeline SGA, checklist, comentarios y archivos simulados. | Acciones locales en memoria | Proyecto mock actualizado durante la sesión | — |
| 4 | Navegación cliente | `/projects/new` | Formulario para añadir un proyecto local de demostración. | Datos básicos del proyecto | Nuevo proyecto en memoria y navegación a detalle | — |

La tabla de integraciones CRM/SGA en la sección 5 describe endpoints futuros, no rutas disponibles en esta SPA. No se crea servidor ni se implementan endpoints de aplicación en el alcance inicial.

---

## 8. Next Steps

1. Revisar el plan y sus pantallas de vista previa; confirmar explícitamente cualquier ajuste y la aprobación del plan.
2. Tras la aprobación, entregar el plan al flujo de scaffold para generar únicamente el frontend descrito.
3. Mantener API CRM/SGA, persistencia, MSW y autenticación real fuera de esta primera entrega; definirlos por separado si se aprueba una fase de integración.
