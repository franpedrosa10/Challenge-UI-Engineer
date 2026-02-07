# diagnoVET - Challenge UI Engineer

Prototipo UX/UI de una plataforma de diagnostico veterinario, enfocado en mejorar onboarding, primer uso y creacion/edicion de reportes.

## Resumen
Este proyecto presenta una propuesta de rediseño funcional sobre un flujo existente de diagnoVET.
El objetivo principal fue reducir friccion en los primeros minutos de uso y mejorar la claridad de interaccion en tareas clinicas.

## Objetivo del challenge
Resolver tres puntos:
1. Analizar UX actual.
2. Explicar el por que de los cambios ("Why").
3. Entregar un prototipo funcional con mejoras concretas.

Este repositorio cubre los tres.

## Fricciones detectadas
1. El idioma estaba escondido y llegaba tarde en el flujo.
2. Onboarding con mucha carga inicial y poco contexto de avance.
3. Dashboard inicial sin guia clara para primer uso.
4. Formulario de nuevo reporte denso para usuarios nuevos.
5. Carga de imagenes con baja claridad de estado.
6. Edicion en reporte poco obvia (que se edita y cuando se guarda).

## Propuesta implementada
- Selector de idioma visible en login, onboarding, header y configuracion.
- Persistencia de idioma en `localStorage`.
- Login Google simulado como usuario existente.
- Onboarding con mejor progresion visual y separacion de campos.
- Dashboard con estados dinamicos y mejor jerarquia de accion.
- Nuevo reporte simplificado al inicio, con campos opcionales desplegables.
- Carga de imagenes con feedback y reutilizacion en Viewer/Reporte.
- Reporte editable: Diagnostico, Hallazgos y Datos del caso (incluye opcionales).
- Persistencia en estado de cambios al reabrir reportes.

## Comportamientos clave implementados
- **Google**: entra con 3 reportes precargados.
- **Registro nuevo**: entra sin reportes.
- **Crear primer reporte**: aparece en Home al generar borrador.
- **Editar caso existente**: actualiza el reporte activo, sin duplicar.
- **Acciones en tabla**:
  - `Abrir`: abre reporte.
  - `Copiar`: copia el reporte.
  - `Borrar`: elimina reporte.
  - `Descargar`: simulado con feedback.

## Stack tecnico
- React 19
- Vite 7
- Tailwind CSS 4

## Estructura del proyecto
```txt
src/
  components/
    common/
    feedback/
    layout/
    pages/
  constants/
    language.js
    mockData.js
  App.jsx
```

## Estado y arquitectura (alto nivel)
`App.jsx` centraliza el estado principal:
- `screen`: navegacion interna por vistas.
- `language`: idioma activo (con persistencia local).
- `reports`: listado dinamico de reportes.
- `activeReportId`: reporte seleccionado.
- `analyzeForm`: datos del caso (incluye opcionales).
- `analyzeImages`: imagenes cargadas en flujo actual.

## Instalacion y ejecucion
Requisitos:
- Node.js 18+
- npm 9+

Instalar dependencias:
```bash
npm install
```

Modo desarrollo:
```bash
npm run dev
```

Build de produccion:
```bash
npm run build
npm run preview
```

## Como validar rapido (escenarios)
1. **Escenario Google**
   - Click en `Continuar con Google`.
   - Verificar que Home muestra 3 reportes.

2. **Escenario cuenta nueva**
   - Continuar por onboarding.
   - Verificar Home vacio.

3. **Primer reporte**
   - Crear reporte, subir imagenes, generar borrador.
   - Verificar que aparece en Home.

4. **Persistencia de edicion**
   - Abrir reporte.
   - Editar y guardar Diagnostico/Hallazgos/Datos del caso.
   - Volver al Home y reabrir.
   - Verificar que los cambios se mantienen.

5. **Idioma**
   - Cambiar idioma.
   - Refrescar la pagina.
   - Verificar que el idioma se conserva.

## Alcance y limites
- Prototipo frontend orientado a UX.
- Sin backend real ni autenticacion real.
- Archivos e imagenes se manejan en estado local para demo funcional.
- No reemplaza una historia clinica productiva real.

## Mejoras futuras
1. Persistencia real en backend/API.
2. Busqueda y filtros reales en dashboard.
3. Paginacion real.
4. Descarga real de PDF.
5. Validaciones clinicas mas estrictas por tipo de estudio.
6. Tests E2E de flujos criticos.

## Live hosted demo
https://challenge-ui-engineer.vercel.app/

## Autor
Francisco Pedrosa
