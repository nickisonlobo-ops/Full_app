<template>
  <div class="bg-[#05080F] text-white font-sans">

    <!-- Navbar -->
    <nav class="fixed top-0 inset-x-0 z-50 bg-[#05080F]/85 backdrop-blur-md border-b border-[#1A2A45]">
      <div class="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        <svg viewBox="0 0 260 46" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-8 w-auto">
          <defs>
            <linearGradient id="xg" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#2563EB"/>
              <stop offset="50%" stop-color="#06B6D4"/>
              <stop offset="100%" stop-color="#10B981"/>
            </linearGradient>
          </defs>
          <text y="38" font-size="42" font-weight="900" fill="white" font-family="Arial,sans-serif">E</text>
          <text x="30" y="38" font-size="42" font-weight="900" fill="url(#xg)" font-family="Arial,sans-serif">X</text>
          <text x="60" y="38" font-size="42" font-weight="900" fill="white" font-family="Arial,sans-serif">PAND</text>
        </svg>
        <a href="https://wa.me/5511940527609" target="_blank" rel="noopener noreferrer"
          class="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-emerald-500 font-semibold text-sm hover:opacity-90 transition-opacity">
          Falar agora
        </a>
      </div>
    </nav>

    <!-- Hero -->
    <header class="relative flex flex-col items-center justify-center min-h-screen px-6 text-center overflow-hidden pt-16">
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-blue-700/20 blur-[130px] pointer-events-none"></div>
      <div class="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] rounded-full bg-emerald-600/15 blur-[100px] pointer-events-none"></div>
      <div class="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none"></div>

      <div class="relative z-10 max-w-4xl mx-auto">
        <span class="inline-flex items-center gap-2 px-4 py-1.5 mb-8 text-xs font-semibold tracking-widest uppercase rounded-full border border-[#1A2A45] bg-[#0C1628] text-cyan-400">
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          Expansão de Negócios
        </span>
        <h1 class="text-5xl md:text-7xl font-extrabold leading-tight mb-6 tracking-tight">
          Estruturamos negócios para<br />
          <span class="bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
            crescer com previsibilidade
          </span>
        </h1>
        <p class="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          Unimos estratégia, automação e inteligência artificial para ajudar empresas a vender mais, organizar processos e escalar sem depender de operação manual.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="https://wa.me/5511940527609" target="_blank" rel="noopener noreferrer"
            class="px-8 py-4 bg-gradient-to-r from-blue-600 to-emerald-500 hover:opacity-90 rounded-xl font-semibold text-lg transition-opacity shadow-lg shadow-blue-900/30">
            Fale com um especialista
          </a>
          <a href="#servicos"
            class="px-8 py-4 border border-[#1A2A45] hover:border-cyan-700 hover:bg-[#0C1628] rounded-xl font-semibold text-lg transition-colors text-slate-300">
            Nossos serviços
          </a>
        </div>
      </div>
      <div class="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#05080F] to-transparent pointer-events-none"></div>
    </header>

    <!-- Stats -->
    <section class="py-20 px-6 bg-[#080E1A] border-y border-[#1A2A45]">
      <div class="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        <div v-for="stat in stats" :key="stat.label" class="flex flex-col items-center gap-3 text-center">
          <div class="w-10 h-10 text-cyan-400 mx-auto" v-html="stat.icon"></div>
          <p class="text-4xl font-extrabold text-white">{{ stat.value }}</p>
          <p class="text-slate-400 text-sm">{{ stat.label }}</p>
        </div>
      </div>
    </section>

    <!-- Services -->
    <section id="servicos" class="py-24 px-6 bg-[#05080F]">
      <div class="max-w-5xl mx-auto">
        <span class="block text-center text-cyan-400 text-xs font-semibold tracking-widest uppercase mb-4">O que fazemos</span>
        <h2 class="text-3xl md:text-5xl font-bold text-center mb-4 tracking-tight">Serviços</h2>
        <p class="text-slate-400 text-center mb-16 max-w-xl mx-auto">
          Soluções pensadas para negócios que querem vender mais, automatizar a operação e crescer de forma inteligente.
        </p>
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="service in services" :key="service.title"
            class="group relative bg-[#0C1628] rounded-2xl p-7 border border-[#1A2A45] hover:border-cyan-800 transition-all duration-300 overflow-hidden">
            <div class="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div class="w-9 h-9 text-cyan-400 mb-5" v-html="service.icon"></div>
            <h3 class="text-base font-bold mb-2 text-white">{{ service.title }}</h3>
            <p class="text-slate-400 text-sm leading-relaxed">{{ service.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- How it works -->
    <section class="py-24 px-6 bg-[#080E1A] border-y border-[#1A2A45]">
      <div class="max-w-5xl mx-auto">
        <span class="block text-center text-cyan-400 text-xs font-semibold tracking-widest uppercase mb-4">Metodologia</span>
        <h2 class="text-3xl md:text-5xl font-bold text-center mb-4 tracking-tight">Como funciona</h2>
        <p class="text-slate-400 text-center mb-16 max-w-xl mx-auto">
          Um processo claro, direto e com resultados mensuráveis em cada etapa.
        </p>
        <div class="relative">
          <div class="hidden md:block absolute top-8 left-[10%] right-[10%] h-px bg-gradient-to-r from-blue-600/40 via-cyan-500/40 to-emerald-500/40"></div>
          <div class="grid md:grid-cols-4 gap-10">
            <div v-for="step in steps" :key="step.number" class="flex flex-col items-center text-center">
              <div class="relative z-10 w-16 h-16 rounded-full flex items-center justify-center mb-6 bg-gradient-to-br from-blue-600 to-emerald-500 ring-4 ring-[#080E1A] shadow-lg shadow-blue-900/40">
                <span class="text-white font-extrabold text-lg">{{ step.number }}</span>
              </div>
              <h3 class="text-base font-bold mb-2">{{ step.title }}</h3>
              <p class="text-slate-400 text-sm leading-relaxed">{{ step.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Trust -->
    <section class="py-24 px-6 bg-[#05080F]">
      <div class="max-w-5xl mx-auto">
        <span class="block text-center text-cyan-400 text-xs font-semibold tracking-widest uppercase mb-4">Por que nós</span>
        <h2 class="text-3xl md:text-5xl font-bold text-center mb-16 tracking-tight">O que nos diferencia</h2>
        <div class="grid md:grid-cols-3 gap-6">
          <div v-for="trust in trusts" :key="trust.title"
            class="flex gap-4 p-6 rounded-2xl bg-[#0C1628] border border-[#1A2A45] hover:border-cyan-800 transition-colors">
            <div class="shrink-0 w-9 h-9 text-cyan-400 mt-0.5" v-html="trust.icon"></div>
            <div>
              <h3 class="text-sm font-bold mb-1 text-white">{{ trust.title }}</h3>
              <p class="text-slate-400 text-sm leading-relaxed">{{ trust.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section id="contato" class="relative py-28 px-6 overflow-hidden text-center bg-[#080E1A] border-t border-[#1A2A45]">
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-blue-700/25 blur-[110px] pointer-events-none"></div>
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[200px] rounded-full bg-emerald-600/15 blur-[80px] pointer-events-none"></div>
      <div class="relative z-10 max-w-2xl mx-auto">
        <span class="inline-block px-4 py-1.5 mb-6 text-xs font-semibold tracking-widest uppercase rounded-full border border-[#1A2A45] bg-[#0C1628] text-cyan-400">
          Próximo passo
        </span>
        <h2 class="text-3xl md:text-5xl font-bold mb-6 tracking-tight">
          Pronto para crescer<br />
          <span class="bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">de verdade?</span>
        </h2>
        <p class="text-slate-400 mb-10 text-lg">
          Vamos montar uma estrutura de crescimento para o seu negócio com automação, inteligência e foco em resultado.
        </p>
        <a href="https://wa.me/5511940527609" target="_blank" rel="noopener noreferrer"
          class="inline-block px-10 py-4 bg-gradient-to-r from-blue-600 to-emerald-500 font-bold text-lg rounded-xl hover:opacity-90 transition-opacity shadow-xl shadow-blue-900/30">
          Entre em contato
        </a>
      </div>
    </section>

    <!-- Footer -->
    <footer class="py-10 px-6 bg-[#05080F] border-t border-[#1A2A45]">
      <div class="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <svg viewBox="0 0 260 46" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-7 w-auto">
          <defs>
            <linearGradient id="xg2" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#2563EB"/>
              <stop offset="50%" stop-color="#06B6D4"/>
              <stop offset="100%" stop-color="#10B981"/>
            </linearGradient>
          </defs>
          <text y="38" font-size="42" font-weight="900" fill="white" font-family="Arial,sans-serif">E</text>
          <text x="30" y="38" font-size="42" font-weight="900" fill="url(#xg2)" font-family="Arial,sans-serif">X</text>
          <text x="60" y="38" font-size="42" font-weight="900" fill="white" font-family="Arial,sans-serif">PAND</text>
        </svg>
        <p class="text-slate-500 text-sm">© 2026 Expand Expansão de Negócios. Todos os direitos reservados.</p>
        <a href="https://wa.me/5511940527609" target="_blank" rel="noopener noreferrer"
          class="text-sm text-cyan-400 hover:text-cyan-300 transition-colors">(11) 94052-7609</a>
      </div>
    </footer>

  </div>
</template>

<script setup lang="ts">
const clockSvg = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>`
const checkSvg = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>`
const chipSvg = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 0 0 2.25-2.25V6.75a2.25 2.25 0 0 0-2.25-2.25H6.75A2.25 2.25 0 0 0 4.5 6.75v10.5a2.25 2.25 0 0 0 2.25 2.25Zm.75-12h9v9h-9v-9Z" /></svg>`
const trendSvg = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941" /></svg>`

const stats = [
  { icon: clockSvg, value: '24h', label: 'Atendimento automatizado' },
  { icon: checkSvg, value: '100%', label: 'Processos personalizados' },
  { icon: chipSvg, value: 'IA + n8n', label: 'Tecnologia aplicada' },
  { icon: trendSvg, value: 'Escala', label: 'Foco em crescimento' },
]

const funnelSvg = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 0 1-.659 1.591l-5.432 5.432a2.25 2.25 0 0 0-.659 1.591v2.927a2.25 2.25 0 0 1-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 0 0-.659-1.591L3.659 7.409A2.25 2.25 0 0 1 3 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0 1 12 3Z" /></svg>`
const chatSvg = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" /></svg>`
const cogSvg = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z" /><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg>`
const barSvg = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" /></svg>`

const services = [
  {
    icon: funnelSvg,
    title: 'Captação de Clientes',
    description:
      'Criamos estratégias de atração com tráfego pago, funis e posicionamento para gerar leads mais qualificados.',
  },
  {
    icon: chatSvg,
    title: 'Automação de Atendimento',
    description:
      'Implantamos atendimento com IA no WhatsApp para responder, qualificar e acelerar o fechamento de novos clientes.',
  },
  {
    icon: cogSvg,
    title: 'Automação de Processos',
    description:
      'Conectamos sistemas, organizamos fluxos e automatizamos tarefas repetitivas para sua operação ganhar velocidade.',
  },
  {
    icon: barSvg,
    title: 'Escala Estruturada',
    description:
      'Preparamos sua empresa para crescer com mais controle, previsibilidade e menos dependência do operacional.',
  },
]

const steps = [
  { number: '01', title: 'Diagnóstico', description: 'Entendemos a fundo o seu negócio, gargalos e oportunidades antes de propor qualquer solução.' },
  { number: '02', title: 'Estratégia', description: 'Desenhamos um plano personalizado com ferramentas, fluxos e metas claras para o seu contexto.' },
  { number: '03', title: 'Implementação', description: 'Executamos tudo com agilidade — automações, integrações e estrutura de captação no ar rapidamente.' },
  { number: '04', title: 'Resultado', description: 'Monitoramos os indicadores e ajustamos continuamente para garantir crescimento consistente.' },
]

const shieldSvg = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" /></svg>`
const lightSvg = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" /></svg>`
const usersSvg = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" /></svg>`
const wrenchSvg = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 0 0 4.486-6.336l-3.276 3.277a3.004 3.004 0 0 1-2.25-2.25l3.276-3.276a4.5 4.5 0 0 0-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437 1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008Z" /></svg>`
const eyeSvg = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.641 0-8.573-3.007-9.964-7.178Z" /><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg>`
const lockSvg = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" /></svg>`

const trusts = [
  { icon: shieldSvg, title: 'Sem contratos longos', description: 'Trabalhamos com transparência. Você não fica preso — resultados é o que mantém a parceria.' },
  { icon: lightSvg, title: 'Soluções sob medida', description: 'Nada de pacote genérico. Cada estratégia é construída especificamente para o seu negócio.' },
  { icon: usersSvg, title: 'Time especializado', description: 'Profissionais com experiência prática em tráfego, automação e inteligência artificial aplicada.' },
  { icon: wrenchSvg, title: 'Suporte contínuo', description: 'Não entregamos e sumimos. Acompanhamos, ajustamos e evoluímos junto com você.' },
  { icon: eyeSvg, title: 'Total visibilidade', description: 'Você acompanha cada ação, métrica e resultado em tempo real — sem caixas pretas.' },
  { icon: lockSvg, title: 'Foco em resultado', description: 'Nossa operação é orientada a números. Cada decisão é baseada em dados, não em achismo.' },
]
</script>