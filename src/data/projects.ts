import type { LucideIcon } from "lucide-react";

import gestionAlmacen from "@/assets/gestion-almacen.svg.asset.json";
import promarFormulario from "@/assets/promar-formulario.png.asset.json";
import promarPanel from "@/assets/promar-panel.png.asset.json";
import promarPlanilla from "@/assets/promar-planilla.png.asset.json";
import radarWorkflow from "@/assets/radar-workflow.jpeg.asset.json";
import reservasPanel from "@/assets/reservas-panel.jpeg.asset.json";

/**
 * Para publicar un proyecto "Próximamente":
 *   1. status: "upcoming"  ->  status: "published"
 *   2. agregá image: { src: miImagen.url, alt: "..." }
 * (y opcionalmente badge, problem, solution y caseStudy para el modal).
 */
export type ProjectStatus = "published" | "upcoming";
export type BadgeTone = "cyan" | "violet" | "muted";

export interface CaseStudy {
  challenge: string;
  architecture: string[];
  impact: string[];
}

export interface Project {
  id: string;
  title: string;
  client: string;
  status: ProjectStatus;
  badge: string;
  badgeTone: BadgeTone;
  /** Categoría del proyecto (opcional), se muestra sobre el título. */
  category?: string;
  /** Descripción breve (se muestra en tarjetas "upcoming" o sin problema/solución). */
  description: string;
  problem?: string;
  solution?: string;
  stack: string[];
  image?: { src: string; alt: string; fit?: "cover" | "contain" };
  /** Capturas extra que se muestran solo en el modal del caso. */
  gallery?: { src: string; alt: string }[];
  /** Ícono para el espacio visual mientras no haya imagen. */
  icon?: LucideIcon;
  caseStudy?: CaseStudy;
}

export const projects: Project[] = [
  {
    id: "reservas",
    title: "Sistema Inteligente de Reservas y Gestión de Consultas",
    client: "Girlia / Matiz",
    status: "published",
    badge: "En producción",
    badgeTone: "cyan",
    description:
      "Flujo automatizado de punta a punta para consultas, turnos y respuestas asistidas por IA.",
    problem:
      "Pérdida de tiempo gestionando turnos manualmente, enviando links y redactando respuestas repetitivas.",
    solution:
      "Flujo automatizado extremo a extremo que captura consultas, las clasifica por urgencia (ALTA, MEDIA, BAJA) con código de colores, genera eventos en Google Calendar con enlace de Google Meet automático al aprobarse y envía correos personalizados asistidos por IA.",
    stack: ["Google Sheets", "Google Apps Script", "Calendar API", "Gmail", "Gemini API"],
    image: {
      src: reservasPanel.url,
      alt: "Panel de comunicación y eventos con selección de canales y agenda en Calendar",
    },
    caseStudy: {
      challenge:
        "Cada consulta implicaba coordinar un turno a mano, copiar y pegar el link de la reunión y redactar una respuesta casi idéntica a la anterior. El tiempo se iba en tareas repetitivas y las consultas urgentes se mezclaban con el resto.",
      architecture: [
        "Las consultas entran por formulario y se registran automáticamente en Google Sheets.",
        "Apps Script clasifica cada consulta por urgencia (ALTA, MEDIA, BAJA) y la marca con código de colores.",
        "Al aprobar una consulta se crea el evento en Google Calendar con su enlace de Google Meet.",
        "Gemini redacta un correo personalizado que se envía por Gmail con todos los datos del turno.",
      ],
      impact: [
        "Los turnos se agendan sin intercambio manual de mensajes ni links.",
        "Las consultas urgentes quedan a la vista y se atienden primero.",
        "Respuestas consistentes y personalizadas sin redactarlas una por una.",
      ],
    },
  },
  {
    id: "radar",
    title: "Radar Automatizado de Convocatorias y Fondos",
    client: "Tecnoteca Rosario",
    status: "published",
    badge: "Automatizado 24/7",
    badgeTone: "violet",
    description:
      "Workflow diario que detecta, evalúa y resume oportunidades de financiamiento.",
    problem:
      "Monitoreo manual lento y disperso de oportunidades de financiamiento y programas tecnológicos juveniles.",
    solution:
      "Workflow diario automatizado que corre todos los días a las 8:00 AM, recolecta nuevas convocatorias, evalúa su relevancia usando IA (Google Gemini), deduplica registros para evitar repetidos y envía un resumen formateado por correo.",
    stack: ["n8n", "Google Gemini API", "Gmail", "Daily Cron"],
    image: {
      src: radarWorkflow.url,
      alt: "Workflow en n8n: disparador programado, pedido HTTP, agente de IA con Gemini, filtro, deduplicación y envío de correo",
      // La captura es muy apaisada: "contain" muestra el flujo completo sin cortar nodos.
      fit: "contain",
    },
    caseStudy: {
      challenge:
        "Las convocatorias y fondos estaban repartidos en muchos sitios distintos. Revisarlos a mano todos los días era lento, y era fácil enterarse tarde de una oportunidad o ver la misma varias veces.",
      architecture: [
        "Un disparador programado inicia el flujo todos los días a las 8:00 AM.",
        "Un paso de código y pedidos HTTP recolectan las convocatorias nuevas de cada fuente.",
        "Un agente de IA con Google Gemini evalúa la relevancia de cada convocatoria.",
        "Se filtran las relevantes, se eliminan duplicados y se envía un resumen formateado por Gmail.",
      ],
      impact: [
        "El equipo recibe cada mañana un único resumen con lo que vale la pena mirar.",
        "Sin convocatorias repetidas ni ruido de oportunidades irrelevantes.",
        "El monitoreo corre solo, todos los días, sin intervención manual.",
      ],
    },
  },
  {
    id: "turismo",
    title: "Sistema de Gestión y Seguimiento de Consultas Turísticas",
    client: "Promar Viajes y Turismo",
    status: "published",
    badge: "En producción",
    badgeTone: "cyan",
    category: "Automatización Comercial",
    description:
      "Carga centralizada de consultas, seguimiento por vendedor y tablero gerencial para una agencia de viajes.",
    problem:
      "Nula digitalización en la carga de consultas de futuros pasajeros y dispersión de datos provocada por distintas metodologías de trabajo entre vendedores, generando olvidos en el seguimiento.",
    solution:
      "Sistema integral que centraliza la carga mediante formulario Tally, vuelca los datos en una planilla matriz de Google Sheets sincronizada automáticamente con planillas individuales privadas por vendedor (permitiendo reasignaciones). Al cambiar el estado de la consulta (\"Pendiente\", \"En atención\", \"Presupuesto enviado\", \"Reserva Concretada\", etc.), se distribuye automáticamente en su pestaña correspondiente. Además, dispara recordatorios automáticos por Gmail a las 48 horas hábiles (8:00 AM) con opción de agendar en Google Calendar e incluye un Dashboard visual interactivo con métricas de conversión, destinos más consultados y alertas de vencimiento.",
    stack: [
      "Tally",
      "Google Sheets",
      "Google Apps Script",
      "Gmail API",
      "Google Calendar API",
      "Dashboard Web",
    ],
    image: {
      src: promarPanel.url,
      alt: "Panel de gestión de consultas de Promar con consultas totales, reservas concretadas, conversión, vencidas y estados por color",
    },
    gallery: [
      {
        src: promarFormulario.url,
        alt: "Formulario de carga de consultas con selección de vendedor",
      },
      {
        src: promarPlanilla.url,
        alt: "Planilla matriz en Google Sheets con pestañas por estado y selector de estado con colores",
      },
    ],
    caseStudy: {
      challenge:
        "Unificar el proceso comercial de una agencia de viajes preservando la atención humana personalizada, pero eliminando la pérdida de registros y la falta de visibilidad gerencial sobre el rendimiento de cada vendedor.",
      architecture: [
        "Entrada de datos vía Tally.",
        "Planilla matriz central (8 pestañas por estado).",
        "Sincronización y permisos aislados por vendedor vía Google Apps Script.",
        "Triggers de tiempo (48 hs hábiles) para alertas en Gmail y Google Calendar.",
        "Dashboard de control gerencial.",
      ],
      impact: [
        "Centralización total de la cartera de consultas.",
        "Trazabilidad completa por vendedor.",
        "Eliminación de seguimientos olvidados gracias a alertas automáticas.",
        "Visibilidad en tiempo real de la tasa de conversión y destinos demandados.",
      ],
    },
  },
  {
    id: "gestion-integral",
    title: "Sistema Web de Gestión Integral — Punto de Venta, Stock y Finanzas",
    client: "Volver a Nacer - Almacén Natural",
    status: "published",
    badge: "En producción",
    badgeTone: "cyan",
    category: "Web App a Medida",
    description:
      "Aplicación web de punto de venta, stock y finanzas sobre Google Sheets, con modo sin conexión.",
    problem:
      "Necesidad de controlar ventas con pagos mixtos, descuentos por volumen/granel, stock, cierres de caja, gastos y cuenta corriente de proveedores desde computadora o celular, sin pagar licencias mensuales de software y con un plan de contingencia ante cortes de internet.",
    solution:
      "Aplicación web completa construida sobre Google Sheets y Apps Script con acceso por roles (vista libre para ventas/cierre de caja y acceso protegido por PIN para dueñas en Stock, Gastos y Resumen). Incluye punto de venta (POS) con descuentos automáticos para productos a granel, cálculo de recargos/comisiones por medio de pago, cierre de caja diario con resumen listo para WhatsApp, control de stock con márgenes sugeridos, cuenta corriente de proveedores (boletas y pagos parciales), panel financiero mensual con matriz de rentabilidad de productos (Estrellas, Caballos de batalla, Rompecabezas, Perros), exportación a PDF y un módulo offline (Ventas_sin_internet.html) para seguir cobrando sin conexión y luego importar sin duplicados.",
    stack: [
      "Google Apps Script (Web App)",
      "HTML5",
      "CSS3",
      "JavaScript",
      "Google Sheets (Base de Datos)",
      "Exportación PDF",
      "Modo Offline",
    ],
    image: {
      // Ilustración provisoria: reemplazar por la captura real cuando esté.
      src: gestionAlmacen.url,
      alt: "Ilustración del sistema: pestañas Venta, Cierre, Stock, Gastos y prov. y Resumen, estado de caja y resultado económico frente a financiero",
    },
    caseStudy: {
      challenge:
        "Reemplazar planillas manuales complejas por una herramienta ágil, segura y de costo mensual cero que funcione tanto en el mostrador del local como en el celular de las dueñas, evitando errores en el cálculo de pagos mixtos y asegurando continuidad operativa sin internet.",
      architecture: [
        "Frontend web responsivo con autenticación por PIN (bloqueo temporal tras 5 intentos fallidos).",
        "Backend en Google Apps Script con validaciones de integridad y anulaciones auditables (sin borrado físico de filas).",
        "Base de datos estructurada en Google Sheets.",
        "Archivo HTML local autónomo para contingencia offline.",
      ],
      impact: [
        "Cero costo mensual de mantenimiento.",
        "Trazabilidad total de cada venta y movimiento de stock.",
        "Diferenciación clara entre resultado económico y financiero.",
        "Reducción drástica del tiempo de cierre de caja diario.",
      ],
    },
  },
];
