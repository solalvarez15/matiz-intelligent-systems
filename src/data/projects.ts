import type { LucideIcon } from "lucide-react";
import { Map, Package } from "lucide-react";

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
  /** Descripción breve (se muestra en tarjetas "upcoming" o sin problema/solución). */
  description: string;
  problem?: string;
  solution?: string;
  stack: string[];
  image?: { src: string; alt: string; fit?: "cover" | "contain" };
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
    id: "stock",
    title: "Sistema de Gestión de Stock e Inventario",
    client: "Espacio reservado",
    status: "upcoming",
    badge: "Próximamente",
    badgeTone: "muted",
    description:
      "Automatización de control de inventario, alertas de stock bajo y sincronización de movimientos en tiempo real.",
    stack: [],
    icon: Package,
  },
  {
    id: "turismo",
    title: "Automatización para Agencia de Turismo",
    client: "Espacio reservado",
    status: "upcoming",
    badge: "Próximamente",
    badgeTone: "muted",
    description:
      "Flujo inteligente para gestión de consultas de paquetes, armado de presupuestos rápidos y seguimiento automatizado de reservas.",
    stack: [],
    icon: Map,
  },
];
