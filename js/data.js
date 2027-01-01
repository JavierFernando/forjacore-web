// Datos de módulos y simulador omnicanal de ForjaCore
window.FORJACORE_DATA = (function () {
  // Automation Modules Data & Tabs
  const modulesData = {
    agendas: {
      badge: 'Módulo activo: Agendas Automáticas',
      desc: 'El cliente escribe pidiendo turno, la IA consulta disponibilidad real, confirma la cita y actualiza tu calendario automáticamente.',
      tags: ['Sincronización de agenda', 'Recordatorios anti-ausencias', 'Reprogramación 24/7']
    },
    catalogos: {
      badge: 'Módulo activo: Subida de Catálogos',
      desc: 'Sube tu catálogo en segundos; ForjaCore entiende precios, stock y variantes para responder dudas y armar pedidos en el chat.',
      tags: ['Lectura de PDF / Excel', 'Recomendación con IA', 'Envío de links de pago']
    },
    flujos: {
      badge: 'Módulo activo: Flujos Conectados',
      desc: 'Cada interacción dispara reglas en tu núcleo central: etiqueta leads en el CRM, asigna asesores o genera alertas automáticas.',
      tags: ['Webhooks y APIs', 'Etiquetado inteligente', 'Escalamiento a humanos']
    },
    remarketing: {
      badge: 'Módulo activo: Remarketing Automático',
      desc: 'Detecta clientes que preguntaron y no cerraron, y dispara mensajes de seguimiento en el momento justo para recuperar ventas.',
      tags: ['Seguimiento inteligente', 'Segmentación por interés', 'Reactivación 24/7']
    },
    estadisticas: {
      badge: 'Módulo activo: Estadísticas y Reportes',
      desc: 'Mide cuántos leads entran por WhatsApp, Instagram y Facebook, su nivel de interés y qué asesor o flujo convierte más.',
      tags: ['Embudo en tiempo real', 'Métricas por canal', 'Reportes exportables']
    }
  };

// Omnichannel Simulator
  const channelsData = {
    whatsapp: {
      contactName: 'Lucía Pérez',
      channelBadge: 'WA',
      channelBadgeClass: 'px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-emerald-500/20 text-emerald-400',
      interestPct: 85,
      interestLabel: '85% · Caliente',
      interestColor: 'text-emerald-300',
      barColor: 'bg-emerald-400',
      aiSummary: 'Resumen IA: Consulta disponibilidad de turno para mañana a la tarde.',
      botOn: true,
      steps: [
        {
          messages: [
            { from: 'client', text: 'Hola, ¿tienen turno disponible para mañana a la tarde?' },
            { from: 'bot', text: '¡Hola Lucía! Sí, mañana tenemos libre a las 15:30 y 17:00 hs. ¿Cuál te queda mejor?' }
          ]
        }
      ]
    },
    instagram: {
      contactName: 'Mateo Rojas',
      channelBadge: 'IG',
      channelBadgeClass: 'px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-pink-500/20 text-pink-400',
      interestPct: 45,
      interestLabel: '45% · Tibio',
      interestColor: 'text-amber-300',
      barColor: 'bg-amber-400',
      aiSummary: 'Resumen IA: Consultó por ForjaCRM desde una historia de Instagram.',
      botOn: true,
      steps: [
        {
          messages: [
            { from: 'client', text: 'Vi su historia de ForjaCRM, ¿qué incluye?' },
            { from: 'bot', text: 'Unifica WhatsApp, IG y FB, sincroniza tu catálogo y perfila cada lead 0–100%. ¿Cuántas propiedades manejan?' }
          ]
        }
      ]
    },
    facebook: {
      contactName: 'Sofía Gómez',
      channelBadge: 'FB',
      channelBadgeClass: 'px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-sky-500/20 text-sky-400',
      interestPct: 10,
      interestLabel: '10% · Inicial',
      interestColor: 'text-slate-300',
      barColor: 'bg-slate-400',
      aiSummary: 'Resumen IA: Consulta general por envíos al interior del país.',
      botOn: true,
      steps: [
        {
          messages: [
            { from: 'client', text: 'Hola, ¿hacen envíos al interior?' },
            { from: 'bot', text: '¡Sí! Despachamos a todo el país en 24/48 h hábiles. ¿A qué ciudad sería el envío?' }
          ]
        }
      ]
    }
  };

  const quickReplies = {
    turno: {
      clientText: 'Quiero confirmar el turno para las 17:00 hs.',
      botText: '¡Listo! Turno agendado para mañana 17:00 hs. Te enviamos recordatorio 2 h antes.',
      interestPct: 85,
      interestLabel: '85% · Caliente',
      interestColor: 'text-emerald-300',
      barColor: 'bg-emerald-400',
      aiSummary: 'Resumen IA: Turno confirmado para mañana 17:00 hs con recordatorio activo.',
      botOn: true
    },
    precio: {
      clientText: '¿Cuánto sale y cómo puedo pagar?',
      botText: 'Te paso las opciones disponibles y el link de pago directo para que elijas.',
      interestPct: 70,
      interestLabel: '70% · Decidiendo',
      interestColor: 'text-amber-300',
      barColor: 'bg-amber-400',
      aiSummary: 'Resumen IA: Solicitó precios y medios de pago; link enviado.',
      botOn: true
    },
    asesor: {
      clientText: 'Quiero hablar con una persona del equipo.',
      botText: '¡Claro! Ya notifiqué a un asesor con todo tu historial para que te atienda en breve.',
      interestPct: 90,
      interestLabel: '90% · Muy caliente',
      interestColor: 'text-emerald-300',
      barColor: 'bg-emerald-400',
      aiSummary: 'Resumen IA: Lead calificado pidiendo contacto directo con asesor.',
      botOn: true
    }
  };
  return {
    modulesData: modulesData,
    channelsData: channelsData,
    quickReplies: quickReplies
  };
})();
