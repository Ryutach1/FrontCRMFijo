# Documentación integral — Portal SGA Claro VTR

## 1. Propósito del documento

Este documento describe el prototipo frontend del Portal SGA diseñado para presentar, validar y ajustar un flujo comercial de extremo a extremo.

Incluye:

- qué hace el sistema;
- cómo funciona técnicamente;
- dónde se encuentra cada elemento importante;
- cómo cambiar datos, etapas, colores, textos y simulaciones;
- dónde se incorporarían integraciones reales futuras;
- seis casos de uso preparados para demostraciones locales;
- una guía de presentación para cargos directivos.

El proyecto es una maqueta frontend. No contiene backend, base de datos, autenticación real, persistencia ni llamadas reales a CRM, SGA, SII, BackOffice/BO o portal de pago.

---

## 2. Resumen ejecutivo

Portal SGA permite simular el seguimiento de oportunidades comerciales desde su creación hasta la liberación de la SOLOT.

El flujo tiene nueve etapas principales:

1. Creación de proyecto / canal.
2. Aprobación de crédito.
3. Selección de viabilidad.
4. Prefactibilidad.
5. Preparación y envío de propuesta.
6. Respuesta del cliente.
7. Contrato, anexos y firma.
8. Mesa de Habilitación.
9. Liberación de SOLOT.

La interfaz está diseñada para que una persona pueda visualizar rápidamente:

- el estado actual de cada proyecto;
- el responsable asignado;
- el avance porcentual;
- la próxima acción;
- las decisiones pendientes;
- comentarios y adjuntos de demostración;
- la ruta elegida para viabilidad;
- si existe revisión Legal condicional;
- si el proyecto está listo para Mesa o SOLOT.

La identidad visual actual utiliza la combinación rojo y blanco asociada a la línea comercial demostrada de Claro VTR S.A.

---

## 3. Alcance funcional

### Funciona en la versión actual

- ingreso demostrativo;
- navegación protegida de forma simulada;
- listado de proyectos;
- búsqueda por nombre, cliente, canal, etapa y responsable;
- filtrado por etapa o estado;
- ordenamiento por actualización o nombre;
- creación de proyectos locales;
- detalle de proyecto;
- avance de etapas;
- selección de ruta de viabilidad;
- temporizador visual de prefactibilidad;
- envío simulativo de propuesta por correo;
- aceptación, rechazo o reformulación del cliente;
- selección de contrato estándar o modificado;
- revisión Legal simulada;
- checklist de Mesa de Habilitación;
- carga simulada de archivos;
- comentarios temporales;
- tarjetas de verificación simuladas;
- tema claro y oscuro;
- diseño responsive.

### No está implementado

- validación real de usuario;
- consumo de APIs reales;
- almacenamiento persistente;
- carga real de documentos;
- envío real de correo;
- integración con CRM;
- integración con SGA;
- consulta real al SII;
- consulta real a BackOffice/BO;
- consulta real al portal de pago;
- firma digital real;
- liberación real de SOLOT.

---

## 4. Tecnologías utilizadas

| Capa | Tecnología |
|---|---|
| Lenguaje | TypeScript |
| Framework | React |
| Build y servidor local | Vite |
| Componentes | Fluent UI React Components |
| Iconografía | Fluent UI Icons |
| Animaciones | Framer Motion |
| Enrutamiento | React Router |
| Datos | Cliente mock en memoria |
| Pruebas | Vitest y Testing Library |

El archivo [package.json](package.json) contiene las dependencias y los comandos disponibles.

---

## 5. Cómo iniciar y ejecutar el prototipo

Desde la raíz del proyecto:

```sh
npm install
npm run dev
```

La dirección predeterminada de Vite es:

```text
http://localhost:5173/
```

Comandos de validación:

```sh
npm test
npm run build
npm run test:watch
```

Al ejecutar `npm run build`, el resultado se genera en el directorio `dist/`. Ese directorio puede alojarse posteriormente en cualquier hosting de archivos estáticos.

---

## 6. Rutas principales

Las rutas están definidas en [src/app/router.tsx](src/app/router.tsx).

| Ruta | Uso |
|---|---|
| `/login` | Ingreso demostrativo. |
| `/projects` | Listado, búsqueda y resumen de cartera. |
| `/projects/new` | Creación de una oportunidad local. |
| `/projects/:projectId` | Detalle, etapa, acciones, checklist y actividad. |

No existen rutas de servidor. React Router administra las rutas dentro del navegador.

---

## 7. Arquitectura y ubicación de elementos

```text
src/
├── app/
│   ├── providers.tsx
│   └── router.tsx
├── api/
│   ├── index.ts
│   ├── types.ts
│   └── mockClient.ts
├── components/
│   ├── AppShell.tsx
│   ├── SgaStageTimeline.tsx
│   ├── StatusBadge.tsx
│   └── SimulatedFileUpload.tsx
├── mocks/
│   └── data.ts
├── pages/
│   ├── LoginPage.tsx
│   ├── ProjectsPage.tsx
│   ├── NewProjectPage.tsx
│   └── ProjectDetailPage.tsx
├── styles/
│   └── global.css
├── test/
│   └── app.test.tsx
├── types/
│   ├── project.ts
│   └── sgaStage.ts
├── App.tsx
└── main.tsx
```

### Elementos más importantes

| Elemento | Archivo |
|---|---|
| Arranque de la aplicación | [src/main.tsx](src/main.tsx) |
| Enrutamiento | [src/app/router.tsx](src/app/router.tsx) |
| Tema claro y oscuro | [src/app/providers.tsx](src/app/providers.tsx) |
| Sesión demostrativa | [src/app/providers.tsx](src/app/providers.tsx) |
| Identidad visual y estilos | [src/styles/global.css](src/styles/global.css) |
| Barra superior y navegación | [src/components/AppShell.tsx](src/components/AppShell.tsx) |
| Pantalla de ingreso | [src/pages/LoginPage.tsx](src/pages/LoginPage.tsx) |
| Cartera y casos de uso visibles | [src/pages/ProjectsPage.tsx](src/pages/ProjectsPage.tsx) |
| Creación de proyectos | [src/pages/NewProjectPage.tsx](src/pages/NewProjectPage.tsx) |
| Acción por etapa | [src/pages/ProjectDetailPage.tsx](src/pages/ProjectDetailPage.tsx) |
| Línea de nueve etapas | [src/components/SgaStageTimeline.tsx](src/components/SgaStageTimeline.tsx) |
| Datos de demostración | [src/mocks/data.ts](src/mocks/data.ts) |
| Operaciones locales | [src/api/mockClient.ts](src/api/mockClient.ts) |
| Contrato frontend de datos | [src/api/types.ts](src/api/types.ts) |
| Modelo de proyecto | [src/types/project.ts](src/types/project.ts) |
| Etapas SGA | [src/types/sgaStage.ts](src/types/sgaStage.ts) |
| Pruebas locales | [src/test/app.test.tsx](src/test/app.test.tsx) |

---

## 8. Flujo interno del sistema

### 8.1 Inicio de la aplicación

[src/main.tsx](src/main.tsx) monta React dentro del elemento `root`.

Primero se cargan:

- el proveedor de tema;
- el proveedor de sesión;
- el router de navegador;
- el contrato de estilos globales.

El usuario entra por `/login`.

### 8.2 Sesión simulada

La sesión no usa credenciales, cookies ni tokens.

`SessionProvider` guarda `signedIn` en memoria React. Al iniciar:

1. se cambia `signedIn` a verdadero;
2. se navega a `/projects`;
3. el router permite abrir las páginas protegidas;
4. al cerrar sesión o recargar, la sesión vuelve a su estado inicial.

Si se recarga la página, el usuario vuelve a `/login` y los cambios temporales se reinician.

### 8.3 Carga de datos

[src/api/index.ts](src/api/index.ts) entrega `mockClient` como implementación del contrato `ApiClient`.

[src/api/mockClient.ts](src/api/mockClient.ts) mantiene una copia local de los proyectos creada a partir de [src/mocks/data.ts](src/mocks/data.ts).

Las operaciones disponibles son:

- listar proyectos;
- obtener un proyecto por ID;
- crear proyecto;
- actualizar proyecto;
- agregar comentario;
- agregar archivo;
- obtener el usuario de demostración.

Cada operación tiene un retardo pequeño para simular el comportamiento de una API.

### 8.4 Persistencia

Las modificaciones existen únicamente en variables JavaScript dentro de la sesión de navegador.

Ejemplos:

- comentario agregado;
- archivo adjuntado;
- etapa avanzada;
- ruta de viabilidad cambiada;
- contrato seleccionado;
- checklist marcado;
- proyecto nuevo creado.

Al recargar el navegador, `mockClient` vuelve a cargar una copia nueva de los datos semilla.

---

## 9. Modelo de nueve etapas

Las etapas están tipadas en [src/types/sgaStage.ts](src/types/sgaStage.ts).

| Etapa | Identificador | Responsable principal |
|---|---|---|
| Creación | `creation` | Canal / vendedor |
| Crédito | `credit` | Equipo de Crédito |
| Viabilidad | `viability` | Viabilidad / vendedor |
| Prefactibilidad | `prefactibility` | RM |
| Propuesta | `proposal` | Vendedor |
| Respuesta | `customer-response` | Cliente / vendedor |
| Contrato | `contract` | Vendedor / Legal |
| Mesa | `habilitation` | Mesa de Habilitación |
| SOLOT | `solot` | Mesa / habilitación |

La línea visual se representa en [src/components/SgaStageTimeline.tsx](src/components/SgaStageTimeline.tsx).

El componente:

- calcula la posición de la etapa actual;
- marca etapas anteriores como completadas;
- marca la etapa actual como activa;
- marca prefactibilidad como omitida para terceros / PM Pilar;
- muestra el avance porcentual.

---

## 10. Enrutamiento comercial condicional

### 10.1 Selección de viabilidad

Solo existen dos rutas:

- `medios-propios`;
- `terceros-pm-pilar`.

Para medios propios:

1. se asigna una ruta propia;
2. se muestra el plazo de tres días;
3. se muestran cinco regiones;
4. se habilita la etapa de prefactibilidad.

Para terceros / PM Pilar:

1. se asigna la ruta de terceros;
2. se elimina el plazo propio de prefactibilidad;
3. la línea omite prefactibilidad;
4. el flujo continúa hacia propuesta.

### 10.2 Respuesta del cliente

La aceptación, el rechazo y la reformulación no están separados como una etapa lineal diferente. Forman una condición dentro de la etapa de propuesta.

- aceptada: avanza a contrato;
- rechazada: vuelve a reformulación dentro de propuesta;
- reformular: mantiene el proyecto en propuesta y permite reenviar una nueva versión.

### 10.3 Contrato

Existen dos tipos:

- `estandar`: el vendedor completa manualmente los datos;
- `modificado`: se activa revisión Legal.

Para la revisión Legal:

- no aplica en contrato estándar;
- queda pendiente en contrato modificado;
- puede aprobarse mediante la acción simulada;
- bloquea el avance hasta que la Legal quede aprobada.

### 10.4 Mesa de Habilitación

El checklist utiliza responsables, estados y observaciones.

Estados disponibles:

- pendiente;
- completado;
- condicional.

La demostración permite marcar o desmarcar ítems y adjuntar documentos simulados.

---

## 11. Identidad visual

Los estilos principales están en [src/styles/global.css](src/styles/global.css).

Variables base actuales:

```css
--brand-primary: #d9232d;
--brand-accent: #ef3a43;
--text-primary: #27191a;
--border: #ead8d9;
--surface: #f3f6f9;
```

El tema Fluent UI está configurado en [src/app/providers.tsx](src/app/providers.tsx).

Para ajustar la identidad visual:

| Cambio | Ubicación |
|---|---|
| Nombre de marca | `LoginPage.tsx`, `AppShell.tsx` |
| Inicial del emblema | `LoginPage.tsx`, `AppShell.tsx` |
| Gradiente principal | `global.css`, clase `.dashboard-hero` |
| Fondo de ingreso | `global.css`, clase `.login-intro` |
| Colores principales | variables al inicio de `global.css` |
| Paleta Fluent UI | `brandRamp` en `providers.tsx` |
| Color oscuro | bloque `.theme-dark` en `global.css` |
| Color de estados completados | clases de línea y checklist |

Para mantener consistencia, se recomienda modificar las variables globales antes de reemplazar colores individuales.

---

## 12. Datos editables

Los proyectos iniciales están en [src/mocks/data.ts](src/mocks/data.ts).

Cada proyecto contiene:

- ID;
- nombre;
- cliente;
- canal;
- etapa;
- estado;
- avance;
- responsable;
- fecha de actualización;
- monto referencial;
- oportunidad CRM;
- checklist;
- comentarios;
- archivos;
- ruta de viabilidad;
- fecha de prefactibilidad;
- decisión del cliente;
- tipo de contrato;
- revisión Legal;
- regiones.

Para agregar o modificar un proyecto de demostración:

1. abrir `src/mocks/data.ts`;
2. agregar o editar un objeto dentro de `demoProjects`;
3. usar un `stageId` válido definido en `sgaStage.ts`;
4. mantener una ruta de viabilidad válida o `null`;
5. mantener una decisión de cliente válida;
6. ejecutar `npm run build` para verificar tipos.

Para ajustar el checklist, modificar la función `checklist()` al inicio de `src/mocks/data.ts`.

---

## 13. Placeholders de verificaciones

Las verificaciones son elementos visuales dentro de [src/pages/ProjectDetailPage.tsx](src/pages/ProjectDetailPage.tsx).

Placeholders actuales:

- Validando con SII.
- Validando con BackOffice / BO.
- Validando estado de compra en portal de pago.

El componente `VerificationCard` evalúa visualmente si muestra:

- en espera;
- completada.

Las validaciones son una representación frontend. No realizan consultas externas.

Para cambiar los textos o agregar nuevos sistemas:

1. modificar el arreglo `checks` dentro de `VerificationCard`;
2. ajustar la condición de estado correspondiente;
3. mantener la descripción “Placeholders visuales · no ejecutan servicios reales” hasta que exista integración real.

---

## 14. Adaptación a futuras integraciones

El punto de integración previsto está en [src/api/index.ts](src/api/index.ts).

Actualmente:

```ts
export const api: ApiClient = mockClient;
```

Cuando existan APIs reales, este archivo deberá cambiar su implementación sin modificar toda la interfaz visual.

El contrato común está en [src/api/types.ts](src/api/types.ts).

Debe existir una implementación real que cumpla con `ApiClient`, por ejemplo:

```ts
export const api: ApiClient = httpClient;
```

Antes de conectar sistemas reales, deberán definirse:

- URL base;
- autenticación;
- permisos;
- manejo de errores;
- timeout;
- reintentos;
- idempotencia;
- paginación;
- límites de archivos;
- almacenamiento seguro;
- observabilidad;
- certificados;
- CORS;
- protección contra CSRF;
- manejo de datos personales.

### Integraciones propuestas

| Sistema | Posible uso |
|---|---|
| CRM | cliente, oportunidad, responsable y monto |
| SGA | proyectos, etapas y checklist |
| SII | validación tributaria |
| BackOffice / BO | aprobación, estado operativo o antecedentes |
| Portal de pago | estado de compra o pago |
| Plataforma documental | contratos, anexos y firmas |
| Correo | envío real de propuestas |

Estas conexiones no deben activarse en una presentación abierta sin información oficial de endpoints y políticas de seguridad.

---

## 15. Casos de uso preparados

Los seis casos están visibles como tarjetas en [src/pages/ProjectsPage.tsx](src/pages/ProjectsPage.tsx).

### Caso 1 — Alta y aprobación crediticia

Proyecto sugerido:

- ID: `SGA-2026-0124`;
- nombre: Conectividad sedes clínicas;
- estado inicial: Crédito observado.

Objetivo:

Demostrar cómo una oportunidad nueva entra a revisión crediticia y puede quedar bloqueada por antecedentes pendientes.

Demostración:

1. ingresar al portal;
2. abrir el caso desde la cartera o la tarjeta de uso;
3. explicar que el proyecto está en etapa de crédito;
4. mostrar el estado observado;
5. mostrar la próxima acción y el responsable;
6. presionar “Registrar crédito aprobado”;
7. explicar que el flujo avanza a viabilidad.

Mensaje para directivos:

> El portal no aprueba crédito por sí mismo: muestra el estado recibido por el proceso crediticio y permite continuar solo si existe una decisión.

Validación visual asociada:

- aprobación crediticia;
- comentario de observación;
- responsable Andrés Vega.

---

### Caso 2 — Viabilidad por medios propios

Proyecto sugerido:

- ID: `SGA-2026-0138`;
- nombre: SD-WAN · 12 sucursales.

Objetivo:

Demostrar la ruta propia con prefactibilidad.

Demostración:

1. abrir el proyecto;
2. llegar a selección de viabilidad;
3. seleccionar “Medios propios”;
4. mostrar temporizador de tres días;
5. mostrar las cinco regiones;
6. continuar a prefactibilidad;
7. completar prefactibilidad;
8. avanzar a propuesta.

Condición importante:

La prefactibilidad solo aplica a medios propios.

Mensaje para directivos:

> La ruta propia requiere una verificación previa de cobertura y tiene una referencia temporal de demostración. La fecha no representa un SLA real mientras no exista integración.

---

### Caso 3 — Viabilidad por terceros / PM Pilar

Proyecto sugerido:

- ID: `SGA-2026-0142`;
- nombre: Fibra Norte · ampliación de acceso.

Objetivo:

Demostrar que “terceros” corresponde a PM Pilar y que prefactibilidad propia se omite.

Demostración:

1. abrir el proyecto;
2. revisar la ruta Terceros · PM Pilar;
3. explicar que se trata de una ruta excluyente;
4. mostrar la línea SGA con prefactibilidad omitida;
5. seguir la propuesta y contrato;
6. observar el avance hacia Mesa de Habilitación.

Mensaje para directivos:

> Al elegir terceros se activa PM Pilar y no se debe ejecutar simultáneamente la lógica de prefactibilidad propia.

---

### Caso 4 — Reformulación y respuesta del cliente

Proyecto sugerido:

- ID: `SGA-2026-0148`;
- nombre: Internet dedicado · sede regional.

Objetivo:

Demostrar el bucle de propuesta y respuesta del cliente.

Demostración:

1. abrir el proyecto;
2. mostrar que existe una propuesta enviada;
3. mostrar que la decisión actual es reformulación;
4. revisar el correo y la nota simulados;
5. enviar nuevamente la propuesta;
6. registrar aceptación;
7. explicar el avance a contrato;
8. alternativamente, registrar rechazo o reformulación y mostrar el retorno.

Mensajes posibles:

- aceptación: avanza a contrato;
- rechazo: queda bloqueado o vuelve a reformular;
- reformulación: se conserva el proyecto dentro de propuesta.

---

### Caso 5 — Contrato estándar o modificado

Proyecto sugerido:

- ID: `SGA-2026-0131`;
- nombre: Wi-Fi Campus Central.

Objetivo:

Demostrar la diferencia entre contrato estándar y contrato modificado.

Demostración:

1. abrir el proyecto;
2. revisar la etapa de contrato;
3. mostrar que el contrato actual está modificado;
4. explicar que requiere revisión Legal;
5. aprobar la revisión mediante la acción demo;
6. mostrar la habilitación del avance;
7. presentar la alternativa de contrato estándar;
8. explicar que el estándar permite llenado manual sin revisión condicional.

Mensaje para directivos:

> La aprobación Legal no se aplica a todo contrato, sino solamente cuando existe modificación contractual.

---

### Caso 6 — Mesa de Habilitación y SOLOT

Proyecto sugerido:

- ID: `SGA-2026-0152`;
- nombre: Conectividad corporativa · centro de datos.

Objetivo:

Demostrar validación documental, checklist y liberación final.

Demostración:

1. abrir el proyecto;
2. ir a Mesa de Habilitación;
3. revisar checklist;
4. explicar responsable y observación de cada ítem;
5. marcar los requisitos pendientes;
6. adjuntar un archivo visual;
7. validar Mesa;
8. avanzar a SOLOT;
9. liberar SOLOT en la confirmación demo.

Mensaje para directivos:

> Mesa constituye la barrera final de consistencia antes de instalación. Si existe inconsistencia, el proyecto debe ser devuelto.

---

## 16. Guía de presentación para directivos

### Preparación

Antes de la presentación:

1. abrir el servidor con `npm run dev`;
2. ingresar a `/login`;
3. recargar la página para restablecer los datos demo;
4. probar una vez los seis recorridos;
5. mantener abierto el proyecto principal;
6. explicar que los datos son simulados;
7. diferenciar visuales actuales de integraciones futuras;
8. no mostrar credenciales reales ni datos personales.

### Secuencia recomendada

#### Apertura — 2 minutos

- presentar el objetivo del portal;
- aclarar que es una maqueta ejecutable;
- explicar que no reemplaza CRM ni SGA;
- explicar que valida experiencia, flujo y propuestas de integración.

#### Cartera — 3 minutos

- mostrar KPIs;
- explicar búsqueda y filtros;
- presentar una oportunidad avanzada;
- abrir la tarjeta de caso de uso.

#### Flujo — 8 minutos

- explicar las nueve etapas;
- mostrar dos rutas de viabilidad;
- demostrar prefactibilidad propia;
- omitir prefactibilidad en PM Pilar;
- registrar respuesta del cliente;
- diferenciar contrato estándar y modificado.

#### Habilitación — 5 minutos

- mostrar checklist;
- explicar responsables;
- demostrar comentarios y adjuntos;
- explicar el bloqueo por inconsistencias;
- liberar SOLOT.

#### Integraciones — 5 minutos

- presentar CRM;
- presentar SGA;
- presentar SII;
- presentar BackOffice/BO;
- presentar portal de pago;
- explicar que son placeholders.

#### Cierre — 2 minutos

- solicitar decisiones sobre el flujo;
- listar dudas de infraestructura;
- acordar sistemas prioritarios;
- acordar roles y responsables;
- acordar siguiente fase de integración.

### Preguntas frecuentes

**¿Guarda información?**

No. Todo queda en memoria y se pierde al recargar.

**¿Es seguro usarlo en producción?**

No en su estado actual. El ingreso y las validaciones son demostrativos.

**¿Puede reemplazar SGA o CRM?**

No. El prototipo simplifica el flujo y propone cómo presentar la información. Las fuentes reales deben definirse con el negocio y los sistemas propietarios.

**¿Puede enviar documentos o correos reales?**

No. Las cargas y envíos son simulados.

**¿Puede cambiarse fácilmente a APIs reales?**

Sí, porque existe un contrato `ApiClient`. La integración debe implementar ese contrato y sustituir `mockClient`.

**¿Se puede modificar el diseño?**

Sí. Los principales ajustes se encuentran en `global.css`, `providers.tsx` y las páginas React.

---

## 17. Mapa de cambios frecuentes

| Necesidad | Archivo |
|---|---|
| Cambiar proyecto inicial | `src/mocks/data.ts` |
| Agregar proyecto demo | `src/mocks/data.ts` |
| Cambiar proyecto después de crear uno | `src/api/mockClient.ts` |
| Cambiar etapas | `src/types/sgaStage.ts` |
| Cambiar acciones de cada etapa | `src/pages/ProjectDetailPage.tsx` |
| Cambiar nombres de pantallas | páginas dentro de `src/pages/` |
| Cambiar título o marca | `LoginPage.tsx`, `AppShell.tsx` |
| Cambiar búsqueda o filtros | `ProjectsPage.tsx` |
| Cambiar checklist | `ProjectDetailPage.tsx`, `mocks/data.ts` |
| Cambiar carga de archivos | `SimulatedFileUpload.tsx` |
| Cambiar textos de verificación | `ProjectDetailPage.tsx` |
| Cambiar paleta | `global.css`, `providers.tsx` |
| Cambiar campos de proyecto | `types/project.ts`, `NewProjectPage.tsx`, `mockClient.ts` |
| Cambiar integración futura | `api/index.ts`, `api/types.ts`, crear cliente HTTP |
| Cambiar pruebas | `src/test/app.test.tsx` |

---

## 18. Checklist previo a una entrega formal

- retirar datos que no correspondan al cliente;
- confirmar que los nombres de sistemas sean oficiales;
- confirmar los flujos con las áreas de Negocio, Crédito, Legal y Mesa;
- confirmar si PM Pilar es la denominación vigente;
- confirmar si prefactibilidad aplica también a terceros;
- confirmar responsabilidades y plazos;
- confirmar si las cinco regiones son las regionales vigentes;
- confirmar endpoints y formatos reales;
- confirmar quién administra identidad y permisos;
- confirmar dónde se almacenarán documentos;
- confirmar cómo se enviarán propuestas;
- confirmar cómo se registrarían firmas;
- validar accesibilidad;
- validar dispositivos móviles;
- validar navegación con teclado;
- validar la presentación sin datos sensibles;
- definir telemetría y auditoría;
- establecer ambiente de integración posterior.

---

## 19. Limitación principal

El principal límite actual no es visual ni técnico: es la falta de validación con los sistemas y procesos reales de la empresa.

El portal muestra una representación coherente para demostración, pero no debe interpretarse como evidencia de integración.

Cada estado mostrado como aprobado, completado o validado representa datos simulados hasta que exista un contrato de API aprobado y una implementación real.
