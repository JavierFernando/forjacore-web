# Contexto Completo — ForjaCore Landing

- **Fecha (Argentina):** 1/1/2027, 09:42:16
- **Archivos:** 7

## Archivos incluidos

- `css/styles.css`
- `index.html`
- `js/app.js`
- `js/data.js`
- `privacidad.html`
- `README.md`
- `terminos.html`

## Código fuente

### `css/styles.css`

```css
:root {
  --bg-core: #111824;
  --bg-surface: #162030;
  --cyan-glow: #00d4ff;
  --amber-glow: #ff9900;
}
body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  background-color: var(--bg-core);
  color: #f8fafc;
  overflow-x: hidden;
}
.grid-bg {
  background-image:
    linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 48px 48px;
}
.text-gradient-forja {
  background: linear-gradient(90deg, #00e5ff 0%, #38bdf8 38%, #f39531 50%, #ff9900 68%, #fbbf24 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
.logo-text-forja {
  background: linear-gradient(90deg, #00e5ff 0%, #22d3ee 42%, #7dd3fc 52%, #fdba74 62%, #fbbf24 78%, #f59e0b 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
.btn-forja {
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, #00d4ff 0%, #0284c7 48%, #ff8c00 100%);
  background-size: 200% 200%;
  transition: all 0.3s ease;
}
.btn-forja::after {
  content: "";
  position: absolute;
  top: -50%;
  left: -75%;
  width: 50%;
  height: 200%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.28), transparent);
  transform: rotate(25deg);
  animation: btnShimmer 4.5s infinite ease-in-out;
  pointer-events: none;
}
@keyframes btnShimmer {
  0%, 70% { left: -75%; }
  100% { left: 135%; }
}
.btn-forja:hover {
  background-position: 100% 50%;
  box-shadow: 0 0 28px rgba(34, 211, 238, 0.35), 0 0 18px rgba(245, 158, 11, 0.25);
  transform: translateY(-1px);
}
.glass-card {
  background: rgba(22, 32, 48, 0.72);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.08);
}
.image-blend {
  -webkit-mask-image: radial-gradient(ellipse 98% 96% at 50% 50%, #000 84%, transparent 100%);
  mask-image: radial-gradient(ellipse 98% 96% at 50% 50%, #000 84%, transparent 100%);
}
.vivid-img {
  filter: saturate(1.34) contrast(1.08) brightness(1.07);
  transition: transform 0.5s ease, filter 0.5s ease;
}
.vivid-frame:hover .vivid-img {
  filter: saturate(1.48) contrast(1.1) brightness(1.12);
  transform: scale(1.015);
}
.vivid-frame {
  box-shadow: 0 0 42px rgba(0, 212, 255, 0.2), 0 0 28px rgba(255, 153, 0, 0.14);
  border: 1px solid rgba(56, 189, 248, 0.25);
}
.tab-active {
  background: linear-gradient(135deg, rgba(34, 211, 238, 0.14), rgba(245, 158, 11, 0.12));
  border-color: rgba(34, 211, 238, 0.5);
  box-shadow: 0 0 24px rgba(34, 211, 238, 0.12);
}
@keyframes floatSlow {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
}
.animate-float {
  animation: floatSlow 6s ease-in-out infinite;
}
:focus-visible {
  outline: 2px solid #22d3ee;
  outline-offset: 2px;
}
@keyframes typingBounce {
  0%, 80%, 100% { transform: translateY(0); opacity: 0.4; }
  40% { transform: translateY(-4px); opacity: 1; }
}
.reveal {
  opacity: 0;
  transform: translateY(45px);
  transition: opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1), transform 0.75s cubic-bezier(0.16, 1, 0.3, 1);
}
.reveal.is-visible {
  opacity: 1;
  transform: translateY(0);
}
.card-glow {
  position: relative;
  overflow: hidden;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}
.card-glow:hover {
  transform: translateY(-6px);
  box-shadow: 0 16px 38px rgba(0, 212, 255, 0.25);
}
.card-glow::before {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(34, 211, 238, 0.28), transparent 60%);
  opacity: 0;
  transition: opacity 0.25s ease;
  pointer-events: none;
}
.card-glow:hover::before {
  opacity: 1;
}
@keyframes auroraPulse {
  0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.8; }
  50% { transform: translate(24px, -18px) scale(1.12); opacity: 1; }
}
#hero > .pointer-events-none {
  animation: auroraPulse 9s ease-in-out infinite;
}
#hero > .pointer-events-none:nth-child(2) {
  animation-delay: -4.5s;
}

section + section {
  position: relative;
}
section + section::before {
  content: "";
  position: absolute;
  top: 0;
  left: 10%;
  right: 10%;
  height: 1px;
  background: linear-gradient(90deg, transparent 0%, rgba(34, 211, 238, 0.45) 35%, rgba(251, 191, 36, 0.45) 65%, transparent 100%);
  pointer-events: none;
  z-index: 20;
}
@media (prefers-reduced-motion: reduce) {
  .reveal {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
  }
  .card-glow:hover {
    transform: none !important;
  }
  html { scroll-behavior: auto; }
  .animate-float,
  .animate-pulse,
  .typing-dot,
  .btn-forja::after,
  #hero > .pointer-events-none {
    animation: none !important;
  }
  .btn-forja,
  .vivid-img,
  .vivid-frame:hover .vivid-img {
    transition: none !important;
    transform: none !important;
  }
  /* Scrollbars oscuras y sutiles */
* {
  scrollbar-width: thin;
  scrollbar-color: rgba(34, 211, 238, 0.35) transparent;
}
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: rgba(34, 211, 238, 0.3);
  border-radius: 9999px;
}
::-webkit-scrollbar-thumb:hover {
  background: rgba(34, 211, 238, 0.55);
}
}
```

### `index.html`

```html
<!DOCTYPE html>
<html lang="es-AR" class="scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>ForjaCore — TurisDigital y ForjaCRM</title>
  <meta name="description" content="Creamos sistemas simples con Inteligencia Artificial: TurisDigital (entradas QR y reservas para turismo) y ForjaCRM (todos tus chats y clientes en un solo lugar)." />
  <meta property="og:title" content="ForjaCore — TurisDigital y ForjaCRM" />
  <meta property="og:description" content="Vendé más y respondé más rápido 24/7 con TurisDigital (turismo y excursiones) y ForjaCRM (atención y ventas con IA para cualquier rubro)." />
  <meta property="og:type" content="website" />
  <meta name="robots" content="index, follow" />
  <meta name="theme-color" content="#111824" />
  <link rel="icon" type="image/jpeg" href="assets/images/emblema.jpg" />
  <meta property="og:locale" content="es_AR" />
  <meta property="og:site_name" content="ForjaCore" />
  <meta name="twitter:card" content="summary_large_image" />
  <script src="https://cdn.tailwindcss.com/3.4.17"></script>
  <script src="https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="css/styles.css" />
</head>
<body class="antialiased selection:bg-cyan-500/30 selection:text-cyan-200">

  <div id="scroll-progress" class="fixed top-0 left-0 h-[3px] w-0 z-[60] bg-gradient-to-r from-cyan-400 via-sky-400 to-amber-400 pointer-events-none"></div>

  <!-- Navbar -->
  <header class="fixed top-0 inset-x-0 z-50 border-b border-white/10 bg-[#111824]/80 backdrop-blur-xl">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
      <a href="#hero" class="flex items-center shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">
        <img
          src="assets/images/logo.jpg"
          alt="ForjaCore Logo"
          class="h-9 sm:h-10 w-auto object-contain rounded brightness-110 saturate-125"
        />
      </a>

      <nav id="desktop-nav" class="hidden md:flex items-center gap-3.5 lg:gap-5 text-xs lg:text-sm font-medium text-slate-300">
        <a href="#hero" class="nav-link text-cyan-300 hover:text-cyan-300 transition-colors">Inicio</a>
        <a href="#automatizacion" class="nav-link hover:text-cyan-300 transition-colors">Qué hace</a>
        <a href="#omnicanal" class="nav-link hover:text-cyan-300 transition-colors">Simulador IA</a>
        <a href="#productos" class="nav-link hover:text-cyan-300 transition-colors">Productos</a>
        <a href="#como-funciona" class="nav-link hover:text-cyan-300 transition-colors">Cómo funciona</a>
        <a href="#precios" class="nav-link hover:text-cyan-300 transition-colors">Planes</a>
        <a href="#faq" class="nav-link hover:text-cyan-300 transition-colors">Dudas</a>
      </nav>

      <div class="flex items-center gap-3">
        <button
          type="button"
          data-open-demo="true"
          class="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white btn-forja"
        >
          <span>Consultar ahora</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </button>
        <button
          id="mobile-menu-btn"
          type="button"
          aria-label="Abrir menú"
          aria-expanded="false"
          class="md:hidden p-2 rounded-lg border border-white/10 text-slate-300 hover:text-white hover:bg-white/5"
        >
          <i data-lucide="menu" class="w-5 h-5"></i>
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div id="mobile-menu" class="hidden md:hidden border-t border-white/10 bg-[#111824]/95 px-4 py-4 space-y-3">
      <a href="#hero" class="block text-sm font-medium text-slate-200 hover:text-cyan-300 py-1.5 mobile-nav-link">Inicio</a>
      <a href="#automatizacion" class="block text-sm font-medium text-slate-200 hover:text-cyan-300 py-1.5 mobile-nav-link">Qué hace</a>
      <a href="#omnicanal" class="block text-sm font-medium text-slate-200 hover:text-cyan-300 py-1.5 mobile-nav-link">Simulador IA</a>
      <a href="#productos" class="block text-sm font-medium text-slate-200 hover:text-cyan-300 py-1.5 mobile-nav-link">Productos</a>
      <a href="#como-funciona" class="block text-sm font-medium text-slate-200 hover:text-cyan-300 py-1.5 mobile-nav-link">Cómo funciona</a>
      <a href="#precios" class="block text-sm font-medium text-slate-200 hover:text-cyan-300 py-1.5 mobile-nav-link">Planes</a>
      <a href="#faq" class="block text-sm font-medium text-slate-200 hover:text-cyan-300 py-1.5 mobile-nav-link">Dudas</a>
      <button type="button" data-open-demo="true" class="w-full text-left text-sm font-semibold text-amber-300 hover:text-amber-200 py-1.5 mobile-nav-link">Consultar ahora →</button>
    </div>
  </header>

  <!-- 1) Hero Section -->
  <section id="hero" class="relative pt-28 pb-20 lg:pt-36 lg:pb-28 grid-bg overflow-hidden">
    <div class="absolute -top-24 -left-24 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none"></div>
    <div class="absolute top-1/3 -right-24 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div class="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        <div class="lg:col-span-5 space-y-6">
          <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 text-xs font-semibold tracking-wide uppercase">
            <span class="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            Tecnología simple para tu negocio
          </div>

          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-white">
            Respondé y vendé <span class="text-gradient-forja">las 24 horas</span>
          </h1>

          <p class="text-base sm:text-lg text-slate-300 leading-relaxed">
            Creamos dos herramientas fáciles de usar: <strong class="text-white">TurisDigital</strong> para vender entradas y reservas de turismo, y <strong class="text-white">ForjaCRM</strong> para responder y ordenar tus consultas en un solo lugar.
          </p>

          <div class="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#productos"
              class="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-white btn-forja"
            >
              <span>Ver productos</span>
              <i data-lucide="arrow-down" class="w-4 h-4"></i>
            </a>
            <button
              type="button"
              data-open-demo="true"
              class="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-slate-200 border border-white/15 bg-white/5 hover:bg-white/10 transition-colors"
            >
              <span>Consultar ahora</span>
              <i data-lucide="sparkles" class="w-4 h-4"></i>
            </button>
          </div>

          <div class="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
            <div>
              <p class="text-xl sm:text-2xl font-bold text-white" data-count="24" data-suffix="/7">24/7</p>
              <p class="text-xs text-slate-400">Siempre activo</p>
            </div>
            <div>
              <p class="text-xl sm:text-2xl font-bold text-cyan-300" data-count="3" data-suffix="x">3x</p>
              <p class="text-xs text-slate-400">Más velocidad</p>
            </div>
            <div>
              <p class="text-xl sm:text-2xl font-bold text-amber-400" data-count="100" data-suffix="%">100%</p>
              <p class="text-xs text-slate-400">Todo ordenado</p>
            </div>
          </div>
        </div>

        <div class="lg:col-span-7">
          <div class="relative rounded-2xl p-2 glass-card vivid-frame">
            <video
              src="assets/images/hero-panel.mp4"
              poster="assets/images/hero-panel.jpg"
              autoplay
              loop
              muted
              playsinline
              class="w-full h-auto rounded-xl object-cover image-blend vivid-img"
            ></video>
            <div class="mt-3 px-3 pb-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
              <span class="inline-flex items-center gap-1.5 text-cyan-300 font-medium">
                <i data-lucide="zap" class="w-3.5 h-3.5"></i> Todo conectado en un solo panel
              </span>
              <span>Mensajes, ventas y reportes al instante</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 2) Sectores -->
  <section id="social-proof" class="py-10 border-t border-white/10 bg-[#0d141f]">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
      <p class="text-xs font-semibold uppercase tracking-widest text-slate-400">
        Pensado para negocios que reciben consultas todos los días
      </p>
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 items-center text-xs font-semibold text-slate-300">
        <div class="h-12 rounded-xl border border-white/10 bg-white/[0.03] flex items-center justify-center gap-2">
          <i data-lucide="compass" class="w-4 h-4 text-cyan-300"></i>
          <span>Turismo y Excursiones</span>
        </div>
        <div class="h-12 rounded-xl border border-white/10 bg-white/[0.03] flex items-center justify-center gap-2">
          <i data-lucide="ticket" class="w-4 h-4 text-cyan-300"></i>
          <span>Parques y Paseos</span>
        </div>
        <div class="h-12 rounded-xl border border-white/10 bg-white/[0.03] flex items-center justify-center gap-2">
          <i data-lucide="building-2" class="w-4 h-4 text-amber-300"></i>
          <span>Multi-rubro y PyMEs</span>
        </div>
        <div class="h-12 rounded-xl border border-white/10 bg-white/[0.03] flex items-center justify-center gap-2">
          <i data-lucide="wallet" class="w-4 h-4 text-emerald-400"></i>
          <span>Cobro directo</span>
        </div>
        <div class="col-span-2 sm:col-span-1 h-12 rounded-xl border border-white/10 bg-white/[0.03] flex items-center justify-center gap-2">
          <i data-lucide="smartphone" class="w-4 h-4 text-sky-400"></i>
          <span>Celular y compu</span>
        </div>
      </div>
    </div>
  </section>

  <!-- 3) Problema & Solución -->
  <section id="problema-solucion" class="py-20 lg:py-24 border-t border-white/10 bg-[#111824]">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="max-w-3xl mx-auto text-center space-y-3 mb-12">
        <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 text-xs font-semibold uppercase tracking-wider">
          Antes y después
        </span>
        <h2 class="text-3xl sm:text-4xl font-bold text-white">
          Dejá de perder ventas por <span class="text-gradient-forja">hacer todo a mano</span>
        </h2>
      </div>

      <div class="grid md:grid-cols-2 gap-6">
        <div class="rounded-2xl p-6 sm:p-8 border border-rose-500/25 bg-rose-950/10 space-y-4">
          <div class="flex items-center gap-2.5 text-rose-300 font-bold text-lg">
            <i data-lucide="x-circle" class="w-5 h-5"></i>
            <span>Hoy sin sistema</span>
          </div>
          <ul class="space-y-3 text-sm text-slate-300">
            <li class="flex items-start gap-2.5">
              <i data-lucide="minus" class="w-4 h-4 text-rose-400 shrink-0 mt-0.5"></i>
              <span>Mensajes sin contestar a la noche o fines de semana.</span>
            </li>
            <li class="flex items-start gap-2.5">
              <i data-lucide="minus" class="w-4 h-4 text-rose-400 shrink-0 mt-0.5"></i>
              <span>Reservas, cupos y pagos revisados a mano.</span>
            </li>
            <li class="flex items-start gap-2.5">
              <i data-lucide="minus" class="w-4 h-4 text-rose-400 shrink-0 mt-0.5"></i>
              <span>Chats repartidos en distintas redes sin seguimiento.</span>
            </li>
            <li class="flex items-start gap-2.5">
              <i data-lucide="minus" class="w-4 h-4 text-rose-400 shrink-0 mt-0.5"></i>
              <span>Precios y disponibilidad desactualizados.</span>
            </li>
          </ul>
        </div>

        <div class="rounded-2xl p-6 sm:p-8 glass-card border border-cyan-400/30 space-y-4">
          <div class="flex items-center gap-2.5 text-cyan-300 font-bold text-lg">
            <i data-lucide="check-circle-2" class="w-5 h-5"></i>
            <span>Con ForjaCore</span>
          </div>
          <ul class="space-y-3 text-sm text-slate-200">
            <li class="flex items-start gap-2.5">
              <i data-lucide="check" class="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"></i>
              <span>Respuestas automáticas 24/7 por texto y audio.</span>
            </li>
            <li class="flex items-start gap-2.5">
              <i data-lucide="check" class="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"></i>
              <span>Entradas QR, cupos al día y cobros confirmados al instante.</span>
            </li>
            <li class="flex items-start gap-2.5">
              <i data-lucide="check" class="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"></i>
              <span>Todos tus mensajes juntos en una sola pantalla.</span>
            </li>
            <li class="flex items-start gap-2.5">
              <i data-lucide="check" class="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"></i>
              <span>Información siempre al día y resúmenes claros.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <!-- 4) Qué hace (Módulos interactivos) -->
  <section id="automatizacion" class="py-20 lg:py-28 relative border-t border-white/10 bg-[#0e1520]">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="max-w-3xl mx-auto text-center space-y-4 mb-14">
        <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 text-xs font-semibold uppercase tracking-wider">
          Qué hace por vos
        </span>
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
          Tocá cada opción y mirá cómo te <span class="text-gradient-forja">ahorra tiempo</span>
        </h2>
        <p class="text-slate-300 text-base sm:text-lg">
          Sin complicaciones ni pasos raros: todo funciona en un mismo lugar.
        </p>
      </div>

      <div class="grid lg:grid-cols-12 gap-10 items-center">
        <div class="lg:col-span-7 order-2 lg:order-1">
          <div class="relative rounded-2xl overflow-hidden glass-card vivid-frame p-2">
            <video
              src="assets/images/nucleo-central.mp4"
              poster="assets/images/nucleo-central.jpg"
              autoplay
              loop
              muted
              playsinline
              class="w-full h-auto rounded-xl object-cover image-blend vivid-img"
            ></video>
          </div>
        </div>

        <div class="lg:col-span-5 order-1 lg:order-2 space-y-4">
          <div class="space-y-3" id="automation-tabs" role="tablist" aria-label="Funciones principales">
            <button
              type="button"
              role="tab"
              aria-selected="true"
              aria-controls="module-preview"
              data-module="agendas"
              class="module-tab w-full text-left p-4 rounded-xl border border-white/10 glass-card transition-all tab-active"
            >
              <div class="flex items-start gap-3.5">
                <div class="p-2.5 rounded-lg bg-cyan-500/15 text-cyan-300 shrink-0">
                  <i data-lucide="calendar-check-2" class="w-5 h-5"></i>
                </div>
                <div>
                  <h3 class="font-semibold text-white text-base">Reservas y Agendas</h3>
                  <p class="text-sm text-slate-400 mt-1">Organiza horarios, cupos y turnos sin anotar nada a mano.</p>
                </div>
              </div>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected="false"
              aria-controls="module-preview"
              data-module="catalogos"
              class="module-tab w-full text-left p-4 rounded-xl border border-white/10 glass-card transition-all hover:border-white/25"
            >
              <div class="flex items-start gap-3.5">
                <div class="p-2.5 rounded-lg bg-amber-500/15 text-amber-300 shrink-0">
                  <i data-lucide="package-search" class="w-5 h-5"></i>
                </div>
                <div>
                  <h3 class="font-semibold text-white text-base">Tus Precios y Catálogo</h3>
                  <p class="text-sm text-slate-400 mt-1">Responde con tus valores, fotos y disponibilidad real.</p>
                </div>
              </div>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected="false"
              aria-controls="module-preview"
              data-module="flujos"
              class="module-tab w-full text-left p-4 rounded-xl border border-white/10 glass-card transition-all hover:border-white/25"
            >
              <div class="flex items-start gap-3.5">
                <div class="p-2.5 rounded-lg bg-sky-500/15 text-sky-300 shrink-0">
                  <i data-lucide="git-branch" class="w-5 h-5"></i>
                </div>
                <div>
                  <h3 class="font-semibold text-white text-base">Todo Conectado</h3>
                  <p class="text-sm text-slate-400 mt-1">Avisa a tu equipo y ordena cada venta automáticamente.</p>
                </div>
              </div>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected="false"
              aria-controls="module-preview"
              data-module="remarketing"
              class="module-tab w-full text-left p-4 rounded-xl border border-white/10 glass-card transition-all hover:border-white/25"
            >
              <div class="flex items-start gap-3.5">
                <div class="p-2.5 rounded-lg bg-emerald-500/15 text-emerald-300 shrink-0">
                  <i data-lucide="repeat" class="w-5 h-5"></i>
                </div>
                <div>
                  <h3 class="font-semibold text-white text-base">Seguimiento Automático</h3>
                  <p class="text-sm text-slate-400 mt-1">Recupera personas que preguntaron y todavía no decidieron.</p>
                </div>
              </div>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected="false"
              aria-controls="module-preview"
              data-module="estadisticas"
              class="module-tab w-full text-left p-4 rounded-xl border border-white/10 glass-card transition-all hover:border-white/25"
            >
              <div class="flex items-start gap-3.5">
                <div class="p-2.5 rounded-lg bg-purple-500/15 text-purple-300 shrink-0">
                  <i data-lucide="bar-chart-3" class="w-5 h-5"></i>
                </div>
                <div>
                  <h3 class="font-semibold text-white text-base">Resúmenes Claros</h3>
                  <p class="text-sm text-slate-400 mt-1">Mirá cuántas consultas entraron y cuáles están listas para cerrar.</p>
                </div>
              </div>
            </button>
          </div>

          <div id="module-preview" class="p-5 rounded-xl border border-cyan-500/25 bg-[#121c2b] space-y-3">
            <div class="flex items-center justify-between">
              <span id="module-badge" class="text-xs font-semibold uppercase tracking-wider text-cyan-300">Módulo activo: Agendas</span>
              <span class="text-xs text-emerald-400 flex items-center gap-1">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> En línea
              </span>
            </div>
            <p id="module-description" class="text-sm text-slate-200 leading-relaxed">
              El cliente escribe pidiendo lugar o turno, el sistema revisa disponibilidad y organiza todo al instante.
            </p>
            <div class="flex flex-wrap gap-2 pt-1" id="module-tags">
              <span class="px-2.5 py-1 rounded-md bg-white/5 text-xs text-slate-300 border border-white/10">Cupos siempre al día</span>
              <span class="px-2.5 py-1 rounded-md bg-white/5 text-xs text-slate-300 border border-white/10">Menos trabajo manual</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 5) Simulador Omnicanal (Probalo acá mismo) -->
  <section id="omnicanal" class="py-20 lg:py-28 relative border-t border-white/10 grid-bg overflow-hidden">
    <div class="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <!-- Encabezado centrado -->
      <div class="max-w-3xl mx-auto text-center space-y-3 mb-12">
        <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider">
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          Probalo acá mismo
        </span>
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
          Todos tus mensajes, <span class="text-gradient-forja">en una sola pantalla</span>
        </h2>
        <p class="text-slate-300 text-base sm:text-lg leading-relaxed">
          Tocá cada conversación para ver cómo llegan WhatsApp, Instagram y Facebook juntos, con el interés de cada cliente y un resumen listo para leer.
        </p>
      </div>

      <div class="grid lg:grid-cols-12 gap-6 items-stretch">
        <!-- Ventana App CRM (8 columnas) -->
        <div class="lg:col-span-8 rounded-2xl glass-card border border-white/15 shadow-2xl shadow-cyan-500/5 overflow-hidden flex flex-col">
          <!-- Barra superior estilo SaaS -->
          <div class="px-4 py-3 bg-[#0a1019] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              <div class="flex items-center gap-1.5">
                <span class="w-2.5 h-2.5 rounded-full bg-rose-400/80"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-amber-400/80"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-400/80"></span>
              </div>
              <span class="text-xs font-semibold text-slate-300">ForjaCore · Bandeja Omnicanal</span>
            </div>
            <div class="flex items-center gap-2 text-[10px] font-semibold">
              <span class="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 inline-flex items-center gap-1">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> IA Activa 24/7
              </span>
              <span class="hidden sm:inline-flex px-2 py-0.5 rounded-full bg-white/5 text-slate-300 border border-white/10">3 canales</span>
            </div>
          </div>

          <!-- Cuerpo: Bandeja + Chat -->
          <div class="grid md:grid-cols-12 flex-1">
            <!-- Lista de conversaciones -->
            <div class="md:col-span-5 border-b md:border-b-0 md:border-r border-white/10 bg-[#0b121d]/90 p-3 space-y-2">
              <div class="flex items-center justify-between px-1 pb-1">
                <p class="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Chats activos
                </p>
                <span class="px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-300 text-[10px] font-bold">3</span>
              </div>

              <button
                type="button"
                data-channel="whatsapp"
                aria-selected="true"
                class="channel-btn w-full text-left p-2.5 rounded-xl border border-cyan-400/40 bg-cyan-500/10 transition-all flex items-start gap-2.5"
              >
                <div class="w-9 h-9 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-extrabold flex items-center justify-center shrink-0">
                  LP
                </div>
                <div class="flex-1 min-w-0">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-xs font-bold text-white truncate">Lucía Pérez</span>
                    <span class="px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shrink-0">85%</span>
                  </div>
                  <div class="flex items-center justify-between gap-2 mt-1">
                    <span class="inline-flex items-center gap-1 text-[11px] text-slate-400 truncate">
                      <span class="px-1 rounded text-[9px] font-bold bg-emerald-500/20 text-emerald-400">WA</span>
                      WhatsApp
                    </span>
                    <span class="text-[9px] font-bold text-cyan-300">● BOT ON</span>
                  </div>
                </div>
              </button>

              <button
                type="button"
                data-channel="instagram"
                aria-selected="false"
                class="channel-btn w-full text-left p-2.5 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all flex items-start gap-2.5"
              >
                <div class="w-9 h-9 rounded-full bg-pink-500/20 border border-pink-400/30 text-pink-300 text-xs font-extrabold flex items-center justify-center shrink-0">
                  MR
                </div>
                <div class="flex-1 min-w-0">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-xs font-bold text-white truncate">Mateo Rojas</span>
                    <span class="px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 shrink-0">45%</span>
                  </div>
                  <div class="flex items-center justify-between gap-2 mt-1">
                    <span class="inline-flex items-center gap-1 text-[11px] text-slate-400 truncate">
                      <span class="px-1 rounded text-[9px] font-bold bg-pink-500/20 text-pink-400">IG</span>
                      Instagram
                    </span>
                    <span class="text-[9px] font-bold text-cyan-300">● BOT ON</span>
                  </div>
                </div>
              </button>

              <button
                type="button"
                data-channel="facebook"
                aria-selected="false"
                class="channel-btn w-full text-left p-2.5 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all flex items-start gap-2.5"
              >
                <div class="w-9 h-9 rounded-full bg-sky-500/20 border border-sky-400/30 text-sky-300 text-xs font-extrabold flex items-center justify-center shrink-0">
                  SG
                </div>
                <div class="flex-1 min-w-0">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-xs font-bold text-white truncate">Sofía Gómez</span>
                    <span class="px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-slate-500/25 text-slate-300 border border-slate-400/30 shrink-0">10%</span>
                  </div>
                  <div class="flex items-center justify-between gap-2 mt-1">
                    <span class="inline-flex items-center gap-1 text-[11px] text-slate-400 truncate">
                      <span class="px-1 rounded text-[9px] font-bold bg-sky-500/20 text-sky-400">FB</span>
                      Facebook
                    </span>
                    <span class="text-[9px] font-bold text-cyan-300">● BOT ON</span>
                  </div>
                </div>
              </button>
            </div>

            <!-- Panel de conversación -->
            <div class="md:col-span-7 flex flex-col justify-between bg-[#0f1724]/80">
              <!-- Header del chat -->
              <div class="px-4 py-3 border-b border-white/10 flex items-center justify-between gap-2 bg-[#0d1420]/70">
                <div class="flex items-center gap-2 min-w-0">
                  <span id="crm-contact-name" class="text-sm font-bold text-white truncate">Lucía Pérez</span>
                  <span id="crm-channel-badge" class="px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-emerald-500/20 text-emerald-400">WA</span>
                </div>
                <span id="crm-bot-toggle" class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-400/30 shrink-0">
                  BOT ON
                </span>
              </div>

              <!-- Mensajes -->
              <div id="channel-chat-messages" class="p-4 space-y-2.5 min-h-[160px] max-h-[220px] overflow-y-auto"></div>

              <!-- Resumen IA + Botones rápidos -->
              <div class="p-3.5 border-t border-white/10 bg-[#0b121d]/90 space-y-3">
                <div class="p-3 rounded-xl bg-white/[0.03] border border-white/10 space-y-1.5">
                  <div class="flex items-center justify-between text-[11px]">
                    <span class="text-slate-400 font-semibold uppercase tracking-wider inline-flex items-center gap-1.5">
                      <i data-lucide="sparkles" class="w-3.5 h-3.5 text-cyan-300"></i>
                      Nivel de interés
                    </span>
                    <span id="crm-interest-text" class="font-bold text-emerald-300">85% · Caliente</span>
                  </div>
                  <div class="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                    <div id="crm-interest-bar" class="h-full rounded-full bg-emerald-400 transition-all duration-300" style="width: 85%"></div>
                  </div>
                  <p id="crm-ai-summary" class="text-[11px] text-slate-300 leading-snug pt-0.5">
                    Resumen IA: Consulta disponibilidad para mañana a la tarde.
                  </p>
                </div>

                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="flex flex-wrap items-center gap-1.5">
                    <button type="button" data-quick-prompt="turno" class="quick-prompt-btn px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-200 border border-cyan-400/30 transition-colors">
                      Agendar turno
                    </button>
                    <button type="button" data-quick-prompt="precio" class="quick-prompt-btn px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-amber-500/15 hover:bg-amber-500/25 text-amber-200 border border-amber-400/30 transition-colors">
                      Ver precio
                    </button>
                    <button type="button" data-quick-prompt="asesor" class="quick-prompt-btn px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-white/10 hover:bg-white/15 text-slate-200 border border-white/15 transition-colors">
                      Pedir asesor
                    </button>
                  </div>
                  <button id="channel-reset-btn" type="button" class="text-[11px] text-slate-400 hover:text-cyan-300 transition-colors px-2 py-1 rounded-lg hover:bg-white/5">
                    Reiniciar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Video lateral integrado (4 columnas) -->
        <div class="lg:col-span-4 rounded-2xl glass-card vivid-frame p-3 flex flex-col justify-between gap-3">
          <div class="rounded-xl overflow-hidden bg-[#0a1019] flex-1 flex items-center">
            <video
              src="assets/images/convergencia-omnicanal.mp4"
              poster="assets/images/convergencia-omnicanal.jpg"
              autoplay
              loop
              muted
              playsinline
              class="w-full h-full object-cover image-blend vivid-img"
            ></video>
          </div>
          <div class="px-1.5 pb-1 space-y-1">
            <p class="text-xs font-bold text-white inline-flex items-center gap-1.5">
              <i data-lucide="layers" class="w-3.5 h-3.5 text-cyan-300"></i>
              Todo centralizado en tiempo real
            </p>
            <p class="text-[11px] text-slate-400 leading-relaxed">
              Cada consulta entra sin perder el historial, sea de WhatsApp, Instagram o Facebook.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 6) Nuestros Productos -->
  <section id="productos" class="py-20 lg:py-28 relative border-t border-white/10 bg-[#0e1520]">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="max-w-3xl mx-auto text-center space-y-4 mb-14">
        <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider">
          Nuestros productos
        </span>
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
          Dos soluciones hechas para <span class="text-gradient-forja">trabajar más fácil</span>
        </h2>
        <p class="text-slate-300 text-base sm:text-lg">
          Elegí la que va con tu rubro y empezá a ahorrar tiempo desde el primer día.
        </p>
      </div>

      <div class="grid lg:grid-cols-2 gap-8 items-stretch">
        <!-- PRODUCTO 01: TurisDigital -->
        <article class="glass-card rounded-2xl p-7 sm:p-8 flex flex-col justify-between space-y-6 border border-cyan-400/25 hover:border-cyan-400/50 transition-all card-glow">
          <div class="space-y-5">
            <div class="flex items-start justify-between gap-4">
              <div class="flex items-center gap-3.5">
                <div class="w-12 h-12 rounded-xl bg-cyan-500/15 text-cyan-300 flex items-center justify-center shrink-0">
                  <i data-lucide="qr-code" class="w-6 h-6"></i>
                </div>
                <div>
                  <span class="text-[11px] font-semibold uppercase tracking-wider text-cyan-300">Turismo y Paseos</span>
                  <h3 class="text-2xl font-extrabold text-white">TurisDigital</h3>
                </div>
              </div>
              <span class="px-2.5 py-1 rounded-full text-[10px] font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-400/30 shrink-0">
                Entradas con QR
              </span>
            </div>

            <p class="text-sm sm:text-base text-slate-300 leading-relaxed">
              Vendé entradas y reservas con código QR desde el navegador. La plata entra directo a tu cuenta y los cupos se actualizan solos para que nunca vendas de más.
            </p>

            <ul class="space-y-2.5 text-sm text-slate-200">
              <li class="flex items-start gap-2.5">
                <i data-lucide="check-circle-2" class="w-4 h-4 text-cyan-300 shrink-0 mt-0.5"></i>
                <span><strong>Cobro directo y automático:</strong> recibís el pago en tus cuentas y el sistema lo confirma solo.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <i data-lucide="check-circle-2" class="w-4 h-4 text-cyan-300 shrink-0 mt-0.5"></i>
                <span><strong>Control rápido en puerta:</strong> escaneás la entrada QR con el celular y listo.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <i data-lucide="check-circle-2" class="w-4 h-4 text-cyan-300 shrink-0 mt-0.5"></i>
                <span><strong>Hoteles y vendedores:</strong> cada punto de venta tiene su propio QR y su comisión ordenada.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <i data-lucide="check-circle-2" class="w-4 h-4 text-cyan-300 shrink-0 mt-0.5"></i>
                <span><strong>WhatsApp que responde solo:</strong> contesta dudas, precios y disponibilidad por texto y audio.</span>
              </li>
            </ul>

            <p class="text-xs text-slate-400 pt-1">
              Ideal para excursiones, catamaranes, parques, karting y actividades recreativas.
            </p>
          </div>

          <button
            type="button"
            data-open-demo="true"
            data-demo-preset="TurisDigital"
            class="w-full py-3 rounded-xl text-sm font-bold text-white btn-forja inline-flex items-center justify-center gap-2"
          >
            <span>Consultar por TurisDigital</span>
            <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </button>
        </article>

        <!-- PRODUCTO 02: ForjaCRM -->
        <article class="glass-card rounded-2xl p-7 sm:p-8 flex flex-col justify-between space-y-6 border border-amber-400/25 hover:border-amber-400/50 transition-all card-glow">
          <div class="space-y-5">
            <div class="flex items-start justify-between gap-4">
              <div class="flex items-center gap-3.5">
                <div class="w-12 h-12 rounded-xl bg-amber-500/15 text-amber-300 flex items-center justify-center shrink-0">
                  <i data-lucide="building-2" class="w-6 h-6"></i>
                </div>
                <div>
                  <span class="text-[11px] font-semibold uppercase tracking-wider text-amber-300">Todos los rubros</span>
                  <h3 class="text-2xl font-extrabold text-white">ForjaCRM</h3>
                </div>
              </div>
              <span class="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30 shrink-0">
                Con tu marca
              </span>
            </div>

            <p class="text-sm sm:text-base text-slate-300 leading-relaxed">
              Respondé consultas de WhatsApp, Instagram y Facebook las 24 horas con tu catálogo, servicios o productos reales. Detecta quién está listo para comprar y ordena todo tu equipo.
            </p>

            <ul class="space-y-2.5 text-sm text-slate-200">
              <li class="flex items-start gap-2.5">
                <i data-lucide="check-circle-2" class="w-4 h-4 text-amber-300 shrink-0 mt-0.5"></i>
                <span><strong>Catálogo siempre al día:</strong> muestra fotos y precios reales sin inventar datos.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <i data-lucide="check-circle-2" class="w-4 h-4 text-amber-300 shrink-0 mt-0.5"></i>
                <span><strong>Te avisa quién quiere comprar:</strong> resume presupuesto, zona y nivel de interés de cada persona.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <i data-lucide="check-circle-2" class="w-4 h-4 text-amber-300 shrink-0 mt-0.5"></i>
                <span><strong>Seguimiento inteligente:</strong> prepara mensajes para retomar charlas y vos decidís si se envían.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <i data-lucide="check-circle-2" class="w-4 h-4 text-amber-300 shrink-0 mt-0.5"></i>
                <span><strong>Resumen diario automático:</strong> usalo desde el celu o la compu con tu logo y colores.</span>
              </li>
            </ul>

            <p class="text-xs text-slate-400 pt-1">
              Ideal para inmobiliarias, agencias, comercios y equipos de venta.
            </p>
          </div>

          <button
            type="button"
            data-open-demo="true"
            data-demo-preset="ForjaCRM"
            class="w-full py-3 rounded-xl text-sm font-bold text-white border border-amber-400/40 bg-amber-500/15 hover:bg-amber-500/25 transition-colors inline-flex items-center justify-center gap-2"
          >
            <span>Consultar por ForjaCRM</span>
            <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </button>
        </article>
      </div>
    </div>
  </section>

  <!-- 7) Calculadora de ahorro -->
  <section id="calculadora" class="py-20 lg:py-24 relative border-t border-white/10 bg-[#0b111b]">
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="glass-card vivid-frame rounded-2xl p-6 sm:p-10 space-y-8">
        <div class="text-center space-y-3 max-w-2xl mx-auto">
          <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider">
            Calculalo en segundos
          </span>
          <h2 class="text-2xl sm:text-4xl font-bold text-white">
            ¿Cuánto tiempo te ahorraría <span class="text-gradient-forja">ForjaCore</span>?
          </h2>
          <p class="text-sm sm:text-base text-slate-300">
            Mové las barras según tu día a día y mirá el resultado estimado por mes.
          </p>
        </div>

        <div class="grid md:grid-cols-2 gap-8 items-center">
          <div class="space-y-6">
            <div class="space-y-2">
              <div class="flex items-center justify-between text-sm">
                <label for="roi-messages" class="font-medium text-slate-200">Consultas por día</label>
                <span id="roi-messages-val" class="font-bold text-cyan-300">50 chats/día</span>
              </div>
              <input
                id="roi-messages"
                type="range"
                min="10"
                max="300"
                step="5"
                value="50"
                class="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            <div class="space-y-2">
              <div class="flex items-center justify-between text-sm">
                <label for="roi-minutes" class="font-medium text-slate-200">Minutos que te lleva cada respuesta</label>
                <span id="roi-minutes-val" class="font-bold text-amber-300">5 min</span>
              </div>
              <input
                id="roi-minutes"
                type="range"
                min="2"
                max="15"
                step="1"
                value="5"
                class="w-full accent-amber-400 cursor-pointer"
              />
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-1 gap-3">
            <div class="p-4 rounded-xl bg-[#0d141f] border border-cyan-400/25 flex items-center justify-between gap-4">
              <div>
                <p class="text-xs sm:text-sm font-semibold text-white">Horas que ahorrás al mes</p>
                <p class="text-[11px] text-slate-400">Automatizando las preguntas repetidas</p>
              </div>
              <span id="roi-hours" class="text-xl sm:text-2xl font-extrabold text-cyan-300 shrink-0">100 hs</span>
            </div>

            <div class="p-4 rounded-xl bg-[#0d141f] border border-white/10 flex items-center justify-between gap-4">
              <div>
                <p class="text-xs sm:text-sm font-semibold text-white">Consultas respondidas</p>
                <p class="text-[11px] text-slate-400">A toda hora, incluso feriados</p>
              </div>
              <span id="roi-chats" class="text-xl sm:text-2xl font-extrabold text-white shrink-0">1.500</span>
            </div>

            <div class="p-4 rounded-xl bg-[#0d141f] border border-amber-400/25 flex items-center justify-between gap-4">
              <div>
                <p class="text-xs sm:text-sm font-semibold text-white">Consultas nocturnas salvadas</p>
                <p class="text-[11px] text-slate-400">Gente que escribe tarde y hoy se pierde</p>
              </div>
              <span id="roi-leads" class="text-xl sm:text-2xl font-extrabold text-amber-300 shrink-0">+180 / mes</span>
            </div>
          </div>
        </div>

        <div class="text-center pt-2">
          <button
            type="button"
            data-open-demo="true"
            class="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white btn-forja"
          >
            <span>Quiero probarlo en mi negocio</span>
            <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </button>
        </div>
      </div>
    </div>
  </section>

  <!-- 8) Cómo funciona (separado por producto) -->
  <section id="como-funciona" class="py-20 lg:py-24 border-t border-white/10 bg-[#0e1520]">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="max-w-3xl mx-auto text-center space-y-3 mb-14">
        <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider">
          Cómo funciona
        </span>
        <h2 class="text-3xl sm:text-4xl font-bold text-white">
          Simple en <span class="text-gradient-forja">3 pasos</span>
        </h2>
        <p class="text-sm sm:text-base text-slate-400">
          Nosotros te acompañamos en todo el arranque para que no tengas que renegar con lo técnico.
        </p>
      </div>

      <div class="space-y-12">
        <!-- Flujo 1: TurisDigital -->
        <div class="space-y-5">
          <div class="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
            <span class="inline-flex w-fit items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 text-xs font-bold uppercase tracking-wider">
              <i data-lucide="ticket" class="w-3.5 h-3.5"></i>
              TurisDigital
            </span>
            <span class="text-sm text-slate-400">Excursiones, parques y actividades</span>
          </div>

          <div class="relative grid md:grid-cols-3 gap-6">
            <div class="hidden md:block absolute top-11 left-[16%] right-[16%] h-px bg-gradient-to-r from-cyan-400/40 via-amber-400/40 to-emerald-400/40 pointer-events-none"></div>

            <div class="relative z-10 glass-card rounded-2xl p-6 space-y-3 border border-cyan-500/20">
              <span class="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-cyan-500/15 text-cyan-300 font-extrabold text-sm">01</span>
              <h3 class="text-lg font-bold text-white">Cargás tus paseos</h3>
              <p class="text-sm text-slate-300 leading-relaxed">
                Definís precios, horarios y cantidad de lugares disponibles.
              </p>
            </div>

            <div class="relative z-10 glass-card rounded-2xl p-6 space-y-3 border border-cyan-500/20">
              <span class="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-amber-500/15 text-amber-300 font-extrabold text-sm">02</span>
              <h3 class="text-lg font-bold text-white">Conectás WhatsApp y cobros</h3>
              <p class="text-sm text-slate-300 leading-relaxed">
                La plata entra directo a tu cuenta sin esperar retenciones.
              </p>
            </div>

            <div class="relative z-10 glass-card rounded-2xl p-6 space-y-3 border border-cyan-500/20">
              <span class="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-emerald-500/15 text-emerald-300 font-extrabold text-sm">03</span>
              <h3 class="text-lg font-bold text-white">Vendés y escaneás QR</h3>
              <p class="text-sm text-slate-300 leading-relaxed">
                Se envía la entrada sola y tu equipo la valida desde el celu.
              </p>
            </div>
          </div>
        </div>

        <!-- Flujo 2: ForjaCRM -->
        <div class="space-y-5">
          <div class="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
            <span class="inline-flex w-fit items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
              <i data-lucide="building-2" class="w-3.5 h-3.5"></i>
              ForjaCRM
            </span>
            <span class="text-sm text-slate-400">Cualquier rubro y equipo comercial</span>
          </div>

          <div class="relative grid md:grid-cols-3 gap-6">
            <div class="hidden md:block absolute top-11 left-[16%] right-[16%] h-px bg-gradient-to-r from-amber-400/40 via-cyan-400/40 to-emerald-400/40 pointer-events-none"></div>

            <div class="relative z-10 glass-card rounded-2xl p-6 space-y-3 border border-amber-500/20">
              <span class="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-amber-500/15 text-amber-300 font-extrabold text-sm">01</span>
              <h3 class="text-lg font-bold text-white">Conectás tus redes</h3>
              <p class="text-sm text-slate-300 leading-relaxed">
                Juntamos WhatsApp, Instagram y Facebook con tu catálogo o servicios.
              </p>
            </div>

            <div class="relative z-10 glass-card rounded-2xl p-6 space-y-3 border border-amber-500/20">
              <span class="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-cyan-500/15 text-cyan-300 font-extrabold text-sm">02</span>
              <h3 class="text-lg font-bold text-white">Le ponemos tu marca</h3>
              <p class="text-sm text-slate-300 leading-relaxed">
                Configuramos tu logo, horarios y estilo de respuesta.
              </p>
            </div>

            <div class="relative z-10 glass-card rounded-2xl p-6 space-y-3 border border-amber-500/20">
              <span class="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-emerald-500/15 text-emerald-300 font-extrabold text-sm">03</span>
              <h3 class="text-lg font-bold text-white">Atiende y ordena ventas</h3>
              <p class="text-sm text-slate-300 leading-relaxed">
                Te marca los clientes con más interés para que cierres más rápido.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 9) Integraciones -->
  <section id="integraciones" class="py-20 lg:py-24 border-t border-white/10 grid-bg">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="max-w-3xl mx-auto text-center space-y-3 mb-12">
        <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 text-xs font-semibold uppercase tracking-wider">
          Integraciones
        </span>
        <h2 class="text-3xl sm:text-4xl font-bold text-white">
          Se conecta con lo que <span class="text-gradient-forja">ya usás</span>
        </h2>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <div class="glass-card rounded-xl p-4 text-center space-y-2 hover:border-emerald-400/40 transition-colors">
          <i data-lucide="message-circle" class="w-6 h-6 text-emerald-400 mx-auto"></i>
          <p class="text-xs font-semibold text-white">WhatsApp</p>
        </div>
        <div class="glass-card rounded-xl p-4 text-center space-y-2 hover:border-pink-400/40 transition-colors">
          <i data-lucide="instagram" class="w-6 h-6 text-pink-400 mx-auto"></i>
          <p class="text-xs font-semibold text-white">Instagram</p>
        </div>
        <div class="glass-card rounded-xl p-4 text-center space-y-2 hover:border-sky-400/40 transition-colors">
          <i data-lucide="facebook" class="w-6 h-6 text-sky-400 mx-auto"></i>
          <p class="text-xs font-semibold text-white">Facebook</p>
        </div>
        <div class="glass-card rounded-xl p-4 text-center space-y-2 hover:border-cyan-400/40 transition-colors">
          <i data-lucide="building-2" class="w-6 h-6 text-cyan-300 mx-auto"></i>
          <p class="text-xs font-semibold text-white">Catálogo / CRM</p>
        </div>
        <div class="glass-card rounded-xl p-4 text-center space-y-2 hover:border-amber-400/40 transition-colors">
          <i data-lucide="sparkles" class="w-6 h-6 text-amber-300 mx-auto"></i>
          <p class="text-xs font-semibold text-white">Inteligencia IA</p>
        </div>
        <div class="glass-card rounded-xl p-4 text-center space-y-2 hover:border-white/30 transition-colors">
          <i data-lucide="file-spreadsheet" class="w-6 h-6 text-slate-200 mx-auto"></i>
          <p class="text-xs font-semibold text-white">Excel</p>
        </div>
      </div>
    </div>
  </section>

  <!-- 10) Seguridad y confianza (sin tecnicismos) -->
  <section id="testimonios" class="py-20 lg:py-24 border-t border-white/10 bg-[#0e1520]">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="max-w-3xl mx-auto text-center space-y-3 mb-12">
        <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider">
          Por qué confiar
        </span>
        <h2 class="text-3xl sm:text-4xl font-bold text-white">
          Tranquilidad y control para <span class="text-gradient-forja">tu negocio</span>
        </h2>
      </div>

      <div class="grid md:grid-cols-3 gap-6">
        <div class="glass-card rounded-2xl p-6 space-y-3 border border-white/10">
          <div class="w-10 h-10 rounded-xl bg-cyan-500/15 text-cyan-300 flex items-center justify-center">
            <i data-lucide="shield-check" class="w-5 h-5"></i>
          </div>
          <h3 class="text-base font-bold text-white">Datos protegidos</h3>
          <p class="text-sm text-slate-300 leading-relaxed">
            Cada usuario entra con su clave y ve solo lo que le corresponde según su rol en tu equipo.
          </p>
        </div>

        <div class="glass-card rounded-2xl p-6 space-y-3 border border-white/10">
          <div class="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-300 flex items-center justify-center">
            <i data-lucide="clock" class="w-5 h-5"></i>
          </div>
          <h3 class="text-base font-bold text-white">Siempre al día</h3>
          <p class="text-sm text-slate-300 leading-relaxed">
            Los cupos, pagos y mensajes se actualizan en el momento para evitar errores y sobreventa.
          </p>
        </div>

        <div class="glass-card rounded-2xl p-6 space-y-3 border border-white/10">
          <div class="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-300 flex items-center justify-center">
            <i data-lucide="headphones" class="w-5 h-5"></i>
          </div>
          <h3 class="text-base font-bold text-white">Acompañamiento real</h3>
          <p class="text-sm text-slate-300 leading-relaxed">
            Te ayudamos a configurarlo y estamos disponibles cuando necesitás ajustar algo o sumar funciones.
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- 11) Planes (3 tarjetas parejas, sin destacada) -->
  <section id="precios" class="py-20 lg:py-24 border-t border-white/10 bg-[#111824]">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="max-w-3xl mx-auto text-center space-y-3 mb-12">
        <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider">
          Planes y modalidades
        </span>
        <h2 class="text-3xl sm:text-4xl font-bold text-white">
          Elegí la opción para <span class="text-gradient-forja">tu negocio</span>
        </h2>
        <p class="text-sm text-slate-300">
          Armamos la propuesta según tu tamaño y lo que necesitás. Consultanos sin compromiso.
        </p>
      </div>

      <div class="grid md:grid-cols-3 gap-6 items-stretch">
        <div class="glass-card rounded-2xl p-6 border border-white/15 hover:border-cyan-400/35 transition-colors flex flex-col justify-between space-y-6">
          <div class="space-y-4">
            <div>
              <h3 class="text-lg font-bold text-white">TurisDigital</h3>
              <p class="text-xs text-slate-400">Para excursiones, parques y turismo</p>
            </div>
            <p class="text-2xl font-extrabold text-cyan-300">A medida</p>
            <ul class="space-y-2.5 text-sm text-slate-300">
              <li class="flex items-start gap-2"><i data-lucide="check" class="w-4 h-4 text-cyan-300 shrink-0 mt-0.5"></i> <span>Entradas QR y lector desde el celu</span></li>
              <li class="flex items-start gap-2"><i data-lucide="check" class="w-4 h-4 text-cyan-300 shrink-0 mt-0.5"></i> <span>Cobro directo en tus cuentas</span></li>
              <li class="flex items-start gap-2"><i data-lucide="check" class="w-4 h-4 text-cyan-300 shrink-0 mt-0.5"></i> <span>WhatsApp con respuestas automáticas</span></li>
              <li class="flex items-start gap-2"><i data-lucide="check" class="w-4 h-4 text-cyan-300 shrink-0 mt-0.5"></i> <span>Hoteles, vendedores y reportes Excel</span></li>
            </ul>
          </div>
          <button type="button" data-open-demo="true" data-demo-preset="TurisDigital" class="w-full py-2.5 rounded-xl text-sm font-semibold text-white border border-white/15 bg-white/5 hover:bg-cyan-500/15 hover:border-cyan-400/40 transition-colors">
            Consultar por TurisDigital
          </button>
        </div>

        <div class="glass-card rounded-2xl p-6 border border-white/15 hover:border-amber-400/35 transition-colors flex flex-col justify-between space-y-6">
          <div class="space-y-4">
            <div>
              <h3 class="text-lg font-bold text-white">ForjaCRM</h3>
              <p class="text-xs text-slate-400">Para negocios y equipos de venta</p>
            </div>
            <p class="text-2xl font-extrabold text-amber-300">A medida</p>
            <ul class="space-y-2.5 text-sm text-slate-300">
              <li class="flex items-start gap-2"><i data-lucide="check" class="w-4 h-4 text-amber-300 shrink-0 mt-0.5"></i> <span>WhatsApp, Instagram y Facebook juntos</span></li>
              <li class="flex items-start gap-2"><i data-lucide="check" class="w-4 h-4 text-amber-300 shrink-0 mt-0.5"></i> <span>Catálogo o servicios siempre al día</span></li>
              <li class="flex items-start gap-2"><i data-lucide="check" class="w-4 h-4 text-amber-300 shrink-0 mt-0.5"></i> <span>Detecta clientes listos para comprar</span></li>
              <li class="flex items-start gap-2"><i data-lucide="check" class="w-4 h-4 text-amber-300 shrink-0 mt-0.5"></i> <span>Tu logo, colores y resumen diario</span></li>
            </ul>
          </div>
          <button type="button" data-open-demo="true" data-demo-preset="ForjaCRM" class="w-full py-2.5 rounded-xl text-sm font-semibold text-white border border-white/15 bg-white/5 hover:bg-amber-500/15 hover:border-amber-400/40 transition-colors">
            Consultar por ForjaCRM
          </button>
        </div>

        <div class="glass-card rounded-2xl p-6 border border-white/15 hover:border-emerald-400/35 transition-colors flex flex-col justify-between space-y-6">
          <div class="space-y-4">
            <div>
              <h3 class="text-lg font-bold text-white">A Medida</h3>
              <p class="text-xs text-slate-400">Para empresas con necesidades propias</p>
            </div>
            <p class="text-2xl font-extrabold text-white">Proyecto cerrado</p>
            <ul class="space-y-2.5 text-sm text-slate-300">
              <li class="flex items-start gap-2"><i data-lucide="check" class="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"></i> <span>Conexión con tu sistema actual</span></li>
              <li class="flex items-start gap-2"><i data-lucide="check" class="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"></i> <span>Automatizaciones pensadas para vos</span></li>
              <li class="flex items-start gap-2"><i data-lucide="check" class="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"></i> <span>Plazos y presupuesto claros</span></li>
              <li class="flex items-start gap-2"><i data-lucide="check" class="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"></i> <span>Soporte cuando lo necesitás</span></li>
            </ul>
          </div>
          <button type="button" data-open-demo="true" data-demo-preset="Desarrollo a medida" class="w-full py-2.5 rounded-xl text-sm font-semibold text-white border border-white/15 bg-white/5 hover:bg-emerald-500/15 hover:border-emerald-400/40 transition-colors">
            Hablar con nosotros
          </button>
        </div>
      </div>
    </div>
  </section>

  <!-- 12) Preguntas Frecuentes -->
  <section id="faq" class="py-20 lg:py-28 relative border-t border-white/10 grid-bg">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center space-y-4 mb-12">
        <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 text-xs font-semibold uppercase tracking-wider">
          Dudas comunes
        </span>
        <h2 class="text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Preguntas frecuentes
        </h2>
      </div>

      <div class="space-y-3" id="faq-list">
        <div class="glass-card rounded-xl overflow-hidden border border-white/10">
          <button type="button" class="faq-btn w-full px-5 py-4 text-left flex items-center justify-between gap-4 text-white font-semibold text-sm sm:text-base hover:bg-white/5 transition-colors" aria-expanded="false">
            <span>¿Necesito cambiar mi número de WhatsApp?</span>
            <i data-lucide="chevron-down" class="w-5 h-5 text-cyan-300 shrink-0 transition-transform duration-200 faq-icon"></i>
          </button>
          <div class="faq-panel hidden px-5 pb-4 text-sm text-slate-300 leading-relaxed border-t border-white/5 pt-3">
            No. Seguís usando tu mismo número de siempre, sin perder tus contactos ni tu forma de trabajar.
          </div>
        </div>

        <div class="glass-card rounded-xl overflow-hidden border border-white/10">
          <button type="button" class="faq-btn w-full px-5 py-4 text-left flex items-center justify-between gap-4 text-white font-semibold text-sm sm:text-base hover:bg-white/5 transition-colors" aria-expanded="false">
            <span>¿Cómo funcionan los cobros en TurisDigital?</span>
            <i data-lucide="chevron-down" class="w-5 h-5 text-cyan-300 shrink-0 transition-transform duration-200 faq-icon"></i>
          </button>
          <div class="faq-panel hidden px-5 pb-4 text-sm text-slate-300 leading-relaxed border-t border-white/5 pt-3">
            El dinero entra <strong>directo a tu cuenta bancaria o billetera</strong> (sin intermediarios). La comisión por entrada vendida de TurisDigital se acuerda según tu volumen.
          </div>
        </div>

        <div class="glass-card rounded-xl overflow-hidden border border-white/10">
          <button type="button" class="faq-btn w-full px-5 py-4 text-left flex items-center justify-between gap-4 text-white font-semibold text-sm sm:text-base hover:bg-white/5 transition-colors" aria-expanded="false">
            <span>¿Cómo se cargan mis precios, cupos o catálogo?</span>
            <i data-lucide="chevron-down" class="w-5 h-5 text-cyan-300 shrink-0 transition-transform duration-200 faq-icon"></i>
          </button>
          <div class="faq-panel hidden px-5 pb-4 text-sm text-slate-300 leading-relaxed border-t border-white/5 pt-3">
            En <strong>TurisDigital</strong> los editás desde un panel muy fácil. En <strong>ForjaCRM</strong> tu catálogo se mantiene actualizado solo para evitar errores.
          </div>
        </div>

        <div class="glass-card rounded-xl overflow-hidden border border-white/10">
          <button type="button" class="faq-btn w-full px-5 py-4 text-left flex items-center justify-between gap-4 text-white font-semibold text-sm sm:text-base hover:bg-white/5 transition-colors" aria-expanded="false">
            <span>¿Y si un cliente quiere hablar con una persona?</span>
            <i data-lucide="chevron-down" class="w-5 h-5 text-cyan-300 shrink-0 transition-transform duration-200 faq-icon"></i>
          </button>
          <div class="faq-panel hidden px-5 pb-4 text-sm text-slate-300 leading-relaxed border-t border-white/5 pt-3">
            Te llega un aviso con el resumen de la charla y podés responder vos mismo cuando quieras, con todo el historial a la vista.
          </div>
        </div>

        <div class="glass-card rounded-xl overflow-hidden border border-white/10">
          <button type="button" class="faq-btn w-full px-5 py-4 text-left flex items-center justify-between gap-4 text-white font-semibold text-sm sm:text-base hover:bg-white/5 transition-colors" aria-expanded="false">
            <span>¿Cuánto tarda en estar funcionando?</span>
            <i data-lucide="chevron-down" class="w-5 h-5 text-cyan-300 shrink-0 transition-transform duration-200 faq-icon"></i>
          </button>
          <div class="faq-panel hidden px-5 pb-4 text-sm text-slate-300 leading-relaxed border-t border-white/5 pt-3">
            En pocos días queda todo listo y andando. Nosotros te guiamos paso a paso en la puesta en marcha.
          </div>
        </div>

        <div class="glass-card rounded-xl overflow-hidden border border-white/10">
          <button type="button" class="faq-btn w-full px-5 py-4 text-left flex items-center justify-between gap-4 text-white font-semibold text-sm sm:text-base hover:bg-white/5 transition-colors" aria-expanded="false">
            <span>¿Puedo verlo funcionando antes de contratar?</span>
            <i data-lucide="chevron-down" class="w-5 h-5 text-cyan-300 shrink-0 transition-transform duration-200 faq-icon"></i>
          </button>
          <div class="faq-panel hidden px-5 pb-4 text-sm text-slate-300 leading-relaxed border-t border-white/5 pt-3">
            Sí. Coordinamos una charla breve y te mostramos cómo se adapta a tu negocio, sin compromiso.
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 13) Final CTA -->
  <section id="demo" class="relative py-28 lg:py-36 border-t border-white/10 overflow-hidden bg-[#0c121c]">
    <div class="absolute inset-0 pointer-events-none">
      <video
        src="assets/images/cta-waves.mp4"
        poster="assets/images/cta-waves.jpg"
        autoplay
        loop
        muted
        playsinline
        class="w-full h-full object-cover object-bottom opacity-100 saturate-150 contrast-110 brightness-110"
      ></video>
      <div class="absolute inset-0 bg-gradient-to-b from-[#0c121c]/90 via-[#0c121c]/35 to-transparent"></div>
    </div>

    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6 pb-16">
      <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-cyan-200 text-xs font-semibold uppercase tracking-wider">
        Empezá hoy
      </span>
      <h2 class="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
        Hacelo más simple con ForjaCore
      </h2>
      <p class="text-base sm:text-lg text-slate-200 max-w-2xl mx-auto">
        Más tiempo para vos, respuestas más rápidas para tus clientes y todo ordenado en un solo lugar.
      </p>
      <div class="pt-2 flex flex-wrap items-center justify-center gap-4">
        <button
          type="button"
          data-open-demo="true"
          class="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl text-base font-bold text-white btn-forja shadow-xl"
        >
          <span>Consultar ahora</span>
          <i data-lucide="arrow-right" class="w-5 h-5"></i>
        </button>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="border-t border-white/10 py-10 px-6 text-sm text-slate-400">
    <div class="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
      <div class="text-center md:text-left space-y-1">
        <p class="font-bold text-slate-300 tracking-wide">ForjaCore</p>
        <p class="text-xs text-slate-500">TurisDigital &amp; ForjaCRM</p>
        <p class="text-xs text-slate-500">Alvear 57, Depto. 2, Villa Carlos Paz, Córdoba (CP 5152), Argentina</p>
        <p class="text-xs text-slate-500">
          <a href="mailto:contacto@forjacore.com.ar" class="hover:text-cyan-300 transition-colors">contacto@forjacore.com.ar</a>
          •
          <a href="https://wa.me/5493541706770" target="_blank" rel="noopener noreferrer" class="hover:text-cyan-300 transition-colors">+54 9 3541 70-6770</a>
        </p>
      </div>

      <div class="flex flex-wrap items-center justify-center gap-5 text-xs">
        <a href="#productos" class="hover:text-cyan-300 transition-colors">Productos</a>
        <a href="#precios" class="hover:text-cyan-300 transition-colors">Planes</a>
        <a href="privacidad.html" class="hover:text-cyan-300 transition-colors">Privacidad</a>
        <a href="terminos.html" class="hover:text-cyan-300 transition-colors">Términos</a>
      </div>

     <div class="text-center md:text-right text-xs text-slate-300 space-y-1">
        <p>© 2027 ForjaCore. Todos los derechos reservados.</p>
        <p class="text-sm font-semibold text-white">Titular: Javier Fernando Schoulund</p>
        <p class="text-slate-300">CUIT: 20-23684631-9 • Alvear 57, Dpto 2, Villa Carlos Paz, Córdoba</p>
      </div>
    </div>
  </footer>

  <!-- Back to Top Button -->
  <button
    id="back-to-top"
    type="button"
    aria-label="Volver arriba"
    class="hidden fixed bottom-20 right-5 z-30 inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full text-xs font-bold text-white btn-forja shadow-lg shadow-cyan-500/30 ring-1 ring-white/20 hover:scale-105 transition-all"
  >
    <i data-lucide="arrow-up" class="w-4 h-4"></i>
    <span class="hidden sm:inline">Subir</span>
  </button>

  <!-- Floating Interactive Chat Widget -->
  <div id="floating-chat" class="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
    <div
      id="widget-panel"
      class="hidden w-80 sm:w-96 rounded-2xl glass-card vivid-frame overflow-hidden shadow-2xl border border-cyan-400/30"
    >
      <div class="px-4 py-3 bg-[#0e1520]/95 border-b border-white/10 flex items-center justify-between">
        <div class="flex items-center gap-2.5">
          <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
          <div>
            <p class="text-sm font-bold text-white leading-tight">ForjaCore IA</p>
            <p class="text-[11px] text-cyan-300">Respuesta al instante</p>
          </div>
        </div>
        <button
          id="widget-close-btn"
          type="button"
          aria-label="Cerrar mini chat"
          class="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
        >
          <i data-lucide="x" class="w-4 h-4"></i>
        </button>
      </div>

      <div id="widget-messages" class="p-4 space-y-2.5 max-h-64 overflow-y-auto text-xs sm:text-sm">
        <div class="flex justify-start">
          <div class="max-w-[85%] px-3 py-2 rounded-xl rounded-tl-sm bg-cyan-500/15 border border-cyan-400/25 text-cyan-100">
            ¡Hola! Soy el asistente de <strong>ForjaCore</strong>. Tocá una pregunta para probar cómo respondo:
          </div>
        </div>
      </div>

      <div class="px-4 pb-3 pt-2 border-t border-white/10 bg-[#0d141f]/90 space-y-2.5">
        <div class="flex flex-wrap gap-1.5">
          <button type="button" data-widget-q="como" class="widget-q-btn px-2.5 py-1 rounded-lg text-[11px] font-medium bg-white/10 hover:bg-white/15 text-slate-200 transition-colors">
            ¿Cómo funciona?
          </button>
          <button type="button" data-widget-q="canales" class="widget-q-btn px-2.5 py-1 rounded-lg text-[11px] font-medium bg-white/10 hover:bg-white/15 text-slate-200 transition-colors">
            ¿Qué redes conecta?
          </button>
          <button type="button" data-widget-q="demo" class="widget-q-btn px-2.5 py-1 rounded-lg text-[11px] font-medium bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-400/30 transition-colors">
            Quiero consultar
          </button>
        </div>
        <button
          type="button"
          data-open-demo="true"
          class="w-full py-2 rounded-xl text-xs font-bold text-white btn-forja flex items-center justify-center gap-1.5"
        >
          <span>Consultar ahora</span>
          <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
        </button>
      </div>
    </div>

    <button
      id="widget-toggle-btn"
      type="button"
      aria-expanded="false"
      aria-controls="widget-panel"
      class="inline-flex items-center gap-2.5 px-4 py-3 rounded-full text-sm font-bold text-white btn-forja shadow-2xl"
    >
      <span class="w-2 h-2 rounded-full bg-emerald-300 animate-pulse"></span>
      <i data-lucide="message-circle" class="w-5 h-5"></i>
      <span class="hidden sm:inline">Probar IA</span>
    </button>
  </div>

  <!-- Interactive Demo Modal -->
  <div id="demo-modal" role="dialog" aria-modal="true" aria-labelledby="demo-modal-title" class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
    <div class="w-full max-w-md rounded-2xl glass-card border border-white/15 p-6 sm:p-7 relative shadow-2xl">
      <button
        id="close-modal-btn"
        type="button"
        aria-label="Cerrar ventana"
        class="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10"
      >
        <i data-lucide="x" class="w-5 h-5"></i>
      </button>

      <div id="demo-form-view">
        <div class="flex items-center gap-3 mb-4">
          <img
            src="assets/images/emblema.jpg"
            alt="ForjaCore"
            class="h-10 w-10 rounded-lg object-cover border border-white/10"
          />
          <div>
            <h3 id="demo-modal-title" class="text-lg font-bold text-white">Hablemos de tu negocio</h3>
            <p class="text-xs text-slate-400">Contanos qué necesitás y te respondemos a la brevedad</p>
          </div>
        </div>

        <form id="demo-form" class="space-y-4">
          <div>
            <label for="demo-name" class="block text-xs font-medium text-slate-300 mb-1">Tu nombre y empresa</label>
            <input
              id="demo-name"
              type="text"
              required
              placeholder="Ej. Martín Gómez — Paseos del Lago"
              class="w-full px-3.5 py-2.5 rounded-lg bg-[#0d141f] border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
            />
          </div>
          <div>
            <label for="demo-contact" class="block text-xs font-medium text-slate-300 mb-1">WhatsApp o correo</label>
            <input
              id="demo-contact"
              type="text"
              required
              placeholder="+54 9 351 ... o tu@correo.com"
              class="w-full px-3.5 py-2.5 rounded-lg bg-[#0d141f] border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
            />
          </div>
          <div>
            <label for="demo-focus" class="block text-xs font-medium text-slate-300 mb-1">¿Sobre qué querés consultar?</label>
            <select
              id="demo-focus"
              class="w-full px-3.5 py-2.5 rounded-lg bg-[#0d141f] border border-white/15 text-sm text-white focus:outline-none focus:border-cyan-400"
            >
              <option value="TurisDigital">TurisDigital — Entradas QR y turismo</option>
              <option value="ForjaCRM">ForjaCRM — Todos los rubros</option>
              <option value="Desarrollo a medida">Otro proyecto a medida</option>
            </select>
          </div>
          <button type="submit" class="w-full py-3 rounded-xl text-sm font-bold text-white btn-forja">
            Enviar consulta
          </button>
        </form>
      </div>

      <div id="demo-success-view" class="hidden text-center py-6 space-y-4">
        <div class="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
          <i data-lucide="check-circle-2" class="w-7 h-7"></i>
        </div>
        <h3 class="text-xl font-bold text-white">¡Listo, ya recibimos tu consulta!</h3>
        <p id="demo-success-text" class="text-sm text-slate-300"></p>
        <div class="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-1">
          <a
            id="demo-whatsapp-link"
            href="https://wa.me/5493541706770"
            target="_blank"
            rel="noopener noreferrer"
            class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-colors"
          >
            <i data-lucide="message-circle" class="w-4 h-4"></i>
            <span>Enviar por WhatsApp</span>
          </a>
          <button
            id="demo-copy-btn"
            type="button"
            class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-white/10 hover:bg-white/15 text-white transition-colors"
          >
            <i data-lucide="copy" class="w-4 h-4"></i>
            <span>Copiar resumen</span>
          </button>
        </div>
        <button
          id="demo-done-btn"
          type="button"
          class="text-xs text-slate-400 hover:text-white underline underline-offset-4 transition-colors pt-1"
        >
          Volver a la página
        </button>
      </div>
    </div>
  </div>

  <script src="js/data.js"></script>
  <script src="js/app.js"></script>
</body>
</html>
```

### `js/app.js`

```js
document.addEventListener('DOMContentLoaded', function () {
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  mobileMenuBtn.addEventListener('click', function () {
    const isHidden = mobileMenu.classList.toggle('hidden');
    mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
  });
  document.querySelectorAll('.mobile-nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      mobileMenu.classList.add('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
      mobileMenu.classList.add('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
      mobileMenuBtn.focus();
    }
  });

  // FAQ Accordion
  document.querySelectorAll('.faq-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const panel = btn.nextElementSibling;
      const icon = btn.querySelector('.faq-icon');
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      if (panel) panel.classList.toggle('hidden', expanded);
      if (icon) icon.classList.toggle('rotate-180', !expanded);
    });
  });

  // Automation Modules Data & Tabs
  const modulesData = (window.FORJACORE_DATA && window.FORJACORE_DATA.modulesData) || {};

  const moduleTabs = document.querySelectorAll('.module-tab');
  const moduleBadge = document.getElementById('module-badge');
  const moduleDesc = document.getElementById('module-description');
  const moduleTags = document.getElementById('module-tags');

  moduleTabs.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const key = btn.getAttribute('data-module');
      const data = modulesData[key];
      if (!data) return;

      moduleTabs.forEach(function (t) {
        t.classList.remove('tab-active');
        t.classList.add('border-white/10');
        t.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('tab-active');
      btn.classList.remove('border-white/10');
      btn.setAttribute('aria-selected', 'true');

      moduleBadge.textContent = data.badge;
      moduleDesc.textContent = data.desc;
      moduleTags.innerHTML = data.tags.map(function (tag) {
        return '<span class="px-2.5 py-1 rounded-md bg-white/5 text-xs text-slate-300 border border-white/10">' + tag + '</span>';
      }).join('');
    });
  });

  // Omnichannel Simulator
  const channelsData = (window.FORJACORE_DATA && window.FORJACORE_DATA.channelsData) || {};
  const quickReplies = (window.FORJACORE_DATA && window.FORJACORE_DATA.quickReplies) || {};

  const channelBtns = document.querySelectorAll('.channel-btn');
  const channelChatMessages = document.getElementById('channel-chat-messages');
  const channelResetBtn = document.getElementById('channel-reset-btn');
  const quickPromptBtns = document.querySelectorAll('.quick-prompt-btn');
  const crmContactName = document.getElementById('crm-contact-name');
  const crmChannelBadge = document.getElementById('crm-channel-badge');
  const crmInterestText = document.getElementById('crm-interest-text');
  const crmInterestBar = document.getElementById('crm-interest-bar');
  const crmAiSummary = document.getElementById('crm-ai-summary');
  const crmBotToggle = document.getElementById('crm-bot-toggle');
  let activeChannel = 'whatsapp';
  let typingTimer = null;

  function updateInterest(pct, label, textColor, barColor, summary) {
    if (crmInterestText) {
      crmInterestText.textContent = label;
      crmInterestText.className = 'font-bold ' + textColor;
    }
    if (crmInterestBar) {
      crmInterestBar.style.width = pct + '%';
      crmInterestBar.className = 'h-full rounded-full transition-all duration-300 ' + barColor;
    }
    if (crmAiSummary) crmAiSummary.textContent = summary;
  }

  function createBubble(from, text) {
    if (from === 'client') {
      return (
        '<div class="flex justify-start">' +
          '<div class="max-w-[85%] px-3 py-2 rounded-xl rounded-tl-sm bg-white/10 text-xs text-slate-100">' +
            text +
          '</div>' +
        '</div>'
      );
    }
    return (
      '<div class="flex justify-end">' +
        '<div class="max-w-[88%] px-3 py-2 rounded-xl rounded-tr-sm bg-cyan-500/15 border border-cyan-400/25 text-xs text-cyan-100">' +
          '<span class="block text-[9px] font-semibold uppercase tracking-wider text-cyan-300 mb-0.5">ForjaCore IA</span>' +
          text +
        '</div>' +
      '</div>'
    );
  }

  function renderSimulator(channelKey) {
    if (typingTimer) clearTimeout(typingTimer);
    const data = channelsData[channelKey];
    if (!data) return;
    const step = data.steps[0];

    if (crmContactName) crmContactName.textContent = data.contactName;
    if (crmChannelBadge) {
      crmChannelBadge.textContent = data.channelBadge;
      crmChannelBadge.className = data.channelBadgeClass;
    }
    if (crmBotToggle) crmBotToggle.textContent = data.botOn ? 'BOT ON' : 'BOT OFF';

    updateInterest(data.interestPct, data.interestLabel, data.interestColor, data.barColor, data.aiSummary);

    channelChatMessages.innerHTML = step.messages.map(function (msg) {
      return createBubble(msg.from, msg.text);
    }).join('');
  }

  channelBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const key = btn.getAttribute('data-channel');
      if (!channelsData[key]) return;
      activeChannel = key;

      channelBtns.forEach(function (b) {
        b.className = 'channel-btn w-full text-left p-2.5 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all flex items-start gap-2.5';
        b.setAttribute('aria-selected', 'false');
      });
      btn.className = 'channel-btn w-full text-left p-2.5 rounded-xl border border-cyan-400/40 bg-cyan-500/10 transition-all flex items-start gap-2.5';
      btn.setAttribute('aria-selected', 'true');

      renderSimulator(activeChannel);
    });
  });

  quickPromptBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const reply = quickReplies[btn.getAttribute('data-quick-prompt')];
      if (!reply) return;
      if (typingTimer) clearTimeout(typingTimer);

      const typingId = 'typing-indicator';
      const oldTyping = document.getElementById(typingId);
      if (oldTyping) oldTyping.remove();

      channelChatMessages.insertAdjacentHTML('beforeend', createBubble('client', reply.clientText));
      channelChatMessages.insertAdjacentHTML(
        'beforeend',
        '<div id="' + typingId + '" class="flex justify-end">' +
          '<div class="px-3 py-2 rounded-xl rounded-tr-sm bg-cyan-500/10 border border-cyan-400/20 flex items-center gap-1.5">' +
            '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>' +
          '</div>' +
        '</div>'
      );
      channelChatMessages.scrollTop = channelChatMessages.scrollHeight;

      typingTimer = setTimeout(function () {
        const indicator = document.getElementById(typingId);
        if (indicator) indicator.outerHTML = createBubble('bot', reply.botText);
        updateInterest(reply.interestPct, reply.interestLabel, reply.interestColor, reply.barColor, reply.aiSummary);
        channelChatMessages.scrollTop = channelChatMessages.scrollHeight;
      }, 650);
    });
  });

  if (channelResetBtn) {
    channelResetBtn.addEventListener('click', function () {
      renderSimulator(activeChannel);
    });
  }

  renderSimulator(activeChannel);

  // ROI Calculator
  const roiMessages = document.getElementById('roi-messages');
  const roiMinutes = document.getElementById('roi-minutes');
  const roiMessagesVal = document.getElementById('roi-messages-val');
  const roiMinutesVal = document.getElementById('roi-minutes-val');
  const roiHours = document.getElementById('roi-hours');
  const roiChats = document.getElementById('roi-chats');
  const roiLeads = document.getElementById('roi-leads');

  function updateRoi() {
    if (!roiMessages || !roiMinutes) return;
    const msgs = Number(roiMessages.value);
    const mins = Number(roiMinutes.value);
    const monthlyChats = msgs * 30;
    const savedHours = Math.round((monthlyChats * mins * 0.8) / 60);
    const recoveredLeads = Math.round(monthlyChats * 0.12);

    roiMessagesVal.textContent = msgs + ' chats/día';
    roiMinutesVal.textContent = mins + ' min';
    roiHours.textContent = savedHours.toLocaleString('es-AR') + ' hs';
    roiChats.textContent = monthlyChats.toLocaleString('es-AR');
    roiLeads.textContent = '+' + recoveredLeads.toLocaleString('es-AR') + ' / mes';
  }

  if (roiMessages && roiMinutes) {
    roiMessages.addEventListener('input', updateRoi);
    roiMinutes.addEventListener('input', updateRoi);
    updateRoi();
  }
  // Demo Modal
  const demoModal = document.getElementById('demo-modal');
  const demoFormView = document.getElementById('demo-form-view');
  const demoSuccessView = document.getElementById('demo-success-view');
  const demoForm = document.getElementById('demo-form');
  const demoFocusSelect = document.getElementById('demo-focus');
  const demoSuccessText = document.getElementById('demo-success-text');
  const demoWhatsappLink = document.getElementById('demo-whatsapp-link');
  const demoCopyBtn = document.getElementById('demo-copy-btn');
  let lastSummaryText = '';

  let lastFocusedElement = null;

  function openDemoModal(preset) {
    lastFocusedElement = document.activeElement;
    if (preset && demoFocusSelect) {
      demoFocusSelect.value = preset;
    }
    demoFormView.classList.remove('hidden');
    demoSuccessView.classList.add('hidden');
    demoModal.classList.remove('hidden');
    demoModal.classList.add('flex');
    const nameInput = document.getElementById('demo-name');
    if (nameInput) nameInput.focus();
  }

  function closeDemoModal() {
    demoModal.classList.add('hidden');
    demoModal.classList.remove('flex');
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  document.querySelectorAll('[data-open-demo="true"]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openDemoModal(btn.getAttribute('data-demo-preset'));
    });
  });
  document.getElementById('close-modal-btn').addEventListener('click', closeDemoModal);
  document.getElementById('demo-done-btn').addEventListener('click', closeDemoModal);
  demoModal.addEventListener('click', function (e) {
    if (e.target === demoModal) closeDemoModal();
  });
  document.addEventListener('keydown', function (e) {
    if (demoModal.classList.contains('hidden')) return;

    if (e.key === 'Escape') {
      closeDemoModal();
      return;
    }

    if (e.key === 'Tab') {
      const focusable = demoModal.querySelectorAll(
        'button:not([disabled]), input:not([disabled]), select:not([disabled]), a[href]'
      );
      const visible = Array.prototype.filter.call(focusable, function (el) {
        return el.offsetParent !== null;
      });
      if (!visible.length) return;
      const first = visible[0];
      const last = visible[visible.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  demoCopyBtn.addEventListener('click', function () {
    if (!lastSummaryText) return;
    const labelSpan = demoCopyBtn.querySelector('span');
    const onCopied = function () {
      if (labelSpan) labelSpan.textContent = '¡Resumen copiado!';
      setTimeout(function () {
        if (labelSpan) labelSpan.textContent = 'Copiar resumen';
      }, 2000);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(lastSummaryText).then(onCopied).catch(function () {
        const ta = document.createElement('textarea');
        ta.value = lastSummaryText;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        onCopied();
      });
    } else {
      const ta = document.createElement('textarea');
      ta.value = lastSummaryText;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      onCopied();
    }
  });

  demoForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('demo-name').value.trim();
    const contact = document.getElementById('demo-contact').value.trim();
    const focus = demoFocusSelect.value;

    lastSummaryText =
      'Hola ForjaCore, quiero hacer una consulta.\nNombre/Empresa: ' +
      name +
      '\nContacto: ' +
      contact +
      '\nInterés: ' +
      focus;

    try {
      localStorage.setItem('forjacore_last_demo', JSON.stringify({ name, contact, focus }));
    } catch (err) {}

    demoWhatsappLink.href = 'https://wa.me/5493541706770?text=' + encodeURIComponent(lastSummaryText);
    demoSuccessText.textContent =
      'Gracias, ' + name + '. Recibimos tu consulta sobre ' + focus + ' y te contactaremos a ' + contact + '.';
    demoFormView.classList.add('hidden');
    demoSuccessView.classList.remove('hidden');
    demoForm.reset();
  });
  // Scroll Reveal & Card Glow
  const revealTargets = document.querySelectorAll(
    '#social-proof, #problema-solucion, #automatizacion, #omnicanal, #productos, #calculadora, #como-funciona, #integraciones, #testimonios, #precios, #faq, #demo, #productos article'
  );
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealTargets.forEach(function (el) {
      el.classList.add('reveal');
      observer.observe(el);
    });
  }

  document.querySelectorAll('#productos article').forEach(function (card) {
    card.classList.add('card-glow');
    card.addEventListener('mousemove', function (e) {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', e.clientX - rect.left + 'px');
      card.style.setProperty('--my', e.clientY - rect.top + 'px');
    });
  });
  // Floating Chat Widget
  const widgetToggleBtn = document.getElementById('widget-toggle-btn');
  const widgetCloseBtn = document.getElementById('widget-close-btn');
  const widgetPanel = document.getElementById('widget-panel');
  const widgetMessages = document.getElementById('widget-messages');
  const widgetAnswers = {
    como: {
      q: '¿Cómo funciona?',
      a: 'Conectamos tus chats con tu catálogo o agenda. La IA responde 24/7, califica al cliente y registra todo en tu CRM.'
    },
    canales: {
      q: '¿Qué canales conecta?',
      a: 'WhatsApp Business, Instagram DM y Facebook Messenger, todo centralizado en un solo panel.'
    },
    demo: {
      q: 'Quiero consultar',
      a: '¡Genial! Tocá el botón "Consultar ahora" de abajo y coordinamos para tu negocio.'
    }
  };
  let widgetTimer = null;

  function toggleWidget(forceOpen) {
    if (!widgetPanel || !widgetToggleBtn) return;
    const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : widgetPanel.classList.contains('hidden');
    widgetPanel.classList.toggle('hidden', !shouldOpen);
    widgetToggleBtn.setAttribute('aria-expanded', String(shouldOpen));
  }

  if (widgetToggleBtn) {
    widgetToggleBtn.addEventListener('click', function () {
      toggleWidget();
    });
  }
  if (widgetCloseBtn) {
    widgetCloseBtn.addEventListener('click', function () {
      toggleWidget(false);
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && widgetPanel && !widgetPanel.classList.contains('hidden')) {
      toggleWidget(false);
    }
  });

  document.querySelectorAll('.widget-q-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const item = widgetAnswers[btn.getAttribute('data-widget-q')];
      if (!item || !widgetMessages) return;
      if (widgetTimer) clearTimeout(widgetTimer);

      const oldTyping = document.getElementById('widget-typing');
      if (oldTyping) oldTyping.remove();

      widgetMessages.insertAdjacentHTML(
        'beforeend',
        '<div class="flex justify-end"><div class="max-w-[85%] px-3 py-2 rounded-xl rounded-tr-sm bg-white/10 text-slate-100">' +
          item.q +
        '</div></div>'
      );
      widgetMessages.insertAdjacentHTML(
        'beforeend',
        '<div id="widget-typing" class="flex justify-start"><div class="px-3 py-2 rounded-xl rounded-tl-sm bg-cyan-500/10 border border-cyan-400/20 flex items-center gap-1.5">' +
          '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>' +
        '</div></div>'
      );
      widgetMessages.scrollTop = widgetMessages.scrollHeight;

      widgetTimer = setTimeout(function () {
        const typing = document.getElementById('widget-typing');
        if (typing) {
          typing.outerHTML =
            '<div class="flex justify-start"><div class="max-w-[85%] px-3 py-2 rounded-xl rounded-tl-sm bg-cyan-500/15 border border-cyan-400/25 text-cyan-100">' +
              item.a +
            '</div></div>';
        }
        widgetMessages.scrollTop = widgetMessages.scrollHeight;
      }, 550);
    });
  });
  // Active Nav Link on Scroll (Scrollspy)
  const navLinks = document.querySelectorAll('#desktop-nav .nav-link');
  const spySections = document.querySelectorAll('#hero, #automatizacion, #omnicanal, #productos, #como-funciona, #integraciones, #precios, #faq');

  if ('IntersectionObserver' in window && navLinks.length && spySections.length) {
    const spyObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const activeHref = '#' + entry.target.id;
          navLinks.forEach(function (link) {
            link.classList.toggle('text-cyan-300', link.getAttribute('href') === activeHref);
          });
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    spySections.forEach(function (sec) {
      spyObserver.observe(sec);
    });
  }
  // Scroll Progress Bar
  const scrollProgress = document.getElementById('scroll-progress');
  if (scrollProgress) {
    window.addEventListener(
      'scroll',
      function () {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
        scrollProgress.style.width = pct + '%';
      },
      { passive: true }
    );
  }

  // Hero Stat Counters
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion) {
    document.querySelectorAll('[data-count]').forEach(function (el) {
      const target = Number(el.getAttribute('data-count'));
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 900;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }
  // Close Floating Chat on Outside Click + Back to Top
  const floatingChat = document.getElementById('floating-chat');
  document.addEventListener('click', function (e) {
    if (
      floatingChat &&
      widgetPanel &&
      !widgetPanel.classList.contains('hidden') &&
      !floatingChat.contains(e.target)
    ) {
      toggleWidget(false);
    }
  });

  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    window.addEventListener(
      'scroll',
      function () {
        backToTopBtn.classList.toggle('hidden', window.scrollY < 500);
      },
      { passive: true }
    );
    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});
```

### `js/data.js`

```js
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
```

### `privacidad.html`

```html
<!DOCTYPE html>
<html lang="es-AR" class="scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Política de Privacidad | ForjaCore</title>
  <meta name="description" content="Política de Privacidad de ForjaCore, TurisDigital y ForjaCRM." />
  <meta name="robots" content="index, follow" />
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="css/styles.css" />
</head>
<body class="bg-[#0b111b] text-slate-200 antialiased">
  <header class="border-b border-white/10 bg-[#0b111b]/90 backdrop-blur sticky top-0 z-20">
    <div class="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
      <a href="index.html" class="font-bold text-white tracking-wide">ForjaCore</a>
      <a href="index.html" class="text-sm text-cyan-300 hover:text-cyan-200 transition-colors">← Volver al inicio</a>
    </div>
  </header>

  <main class="max-w-4xl mx-auto px-6 py-14 space-y-8 leading-relaxed">
    <div class="space-y-2">
      <h1 class="text-3xl md:text-4xl font-bold text-white">Política de Privacidad</h1>
      <p class="text-sm text-slate-400">Última actualización: enero de 2027</p>
    </div>

    <section class="space-y-3">
      <h2 class="text-xl font-semibold text-white">1. Responsable del tratamiento</h2>
      <p class="text-slate-300">
        El presente sitio (<strong>forjacore.com.ar</strong>) y sus productos de software (<strong>TurisDigital</strong> y <strong>ForjaCRM</strong>) son operados bajo la marca comercial <strong>ForjaCore</strong>, titularidad de <strong>Javier Fernando Schoulund</strong>, CUIT <strong>20-23684631-9</strong>, con domicilio fiscal en Alvear 57, Depto. 2, Villa Carlos Paz, Córdoba (CP 5152), Argentina. Contacto: <a href="mailto:contacto@forjacore.com.ar" class="text-cyan-300 hover:underline">contacto@forjacore.com.ar</a> | WhatsApp comercial: <a href="https://wa.me/5493541706770" target="_blank" rel="noopener noreferrer" class="text-cyan-300 hover:underline">+54 9 3541 70-6770</a>.
      </p>
    </section>

    <section class="space-y-3">
      <h2 class="text-xl font-semibold text-white">2. Qué datos recopilamos</h2>
      <ul class="list-disc pl-6 space-y-1.5 text-slate-300">
        <li>Datos de contacto que enviás voluntariamente mediante formularios de consulta o WhatsApp (nombre, teléfono, correo, empresa y producto de interés).</li>
        <li>Datos operativos cargados por cada empresa o comercio cliente dentro de TurisDigital o ForjaCRM (catálogos, reservas, consultas y métricas comerciales).</li>
        <li>Datos técnicos básicos de navegación necesarios para el funcionamiento y seguridad del sitio.</li>
      </ul>
    </section>

    <section class="space-y-3">
      <h2 class="text-xl font-semibold text-white">3. Uso de APIs y servicios de terceros</h2>
      <p class="text-slate-300">
        Para brindar automatización e inteligencia artificial, las plataformas de ForjaCore pueden integrarse con servicios de terceros como <strong>Meta Business Cloud API</strong> (WhatsApp, Instagram y Facebook Messenger), <strong>Google Gemini API</strong> (procesamiento de lenguaje y transcripción de audio), sistemas de gestión inmobiliaria y proveedores de infraestructura en la nube. Cada integración opera conforme a las políticas de privacidad y seguridad de su respectivo proveedor.
      </p>
    </section>

    <section class="space-y-3">
      <h2 class="text-xl font-semibold text-white">4. Finalidad y resguardo</h2>
      <p class="text-slate-300">
        Utilizamos los datos exclusivamente para responder solicitudes comerciales, prestar y dar soporte a los servicios contratados, mejorar el funcionamiento técnico y cumplir obligaciones legales. Aplicamos medidas de seguridad razonables (cifrado de contraseñas, control de acceso por rol y sesiones firmadas) para proteger la información. No vendemos ni cedemos datos personales a terceros con fines publicitarios.
      </p>
    </section>

    <section class="space-y-3">
      <h2 class="text-xl font-semibold text-white">5. Derechos de los titulares (Ley 25.326)</h2>
      <p class="text-slate-300">
        En cumplimiento de la Ley N° 25.326 de Protección de Datos Personales de la República Argentina, podés solicitar el acceso, rectificación, actualización o supresión de tus datos enviando un correo a <a href="mailto:contacto@forjacore.com.ar" class="text-cyan-300 hover:underline">contacto@forjacore.com.ar</a>. La Agencia de Acceso a la Información Pública (AAIP), en su carácter de órgano de control, tiene la atribución de atender las denuncias y reclamos que se interpongan con relación al incumplimiento de las normas sobre protección de datos personales.
      </p>
    </section>

    <section id="eliminacion-de-datos" class="space-y-3">
      <h2 class="text-xl font-semibold text-white">6. Eliminación de datos de usuario</h2>
      <p class="text-slate-300">
        Si interactuaste con nuestros servicios o canales conectados mediante WhatsApp, Instagram, Facebook Messenger o este sitio web y deseás solicitar la eliminación de tus datos personales e historial de mensajes, enviá un correo electrónico a <a href="mailto:contacto@forjacore.com.ar" class="text-cyan-300 hover:underline">contacto@forjacore.com.ar</a> con el asunto <strong>"Solicitud de eliminación de datos"</strong>, indicando el número de teléfono o correo electrónico utilizado. Verificaremos tu identidad y procesaremos la baja definitiva en un plazo máximo de <strong>10 días hábiles</strong>, exceptuando únicamente aquellos registros que deban conservarse por obligación legal o fiscal vigente en la República Argentina.
      </p>
    </section>

    <section class="space-y-3">
      <h2 class="text-xl font-semibold text-white">7. Cambios en esta política</h2>
      <p class="text-slate-300">
        Podemos actualizar esta Política de Privacidad cuando incorporemos nuevas funcionalidades o por cambios normativos. La versión vigente siempre estará publicada en esta página.
      </p>
    </section>
  </main>

  <footer class="border-t border-white/10 py-8 px-6 text-center text-sm text-slate-400">
    <p>© 2027 ForjaCore • Javier Fernando Schoulund (CUIT 20-23684631-9) • Villa Carlos Paz, Córdoba, Argentina • <a href="terminos.html" class="hover:text-cyan-300">Términos y Condiciones</a></p>
  </footer>
</body>
</html>
```

### `README.md`

```markdown
# ForjaCore — Sitio Web

Proyecto estático modular listo para subir a cualquier hosting (Vercel, Netlify, Cloudflare Pages, GitHub Pages o servidor tradicional).

## Estructura de archivos

- `index.html` — Estructura principal, SEO/Open Graph y secciones de la landing.
- `css/styles.css` — Paleta de colores, gradientes, efecto glassmorphism y animaciones.
- `js/data.js` — Textos de los módulos de automatización y conversaciones del simulador omnicanal.
- `js/app.js` — Lógica interactiva (menú móvil, pestañas, simulador de chat, acordeón FAQ y modal de demo).
- `assets/images/` — Imágenes optimizadas separadas del HTML.

## Edición rápida

- **Cambiar textos del simulador o módulos:** edita `js/data.js`.
- **Conectar tu número de WhatsApp en el modal:** en `js/app.js`, reemplaza `'https://wa.me/?text='` por `'https://wa.me/TUNUMERO?text='` (con código de país, sin `+` ni espacios).
```

### `terminos.html`

```html
<!DOCTYPE html>
<html lang="es-AR" class="scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Términos y Condiciones | ForjaCore</title>
  <meta name="description" content="Términos y Condiciones de uso de ForjaCore, TurisDigital y ForjaCRM." />
  <meta name="robots" content="index, follow" />
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="css/styles.css" />
</head>
<body class="bg-[#0b111b] text-slate-200 antialiased">
  <header class="border-b border-white/10 bg-[#0b111b]/90 backdrop-blur sticky top-0 z-20">
    <div class="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
      <a href="index.html" class="font-bold text-white tracking-wide">ForjaCore</a>
      <a href="index.html" class="text-sm text-cyan-300 hover:text-cyan-200 transition-colors">← Volver al inicio</a>
    </div>
  </header>

  <main class="max-w-4xl mx-auto px-6 py-14 space-y-8 leading-relaxed">
    <div class="space-y-2">
      <h1 class="text-3xl md:text-4xl font-bold text-white">Términos y Condiciones</h1>
      <p class="text-sm text-slate-400">Última actualización: enero de 2027</p>
    </div>

    <section class="space-y-3">
      <h2 class="text-xl font-semibold text-white">1. Objeto y alcance</h2>
      <p class="text-slate-300">
        Estos Términos regulan el acceso al sitio informativo de <strong>ForjaCore</strong> (<strong>forjacore.com.ar</strong>) y las condiciones generales de contratación de sus soluciones de software (<strong>TurisDigital</strong>, <strong>ForjaCRM</strong> y desarrollos a medida), operadas por <strong>Javier Fernando Schoulund</strong>, CUIT <strong>20-23684631-9</strong>, con domicilio fiscal en Alvear 57, Depto. 2, Villa Carlos Paz, Córdoba (CP 5152), Argentina. Los alcances específicos, precios y plazos de cada cliente se definen en su presupuesto o acuerdo comercial particular.
      </p>
    </section>

    <section class="space-y-3">
      <h2 class="text-xl font-semibold text-white">2. Pagos directos y conciliación en TurisDigital</h2>
      <p class="text-slate-300">
        TurisDigital no retiene fondos ni aplica comisiones de pasarela de pago: los pagos se acreditan directamente en las cuentas bancarias o billeteras virtuales configuradas por el cliente. La tarifa o comisión por entrada vendida correspondiente al uso de la plataforma se acuerda en el presupuesto o contrato comercial de cada cliente. La detección automática de acreditaciones mediante la app complementaria depende de las notificaciones emitidas por cada banco/billetera, de la conectividad del dispositivo y de los permisos otorgados en el equipo. El comercio conserva la responsabilidad final de verificar su saldo bancario efectivo.
      </p>
    </section>

    <section class="space-y-3">
      <h2 class="text-xl font-semibold text-white">3. Automatización e inteligencia artificial</h2>
      <p class="text-slate-300">
        Las respuestas asistidas por IA en WhatsApp, Instagram o Facebook se generan a partir de la información cargada o sincronizada por el cliente. Cada cliente es responsable de mantener actualizados sus precios, cupos, catálogo, horarios y políticas comerciales, así como de cumplir las normas vigentes de Meta y demás plataformas conectadas.
      </p>
    </section>

    <section class="space-y-3">
      <h2 class="text-xl font-semibold text-white">4. Propiedad intelectual</h2>
      <p class="text-slate-300">
        El código fuente, diseño, marca ForjaCore, logotipos, interfaces y documentación pertenecen a su titular. El cliente conserva la propiedad de sus datos, catálogos, imágenes y cartera de clientes cargados en la plataforma.
      </p>
    </section>

    <section class="space-y-3">
      <h2 class="text-xl font-semibold text-white">5. Soporte, bajas y limitación de responsabilidad</h2>
      <p class="text-slate-300">
        Trabajamos para mantener la disponibilidad continua del servicio, aunque pueden existir interrupciones programadas de mantenimiento o fallas ajenas a nuestro control (caídas de terceros como Meta, Google, bancos, proveedores de hosting o telefonía). Las condiciones de soporte, renovación o cancelación se acuerdan con cada cliente según la modalidad contratada.
      </p>
    </section>

    <section class="space-y-3">
      <h2 class="text-xl font-semibold text-white">6. Jurisdicción y contacto</h2>
      <p class="text-slate-300">
        Estos Términos se rigen por las leyes de la República Argentina. Ante cualquier consulta comercial o reclamo, escribinos a <a href="mailto:contacto@forjacore.com.ar" class="text-cyan-300 hover:underline">contacto@forjacore.com.ar</a>.
      </p>
    </section>
  </main>

  <footer class="border-t border-white/10 py-8 px-6 text-center text-sm text-slate-400">
    <p>© 2027 ForjaCore • Javier Fernando Schoulund (CUIT 20-23684631-9) • Villa Carlos Paz, Córdoba, Argentina • <a href="privacidad.html" class="hover:text-cyan-300">Política de Privacidad</a></p>
  </footer>
</body>
</html>
```
