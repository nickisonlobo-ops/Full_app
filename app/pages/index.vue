<template>
  <div class="bg-[#05080F] text-white font-sans">
    <!-- Navbar -->
    <nav class="fixed top-0 inset-x-0 z-50 bg-[#05080F]/85 backdrop-blur-md border-b border-[#1A2A45]">
      <div class="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        <img src="/logo.png" alt="Expand" class="h-5 w-auto object-contain" draggable="false" />
        <a
          href="https://wa.me/5511940527609?text=Ol%C3%A1%2C%20vi%20no%20site%20sobre%20o%20diagn%C3%B3stico%20gratuito.%0A%0AQuero%20entender%20como%20melhorar%20meu%20neg%C3%B3cio."
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-emerald-500 font-semibold text-sm hover:opacity-90 transition-opacity"
        >
          Solicitar diagnóstico
        </a>
      </div>
    </nav>

    <!-- Hero -->
    <header class="relative flex flex-col items-center justify-center min-h-screen px-6 pb-20 text-center overflow-hidden pt-32">
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-blue-600/15 blur-[150px] pointer-events-none"></div>
      <div class="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full bg-cyan-500/[0.07] blur-[120px] pointer-events-none"></div>
      <div class="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] rounded-full bg-violet-700/10 blur-[100px] pointer-events-none"></div>
      <div class="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.04)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none"></div>
      <div class="scan-beam pointer-events-none"></div>

      <div class="relative z-10 max-w-4xl mx-auto">
        <span class="inline-flex items-center gap-2 px-4 py-1.5 mb-6 text-xs font-mono font-semibold tracking-widest uppercase rounded-lg border border-cyan-500/30 bg-cyan-950/50 text-cyan-400 shadow-[0_0_24px_rgba(6,182,212,0.12)]">
          <span class="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_rgba(34,211,238,0.9)]"></span>
          <span class="text-cyan-700">IA //</span>&nbsp;Expansão de Negócios
        </span>

        <div class="flex items-center justify-center gap-3 mb-7">
          <div class="flex -space-x-2.5">
            <span class="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-xs font-bold text-white ring-2 ring-[#05080F]">R</span>
            <span class="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-xs font-bold text-white ring-2 ring-[#05080F]">C</span>
            <span class="w-8 h-8 rounded-full bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center text-xs font-bold text-white ring-2 ring-[#05080F]">F</span>
            <span class="w-8 h-8 rounded-full bg-gradient-to-br from-amber-500 to-rose-500 flex items-center justify-center text-xs font-bold text-white ring-2 ring-[#05080F]">+</span>
          </div>
          <p class="text-sm text-slate-400">
            <strong class="text-white">80+ empresas</strong> atendidas pela Expand
          </p>
        </div>

        <h1 class="section-title text-5xl md:text-7xl font-extrabold leading-tight mb-6 tracking-tight">
          Estruturamos negócios para<br />
          <span class="bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
            vender mais e crescer com previsibilidade
          </span>
        </h1>

        <p class="reveal text-lg md:text-xl text-slate-400 mb-10 max-w-3xl mx-auto leading-relaxed">
          Atraia mais clientes, automatize o atendimento e organize sua operação para escalar com mais controle.
        </p>

        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://wa.me/5511940527609?text=Ol%C3%A1%2C%20vi%20no%20site%20sobre%20o%20diagn%C3%B3stico%20gratuito.%0A%0AQuero%20entender%20como%20melhorar%20meu%20neg%C3%B3cio."
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-gradient-to-r from-blue-600 to-emerald-500 hover:opacity-90 rounded-xl font-semibold text-lg transition-opacity shadow-lg shadow-blue-900/30"
          >
            <svg class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            Solicitar diagnóstico gratuito
          </a>

          <a
            href="#como-funciona"
            class="inline-flex items-center justify-center px-8 py-4 border border-[#1A2A45] hover:border-cyan-700 hover:bg-[#0C1628] rounded-xl font-semibold text-lg transition-colors text-slate-300"
          >
            Ver como funciona
          </a>
        </div>

        <p class="reveal mt-6 text-sm text-slate-500 flex flex-wrap justify-center items-center gap-x-5 gap-y-1.5">
          <span class="flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0"></span>
            Sem compromisso
          </span>
          <span class="flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0"></span>
            Resposta em minutos
          </span>
          <span class="flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0"></span>
            Diagnóstico gratuito
          </span>
        </p>
      </div>

      <!-- AI Terminal decoration -->
      <div class="absolute top-[28%] right-8 xl:right-20 hidden lg:block pointer-events-none z-0">
        <div class="font-mono text-[11px] leading-relaxed border border-cyan-900/40 rounded-xl px-4 py-3 bg-[#020810]/80 backdrop-blur-sm shadow-[0_0_40px_rgba(6,182,212,0.07),inset_0_1px_0_rgba(6,182,212,0.06)]">
          <div class="flex items-center gap-1.5 mb-2.5 pb-2 border-b border-cyan-900/30">
            <span class="w-2 h-2 rounded-full bg-red-500/50"></span>
            <span class="w-2 h-2 rounded-full bg-yellow-500/50"></span>
            <span class="w-2 h-2 rounded-full bg-emerald-500/50"></span>
            <span class="ml-2 text-[10px] text-cyan-900">expand.ai ~ session</span>
          </div>
          <p class="text-cyan-500/70">$ init --mode=growth</p>
          <p class="text-slate-700 text-[10px]">→ scanning business data...</p>
          <p class="text-emerald-400/60">✓ AI pipeline activated</p>
          <p class="text-slate-700 text-[10px]">→ optimizing lead flow...</p>
          <p class="text-cyan-400/70">✓ 3x more qualified leads</p>
          <p class="text-slate-700 text-[10px]">→ automating ops...</p>
          <p class="text-cyan-500/70 flex items-center gap-1">$ scale --auto<span class="terminal-cursor ml-0.5">▋</span></p>
        </div>
      </div>

      <!-- Neural network decoration -->
      <div class="absolute left-4 xl:left-14 top-1/2 -translate-y-1/2 hidden xl:block pointer-events-none z-0">
        <svg width="180" height="200" viewBox="0 0 180 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="90" cy="100" r="6" fill="#06b6d4" opacity="0.7"/>
          <circle cx="30" cy="50" r="4" fill="#3b82f6" opacity="0.6"/>
          <circle cx="150" cy="50" r="4" fill="#3b82f6" opacity="0.6"/>
          <circle cx="15" cy="120" r="4" fill="#6366f1" opacity="0.5"/>
          <circle cx="165" cy="120" r="4" fill="#6366f1" opacity="0.5"/>
          <circle cx="50" cy="170" r="4" fill="#10b981" opacity="0.6"/>
          <circle cx="130" cy="170" r="4" fill="#10b981" opacity="0.6"/>
          <circle cx="60" cy="20" r="3" fill="#06b6d4" opacity="0.4"/>
          <circle cx="120" cy="20" r="3" fill="#06b6d4" opacity="0.4"/>
          <line x1="90" y1="100" x2="30" y2="50" stroke="#06b6d4" stroke-width="0.8" opacity="0.4"/>
          <line x1="90" y1="100" x2="150" y2="50" stroke="#06b6d4" stroke-width="0.8" opacity="0.4"/>
          <line x1="90" y1="100" x2="15" y2="120" stroke="#6366f1" stroke-width="0.8" opacity="0.35"/>
          <line x1="90" y1="100" x2="165" y2="120" stroke="#6366f1" stroke-width="0.8" opacity="0.35"/>
          <line x1="90" y1="100" x2="50" y2="170" stroke="#10b981" stroke-width="0.8" opacity="0.35"/>
          <line x1="90" y1="100" x2="130" y2="170" stroke="#10b981" stroke-width="0.8" opacity="0.35"/>
          <line x1="30" y1="50" x2="60" y2="20" stroke="#3b82f6" stroke-width="0.5" opacity="0.25"/>
          <line x1="150" y1="50" x2="120" y2="20" stroke="#3b82f6" stroke-width="0.5" opacity="0.25"/>
          <line x1="30" y1="50" x2="15" y2="120" stroke="#3b82f6" stroke-width="0.5" opacity="0.25"/>
          <line x1="150" y1="50" x2="165" y2="120" stroke="#3b82f6" stroke-width="0.5" opacity="0.25"/>
          <circle cx="90" cy="100" r="22" stroke="#06b6d4" stroke-width="0.5" opacity="0.2" stroke-dasharray="3 6"/>
          <circle cx="90" cy="100" r="50" stroke="#3b82f6" stroke-width="0.3" opacity="0.1" stroke-dasharray="2 8"/>
        </svg>
      </div>

      <div class="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#05080F] to-transparent pointer-events-none"></div>
    </header>

    <!-- Stats -->
    <section class="py-20 px-6 bg-[#080E1A] border-y border-[#1A2A45]">
      <div class="max-w-5xl mx-auto">
        <span class="reveal block text-center font-mono text-cyan-400 text-xs tracking-widest uppercase mb-4">
          <span class="opacity-30">[</span> Resultados <span class="opacity-30">]</span>
        </span>
        <h2 class="section-title text-3xl md:text-5xl font-bold text-center mb-16 tracking-tight">
          Resultados que a estrutura certa pode gerar
        </h2>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div v-for="(stat, i) in stats" :key="stat.label" class="reveal flex flex-col items-center gap-3 text-center" :style="{ transitionDelay: i * 120 + 'ms' }">
            <div class="w-10 h-10 text-cyan-400 mx-auto" v-html="stat.icon"></div>
            <p class="text-4xl font-extrabold font-mono tabular-nums text-white">{{ stat.value }}</p>
            <p class="text-slate-400 text-sm">{{ stat.label }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Services -->
    <section id="servicos" class="scroll-mt-24 py-24 px-6 bg-[#05080F]">
      <div class="max-w-5xl mx-auto">
        <span class="reveal block text-center font-mono text-cyan-400 text-xs tracking-widest uppercase mb-4">
          <span class="opacity-30">[</span> O que fazemos <span class="opacity-30">]</span>
        </span>
        <h2 class="section-title text-3xl md:text-5xl font-bold text-center mb-4 tracking-tight">Soluções para destravar seu crescimento</h2>
        <p class="reveal text-slate-400 text-center mb-16 max-w-2xl mx-auto">
          Criamos soluções para atrair clientes, automatizar processos e preparar sua empresa para crescer com mais eficiência e previsibilidade.
        </p>

        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="(service, i) in services"
            :key="service.title"
            class="tech-card reveal group relative bg-[#0C1628] rounded-2xl p-7 border border-[#1A2A45] hover:border-cyan-800 transition-all duration-300 overflow-hidden"
            :style="{ transitionDelay: i * 120 + 'ms' }"
          >
            <div class="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div class="flex items-center gap-3 mb-3">
              <div class="w-9 h-9 text-cyan-400 shrink-0" v-html="service.icon"></div>
              <h3 class="text-base font-bold text-white">{{ service.title }}</h3>
            </div>
            <p class="text-slate-400 text-sm leading-relaxed">{{ service.description }}</p>
          </div>
        </div>

        <div class="reveal mt-12 text-center">
          <a
            href="https://wa.me/5511940527609?text=Ol%C3%A1%2C%20vi%20no%20site%20sobre%20o%20diagn%C3%B3stico%20gratuito.%0A%0AQuero%20entender%20como%20melhorar%20meu%20neg%C3%B3cio."
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2.5 px-8 py-4 bg-gradient-to-r from-blue-600 to-emerald-500 hover:opacity-90 rounded-xl font-semibold text-lg transition-opacity shadow-lg shadow-blue-900/30"
          >
            <svg class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            Quero estruturar meu negócio
          </a>
        </div>
      </div>
    </section>

    <!-- How it works -->
    <section id="como-funciona" class="scroll-mt-24 py-24 px-6 bg-[#080E1A] border-y border-[#1A2A45]">
      <div class="max-w-5xl mx-auto">
        <span class="reveal block text-center font-mono text-cyan-400 text-xs tracking-widest uppercase mb-4">
          <span class="opacity-30">[</span> Metodologia <span class="opacity-30">]</span>
        </span>
        <h2 class="section-title text-3xl md:text-5xl font-bold text-center mb-4 tracking-tight">Como funciona</h2>
        <p class="reveal text-slate-400 text-center mb-16 max-w-xl mx-auto">
          Um processo claro, direto e com resultados mensuráveis em cada etapa.
        </p>

        <div class="relative">
          <div class="hidden md:block absolute top-8 left-[10%] right-[10%] h-px bg-gradient-to-r from-blue-600/40 via-cyan-500/40 to-emerald-500/40"></div>

          <div class="grid md:grid-cols-4 gap-10">
            <div v-for="(step, i) in steps" :key="step.number" class="reveal flex flex-col items-center text-center" :style="{ transitionDelay: i * 120 + 'ms' }">
              <div class="relative z-10 w-16 h-16 rounded-full flex items-center justify-center mb-6 bg-gradient-to-br from-blue-600 to-emerald-500 ring-4 ring-[#080E1A] shadow-[0_0_28px_rgba(59,130,246,0.5),0_0_60px_rgba(59,130,246,0.15)]">
                <span class="text-white font-extrabold text-lg">{{ step.number }}</span>
              </div>
              <h3 class="text-base font-bold mb-2">{{ step.title }}</h3>
              <p class="text-slate-400 text-sm leading-relaxed">{{ step.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="py-24 px-6 bg-[#05080F]">
      <div class="max-w-5xl mx-auto">
        <span class="reveal block text-center font-mono text-cyan-400 text-xs tracking-widest uppercase mb-4">
          <span class="opacity-30">[</span> Depoimentos <span class="opacity-30">]</span>
        </span>
        <h2 class="section-title text-3xl md:text-5xl font-bold text-center mb-4 tracking-tight">O que dizem nossos clientes</h2>

        <div class="reveal flex items-center justify-center gap-3 mb-5">
          <div class="flex gap-0.5">
            <svg v-for="s in 5" :key="s" class="w-5 h-5 fill-amber-400" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          </div>
          <span class="text-white font-semibold">4.9/5</span>
          <span class="text-slate-500 text-sm">baseado em 80+ avaliações</span>
        </div>

        <p class="reveal text-slate-400 text-center mb-16 max-w-xl mx-auto">
          Resultados reais de empresas que decidiram crescer com estrutura.
        </p>

        <div class="grid md:grid-cols-3 gap-6">
          <div
            v-for="(testimonial, i) in testimonials"
            :key="testimonial.name"
            class="reveal group relative flex flex-col gap-5 p-7 rounded-2xl bg-[#0C1628] border border-[#1A2A45] hover:border-cyan-800 transition-all duration-300 overflow-hidden"
            :style="{ transitionDelay: i * 150 + 'ms' }"
          >
            <div class="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

            <div class="flex gap-1">
              <svg v-for="i in 5" :key="i" class="w-4 h-4 fill-amber-400" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </div>

            <p class="text-slate-300 text-sm leading-relaxed flex-1">&ldquo;{{ testimonial.text }}&rdquo;</p>

            <div class="flex items-center gap-3 pt-4 border-t border-[#1A2A45]">
              <div
                class="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0 text-white"
                :style="{ background: testimonial.avatarBg }"
              >
                {{ testimonial.initials }}
              </div>
              <div>
                <p class="text-sm font-bold text-white">{{ testimonial.name }}</p>
                <p class="text-xs text-slate-500">{{ testimonial.role }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Trust -->
    <section class="py-24 px-6 bg-[#080E1A] border-y border-[#1A2A45]">
      <div class="max-w-5xl mx-auto">
        <span class="reveal block text-center font-mono text-cyan-400 text-xs tracking-widest uppercase mb-4">
          <span class="opacity-30">[</span> Por que nós <span class="opacity-30">]</span>
        </span>
        <h2 class="section-title text-3xl md:text-5xl font-bold text-center mb-16 tracking-tight">O que nos diferencia</h2>

        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="(trust, i) in trusts"
            :key="trust.title"
            class="tech-card reveal p-6 rounded-2xl bg-[#0C1628] border border-[#1A2A45] hover:border-cyan-800 transition-colors"
            :style="{ transitionDelay: i * 120 + 'ms' }"
          >
            <div class="flex items-center gap-3 mb-3">
              <div class="w-9 h-9 text-cyan-400 shrink-0" v-html="trust.icon"></div>
              <h3 class="text-sm font-bold text-white">{{ trust.title }}</h3>
            </div>
            <p class="text-slate-400 text-sm leading-relaxed">{{ trust.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Coverage + Digital -->
    <section class="py-24 px-6 bg-[#05080F] border-y border-[#1A2A45]">
      <div class="max-w-5xl mx-auto">
        <span class="reveal block text-center font-mono text-cyan-400 text-xs tracking-widest uppercase mb-4">
          <span class="opacity-30">[</span> Cobertura Nacional <span class="opacity-30">]</span>
        </span>
        <h2 class="section-title text-3xl md:text-5xl font-bold text-center mb-4 tracking-tight">Atendemos empresas em todo o Brasil</h2>
        <p class="reveal text-slate-400 text-center mb-16 max-w-2xl mx-auto">
          Operação 100% digital, com agilidade, proximidade e acompanhamento próximo em qualquer estado.
        </p>

        <div class="flex flex-col lg:flex-row items-center gap-12">
          <div class="reveal relative lg:w-1/2 flex justify-center group">
            <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-emerald-600/10 blur-[100px] pointer-events-none transition-all duration-700 group-hover:bg-emerald-500/20 group-hover:scale-110"></div>
            <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 rounded-full bg-blue-700/10 blur-[70px] pointer-events-none"></div>

            <img
              :src="brazilMapSrc"
              alt="Mapa do Brasil"
              class="relative z-10 w-full max-w-[320px] md:max-w-[380px] object-contain drop-shadow-[0_20px_60px_rgba(16,185,129,0.25)] transition-all duration-500 group-hover:drop-shadow-[0_30px_80px_rgba(16,185,129,0.45)] group-hover:scale-105 group-hover:-translate-y-2 select-none"
              draggable="false"
            />
          </div>

          <div class="lg:w-1/2 flex flex-col gap-5">
            <p class="reveal text-lg text-slate-300 leading-relaxed">
              Nossa estrutura permite atender empresas nos
              <strong class="text-white">27 estados</strong>
              com uma operação remota, organizada e eficiente, mantendo proximidade no atendimento e velocidade na execução.
            </p>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
              <div
                v-for="(region, i) in regions"
                :key="region.name"
                class="reveal flex items-center gap-3 px-4 py-3 rounded-xl bg-[#0C1628] border border-[#1A2A45] hover:border-cyan-800/60 hover:bg-[#0f1e3a] transition-all duration-200 cursor-default"
                :style="{ transitionDelay: i * 80 + 'ms' }"
              >
                <span
                  class="w-2.5 h-2.5 rounded-full shrink-0"
                  :style="{ backgroundColor: region.color, boxShadow: `0 0 8px ${region.color}` }"
                ></span>
                <div>
                  <p class="text-sm font-bold text-white">{{ region.name }}</p>
                  <p class="text-xs text-slate-400">{{ region.states }}</p>
                </div>
              </div>
            </div>

            <div class="reveal mt-4 grid grid-cols-3 items-center gap-0 p-5 rounded-2xl bg-gradient-to-r from-blue-900/30 to-cyan-900/20 border border-cyan-900/40">
              <div class="text-center">
                <p class="text-3xl font-extrabold bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">27</p>
                <p class="text-slate-400 text-xs mt-1">estados atendidos</p>
              </div>
              <div class="text-center border-x border-[#1A2A45]">
                <p class="text-3xl font-extrabold bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">5</p>
                <p class="text-slate-400 text-xs mt-1">regiões cobertas</p>
              </div>
              <div class="text-center">
                <p class="text-3xl font-extrabold bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">100%</p>
                <p class="text-slate-400 text-xs mt-1">operação digital</p>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
              <div v-for="(benefit, i) in digitalBenefits" :key="benefit.title" class="reveal rounded-2xl bg-[#0C1628] border border-[#1A2A45] p-5" :style="{ transitionDelay: i * 120 + 'ms' }">
                <div class="flex items-center gap-3 mb-3">
                  <div class="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" :class="benefit.iconBg">
                    <div class="w-5 h-5" :class="benefit.iconColor" v-html="benefit.icon"></div>
                  </div>
                  <h3 class="text-sm font-bold text-white">{{ benefit.title }}</h3>
                </div>
                <p class="text-slate-400 text-sm leading-relaxed">{{ benefit.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="py-24 px-6 bg-[#080E1A] border-y border-[#1A2A45]">
      <div class="max-w-3xl mx-auto">
        <span class="reveal block text-center font-mono text-cyan-400 text-xs tracking-widest uppercase mb-4">
          <span class="opacity-30">[</span> Dúvidas frequentes <span class="opacity-30">]</span>
        </span>
        <h2 class="section-title text-3xl md:text-5xl font-bold text-center mb-16 tracking-tight">Perguntas frequentes</h2>

        <div class="divide-y divide-[#1A2A45]">
          <div v-for="(faq, i) in faqs" :key="i" class="reveal py-5" :style="{ transitionDelay: i * 80 + 'ms' }">
            <button
              class="flex w-full items-center justify-between gap-4 text-left group"
              @click="openFaq = openFaq === i ? null : i"
            >
              <span class="font-semibold text-white group-hover:text-cyan-400 transition-colors">
                {{ faq.q }}
              </span>

              <svg
                class="shrink-0 w-5 h-5 text-cyan-400 transition-transform duration-300"
                :class="{ 'rotate-45': openFaq === i }"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="M12 5v14M5 12h14" stroke-linecap="round" />
              </svg>
            </button>

            <div v-show="openFaq === i" class="pt-3 pb-1 text-slate-400 text-sm leading-relaxed">
              {{ faq.a }}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section
      id="contato"
      class="scroll-mt-24 relative py-28 px-6 overflow-hidden text-center bg-[#05080F] border-t border-[#1A2A45]"
    >
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-blue-700/25 blur-[110px] pointer-events-none"></div>
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[200px] rounded-full bg-emerald-600/15 blur-[80px] pointer-events-none"></div>

      <div class="relative z-10 max-w-2xl mx-auto">
        <h2 class="section-title text-3xl md:text-5xl font-bold mb-6 tracking-tight">
          Pronto para estruturar<br />
          <span class="bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
            seu crescimento?
          </span>
        </h2>

        <p class="reveal text-slate-400 mb-10 text-lg">
          Receba um diagnóstico gratuito e veja o que faz sentido implementar no seu negócio, sem compromisso.
        </p>

        <a
          href="https://wa.me/5511940527609?text=Ol%C3%A1%2C%20vi%20no%20site%20sobre%20o%20diagn%C3%B3stico%20gratuito.%0A%0AQuero%20entender%20como%20melhorar%20meu%20neg%C3%B3cio."
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-blue-600 to-emerald-500 font-bold text-lg rounded-xl hover:opacity-90 transition-opacity shadow-xl shadow-blue-900/30"
        >
          <svg class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
          Solicitar diagnóstico gratuito
        </a>

        <p class="reveal mt-6 text-sm text-slate-500 flex flex-wrap justify-center gap-x-6 gap-y-1">
          <span>✓ Diagnóstico gratuito</span>
          <span>✓ Sem compromisso</span>
          <span>✓ Resposta em minutos</span>
        </p>
      </div>
    </section>

    <!-- Footer -->
    <footer class="py-10 px-6 bg-[#05080F] border-t border-[#1A2A45]">
      <div class="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
        <img src="/logo.png" alt="Expand" class="h-8 w-auto object-contain" draggable="false" />
        <p class="text-slate-500 text-sm leading-relaxed">
          © 2026 Expand Expansão de Negócios. Todos os direitos reservados.
        </p>
        <a
          href="https://wa.me/5511940527609?text=Ol%C3%A1%2C%20vi%20no%20site%20sobre%20o%20diagn%C3%B3stico%20gratuito.%0A%0AQuero%20entender%20como%20melhorar%20meu%20neg%C3%B3cio."
          target="_blank"
          rel="noopener noreferrer"
          class="text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          (11) 94052-7609
        </a>
      </div>
    </footer>

    <!-- Floating WhatsApp -->
    <a
      href="https://wa.me/5511940527609?text=Ol%C3%A1%2C%20vi%20no%20site%20sobre%20o%20diagn%C3%B3stico%20gratuito.%0A%0AQuero%20entender%20como%20melhorar%20meu%20neg%C3%B3cio."
      target="_blank"
      rel="noopener noreferrer"
      class="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3.5 bg-[#25D366] hover:bg-[#20bf5c] text-white font-semibold rounded-full shadow-2xl shadow-black/40 transition-all duration-300 hover:scale-105"
      aria-label="Falar no WhatsApp"
    >
      <svg class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
      </svg>
      <span class="hidden sm:inline text-sm">Falar no WhatsApp</span>
    </a>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const clockSvg = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>`
const checkSvg = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>`
const chipSvg = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 0 0 2.25-2.25V6.75a2.25 2.25 0 0 0-2.25-2.25H6.75A2.25 2.25 0 0 0 4.5 6.75v10.5a2.25 2.25 0 0 0 2.25 2.25Zm.75-12h9v9h-9v-9Z" /></svg>`
const trendSvg = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941" /></svg>`
const globeSvg = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" /></svg>`
const boltSvg = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" /></svg>`
const growthSvg = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941" /></svg>`
const usersSvg = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" /></svg>`

const stats = [
  { icon: trendSvg, value: '80+', label: 'Empresas atendidas' },
  { icon: checkSvg, value: '3x', label: 'Mais leads com estrutura comercial' },
  { icon: clockSvg, value: '40h', label: 'Economizadas por semana com automação' },
  { icon: chipSvg, value: '60 dias', label: 'Prazo médio para ganho operacional' },
]

const funnelSvg = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 0 1-.659 1.591l-5.432 5.432a2.25 2.25 0 0 0-.659 1.591v2.927a2.25 2.25 0 0 1-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 0 0-.659-1.591L3.659 7.409A2.25 2.25 0 0 1 3 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0 1 12 3Z" /></svg>`
const chatSvg = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" /></svg>`
const cogSvg = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z" /><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg>`
const barSvg = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" /></svg>`

const services = [
  {
    icon: funnelSvg,
    title: 'Captação de Clientes',
    description: 'Criamos estratégias com tráfego pago, funis e posicionamento para gerar leads mais qualificados.',
  },
  {
    icon: chatSvg,
    title: 'Automação de Atendimento',
    description: 'Implantamos IA no WhatsApp para responder, qualificar e acelerar o fechamento de novos clientes.',
  },
  {
    icon: cogSvg,
    title: 'Automação de Processos',
    description: 'Conectamos sistemas, organizamos fluxos e automatizamos tarefas para ganhar velocidade operacional.',
  },
  {
    icon: barSvg,
    title: 'Escala Estruturada',
    description: 'Preparamos sua empresa para crescer com mais controle, previsibilidade e menos dependência operacional.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Diagnóstico',
    description: 'Entendemos a fundo o seu negócio, gargalos e oportunidades antes de propor qualquer solução.',
  },
  {
    number: '02',
    title: 'Estratégia',
    description: 'Desenhamos um plano personalizado com ferramentas, fluxos e metas claras para o seu contexto.',
  },
  {
    number: '03',
    title: 'Implementação',
    description: 'Executamos tudo com agilidade — automações, integrações e estrutura de captação no ar rapidamente.',
  },
  {
    number: '04',
    title: 'Resultado',
    description: 'Monitoramos os indicadores e ajustamos continuamente para garantir crescimento consistente.',
  },
]

const lightSvg = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" /></svg>`
const wrenchSvg = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 0 0 4.486-6.336l-3.276 3.277a3.004 3.004 0 0 1-2.25-2.25l3.276-3.276a4.5 4.5 0 0 0-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437 1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008Z" /></svg>`
const eyeSvg = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.641 0-8.573-3.007-9.964-7.178Z" /><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg>`
const targetSvg = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M15 15l6 6m-11-1.5a7.5 7.5 0 1 1 5.303-2.197A7.5 7.5 0 0 1 10 19.5Z" /><path stroke-linecap="round" stroke-linejoin="round" d="M10 7.5v5h3.75" /></svg>`

const trusts = [
  { icon: lightSvg, title: 'Soluções sob medida', description: 'Nada de pacote genérico. Cada estratégia é construída especificamente para o seu negócio.' },
  { icon: usersSvg, title: 'Time especializado', description: 'Profissionais com experiência prática em tráfego, automação e inteligência artificial aplicada.' },
  { icon: wrenchSvg, title: 'Suporte contínuo', description: 'Não entregamos e sumimos. Acompanhamos, ajustamos e evoluímos junto com você.' },
  { icon: targetSvg, title: 'Foco em resultado', description: 'Nossa operação é orientada a números. Cada decisão é baseada em dados, não em achismo.' },
]

const digitalBenefits = [
  {
    icon: globeSvg,
    title: 'Sem barreiras geográficas',
    description: 'Atendemos qualquer empresa, em qualquer estado, sem limitação de localização.',
    iconBg: 'bg-emerald-500/10',
    iconColor: 'text-emerald-400',
  },
  {
    icon: boltSvg,
    title: 'Atendimento mais ágil',
    description: 'Processos digitais que eliminam burocracia e reduzem o tempo de resposta.',
    iconBg: 'bg-cyan-500/10',
    iconColor: 'text-cyan-400',
  },
  {
    icon: growthSvg,
    title: 'Operação escalável',
    description: 'Estrutura pensada para crescer junto com o seu negócio, sem inflar a operação na mesma proporção.',
    iconBg: 'bg-blue-500/10',
    iconColor: 'text-blue-400',
  },
  {
    icon: usersSvg,
    title: 'Proximidade mesmo à distância',
    description: 'Acompanhamento próximo, comunicação constante e entregas transparentes em cada etapa.',
    iconBg: 'bg-violet-500/10',
    iconColor: 'text-violet-400',
  },
]

const brazilMapSrc = '/brazil-map.png'

const regions = [
  { name: 'Norte', states: 'AM · PA · RO · AC · RR · AP · TO', color: '#10B981' },
  { name: 'Nordeste', states: 'MA · PI · CE · RN · PB · PE · AL · SE · BA', color: '#06B6D4' },
  { name: 'Centro-Oeste', states: 'MT · MS · GO · DF', color: '#F59E0B' },
  { name: 'Sudeste', states: 'SP · RJ · MG · ES', color: '#A78BFA' },
  { name: 'Sul', states: 'PR · SC · RS', color: '#F472B6' },
]

const testimonials = [
  {
    name: 'Rodrigo Mendes',
    role: 'CEO — Construtora Mendes & Filhos',
    initials: 'RM',
    avatarBg: 'linear-gradient(135deg,#2563eb,#06b6d4)',
    text: 'Em menos de 60 dias a Expand estruturou todo o nosso funil de vendas e implantou atendimento automático no WhatsApp. Triplicamos os leads qualificados sem contratar mais ninguém.',
  },
  {
    name: 'Camila Souza',
    role: 'Diretora Comercial — EduTech Aprendê',
    initials: 'CS',
    avatarBg: 'linear-gradient(135deg,#059669,#06b6d4)',
    text: 'A automação implementada nos poupou mais de 40 horas de trabalho manual por semana. Hoje minha equipe foca 100% em vendas, não em tarefas operacionais.',
  },
  {
    name: 'Felipe Andrade',
    role: 'Sócio-fundador — Clínica Andrade',
    initials: 'FA',
    avatarBg: 'linear-gradient(135deg,#7c3aed,#2563eb)',
    text: 'Hoje temos agendamento automático, redução de faltas e muito mais previsibilidade na receita mensal. Não imaginava que uma clínica podia se beneficiar tanto de IA.',
  },
]

const openFaq = ref<number | null>(null)

const faqs = [
  {
    q: 'Quanto tempo leva para ver resultados?',
    a: 'A maioria dos clientes começa a perceber ganhos entre 30 e 60 dias. Já nas primeiras semanas, as automações implantadas reduzem trabalho manual e melhoram a qualificação dos leads.',
  },
  {
    q: 'Vocês atendem meu tipo de empresa?',
    a: 'Atendemos negócios B2B e B2C de diferentes segmentos, especialmente empresas que precisam vender mais, organizar processos e ganhar escala operacional.',
  },
  {
    q: 'Preciso trocar meus sistemas atuais?',
    a: 'Não necessariamente. Sempre que possível, aproveitamos a estrutura que você já usa e conectamos as ferramentas certas para melhorar a operação.',
  },
  {
    q: 'Como funciona o diagnóstico inicial?',
    a: 'A primeira conversa é gratuita e sem compromisso. Nela entendemos seu momento, identificamos gargalos e mostramos o que faz sentido implementar.',
  },
  {
    q: 'Vocês atendem empresas fora de São Paulo?',
    a: 'Sim. Nossa operação é 100% digital, então conseguimos atender empresas em qualquer estado do Brasil com proximidade e agilidade.',
  },
]

onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.2 }
  )
  document.querySelectorAll('.section-title, .reveal').forEach((el) => observer.observe(el))
})
</script>

<style scoped>
/* ── Reveal animations ─────────────────── */
.section-title {
  opacity: 0;
  transform: translateY(28px);
  transition:
    opacity 0.65s cubic-bezier(0.16, 1, 0.3, 1),
    transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
}

.section-title.in-view {
  opacity: 1;
  transform: translateY(0);
  animation: titleGlow 1.8s ease 0.35s forwards;
}

@keyframes titleGlow {
  0%   { filter: brightness(1) drop-shadow(0 0 0px transparent); }
  35%  { filter: brightness(1.2) drop-shadow(0 0 30px rgba(6,182,212,0.65)) drop-shadow(0 0 12px rgba(139,92,246,0.35)); }
  100% { filter: brightness(1) drop-shadow(0 0 0px transparent); }
}

.reveal {
  opacity: 0;
  transform: translateY(24px);
  transition:
    opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1),
    transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

.reveal.in-view {
  opacity: 1;
  transform: translateY(0);
}

/* ── Scan beam ─────────────────────────── */
@keyframes scanDown {
  0%   { top: -2px; opacity: 0; }
  3%   { opacity: 1; }
  97%  { opacity: 1; }
  100% { top: 100%; opacity: 0; }
}

.scan-beam {
  position: absolute;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(6, 182, 212, 0.55) 30%,
    rgba(139, 92, 246, 0.4) 65%,
    transparent 100%
  );
  animation: scanDown 10s linear infinite;
  z-index: 1;
}

/* ── Tech card corner brackets ─────────── */
.tech-card {
  position: relative;
}

.tech-card::before,
.tech-card::after {
  content: '';
  position: absolute;
  width: 13px;
  height: 13px;
  border-color: rgba(6, 182, 212, 0.3);
  border-style: solid;
  transition: border-color 0.3s ease, width 0.3s ease, height 0.3s ease;
  pointer-events: none;
  z-index: 10;
}

.tech-card:hover::before,
.tech-card:hover::after {
  border-color: rgba(6, 182, 212, 0.75);
  width: 17px;
  height: 17px;
}

.tech-card::before {
  top: 7px;
  left: 7px;
  border-width: 1px 0 0 1px;
}

.tech-card::after {
  bottom: 7px;
  right: 7px;
  border-width: 0 1px 1px 0;
}

/* ── Terminal cursor blink ─────────────── */
.terminal-cursor {
  display: inline-block;
  color: rgba(6, 182, 212, 0.85);
  animation: blink 1.1s step-end infinite;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0; }
}
</style>