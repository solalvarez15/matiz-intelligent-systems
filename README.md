# Matiz Intelligent Systems

Actúa como un diseñador UI/UX senior y desarrollador Frontend experto en React, TypeScript y Tailwind CSS. Necesito que construyas un portfolio web moderno, interactivo y responsivo para mostrar mis proyectos de Automatización con IA y Desarrollo de Sistemas.

### 1. Identidad Visual y Estética
- **Estilo:** SaaS moderno, dark mode elegante, minimalista y profesional.
- **Paleta de colores:** Fondo principal negro/grafito profundo (#09090B), superficies de tarjetas en #121215 con borde sutil translúcido (1px solid rgba(255,255,255,0.08)) y efecto **glassmorphism** (backdrop-blur).
- **Acentos:** Gradientes sutiles en violeta eléctrico, azul neón o cian para badges de estado ("En producción", "Automatizado 24/7", "Próximamente") y botones principales.
- **Tipografía:** Sans-serif geométrica y limpia (Inter o Plus Jakarta Sans) con jerarquía muy clara.

### 2. Estructura de Secciones
1. **Navbar flotante (sticky glass):** Logo/Nombre a la izquierda, links de navegación ("Proyectos", "Stack", "Contacto") y botón CTA principal ("Hablemos").
2. **Hero Section:**
   - Badge superior sutil: "Disponible para proyectos y consultorías de automatización".
   - Título de alto impacto enfocado en resolver problemas operativos reales mediante IA y automatización de flujos.
   - Subtítulo breve mencionando diseño de sistemas, flujos inteligentes y soluciones a medida para equipos y PyMEs.
   - Dos botones: "Ver Proyectos" (scroll suave) y "Agendar consulta".
3. **Sección de Proyectos (Grilla simétrica de 2x2 / Tarjetas interactivas):**
   - **Importante para las imágenes:** Voy a adjuntar capturas de pantalla de los Proyectos 1 y 2. Colocalas dentro de un contenedor de aspecto fijo (`aspect-video`), usando `object-cover object-top`, bordes redondeados (`rounded-xl`) y un borde sutil para que no se recorten mal en desktop ni móvil.
   - Cada proyecto activo debe tener un botón "Ver caso completo" que abra un **modal interactivo** con: *El Desafío*, *Arquitectura de la Solución* e *Impacto / Resultado*.

   Incluí exactamente estas **4 tarjetas**:

   - **Proyecto 1: Sistema Inteligente de Reservas y Gestión de Consultas (Girlia / Matiz)**
     - *Badge:* En producción
     - *Problema:* Pérdida de tiempo gestionando turnos manualmente, enviando links y redactando respuestas repetitivas.
     - *Solución:* Flujo automatizado extremo a extremo que captura consultas, las clasifica por urgencia (ALTA, MEDIA, BAJA) con código de colores, genera eventos en Google Calendar con enlace de Google Meet automático al aprobarse y envía correos personalizados asistidos por IA.
     - *Stack:* Google Sheets, Google Apps Script, Calendar API, Gmail, Gemini API.
     - *Visual:* Usar las capturas adjuntas del Proyecto 1.

   - **Proyecto 2: Radar Automatizado de Convocatorias y Fondos (Tecnoteca Rosario)**
     - *Badge:* Automatizado 24/7
     - *Problema:* Monitoreo manual lento y disperso de oportunidades de financiamiento y programas tecnológicos juveniles.
     - *Solución:* Workflow diario automatizado que corre todos los días a las 8:00 AM, recolecta nuevas convocatorias, evalúa su relevancia usando IA (Google Gemini), deduplica registros para evitar repetidos y envía un resumen formateado por correo.
     - *Stack:* n8n, Google Gemini API, Gmail, Daily Cron.
     - *Visual:* Usar la captura/imagen adjunta del Proyecto 2.

   - **Proyecto 3: Sistema de Gestión de Stock e Inventario (Espacio reservado)**
     - *Badge:* Próximamente
     - *Estilo de la tarjeta:* Mantener el mismo tamaño y grilla, pero con estética de "slot en desarrollo" (borde punteado sutil `border-dashed`, menor opacidad o ícono minimalista de caja/inventario en el espacio visual).
     - *Descripción breve:* Automatización de control de inventario, alertas de stock bajo y sincronización de movimientos en tiempo real.
     - *Estado del botón:* Deshabilitado con texto "En documentación" (o sin modal activo por ahora).

   - **Proyecto 4: Automatización para Agencia de Turismo (Espacio reservado)**
     - *Badge:* Próximamente
     - *Estilo de la tarjeta:* Misma estética de "slot en desarrollo" que el Proyecto 3 (borde punteado sutil e ícono minimalista de viaje/mapa).
     - *Descripción breve:* Flujo inteligente para gestión de consultas de paquetes, armado de presupuestos rápidos y seguimiento automatizado de reservas.
     - *Estado del botón:* Deshabilitado con texto "En documentación".

4. **Sección de Stack Tecnológico:**
   Grilla limpia con íconos agrupados en: *Automatización & IA* (n8n, Make, Google Apps Script, Gemini API), *Desarrollo Web* (React, TypeScript, HTML5, CSS3, Tailwind) y *Datos* (SQL / MySQL, Google Sheets).
5. **Sección de Contacto / Footer:**
   Llamado a la acción claro con formulario de contacto (Nombre, Email, ¿Qué proceso querés automatizar?) con validación visual y estado de envío simulado, además de enlaces a redes y correo.

### 3. Requisitos Técnicos
- Usá **componentes modulares** en React + TypeScript y definí los proyectos en un array de datos (`projects.ts`) para que luego sea súper fácil cambiar `status: 'upcoming'` a `'published'` y agregar las imágenes de Stock y Turismo en dos líneas de código.
- Micro-interacciones suaves al pasar el mouse por las tarjetas activas (elevación sutil y brillo en el borde).

Las imágenes agregadas corresponden al proyecto 1 y 2

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://matiz-intelligent-systems.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/0f928825-1deb-4282-88ba-39a00f20c712).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
