# Portal SGA · demo frontend

Maqueta responsive en React, TypeScript, Vite y Fluent UI v9. El acceso, los proyectos, comentarios, checklist y adjuntos son simulados en memoria; no hay API, persistencia ni autenticación real.

## Desarrollo

```sh
npm install
npm run dev
npm run build
npm test
```

Rutas de la SPA: `/login`, `/projects`, `/projects/new` y `/projects/:projectId`.

## Casos de demostración

La cartera incluye seis recorridos visibles desde la pantalla de proyectos:

1. Alta y aprobación crediticia.
2. Viabilidad por medios propios.
3. Viabilidad por terceros / PM Pilar.
4. Reformulación y respuesta a propuesta.
5. Contrato estándar o modificado con revisión Legal.
6. Checklist de Mesa y liberación SOLOT.

Los datos se presentan como contexto de Claro VTR S.A, pero no representan integraciones oficiales. Las tarjetas de verificación muestran estados visuales para SII, BackOffice/BO y portal de pago.

El acceso es simulado y los cambios de proyectos, comentarios, checklist y adjuntos se mantienen únicamente en memoria durante la sesión. No hay backend, API, persistencia, MSW ni autenticación real. El tema claro/oscuro sigue la preferencia del sistema y puede cambiarse desde el encabezado.
