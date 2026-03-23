<template>
  <main class="min-h-screen pt-40 pb-28 px-8 md:px-16 bg-stone-950 text-white">
    <div class="grid grid-cols-1 md:grid-cols-12 gap-20">
      
      <div class="md:col-span-5 space-y-16">
        <h1 class="contact-title text-[8vw] md:text-[6vw] font-serif tracking-tighter leading-[0.8] italic text-white/90">
          Creemos <br/> juntos
        </h1>

        <div class="space-y-10 border-l border-white/10 pl-8">
          <div>
            <p class="text-[10px] uppercase tracking-[0.4em] text-stone-500 mb-2 font-bold">Oficina</p>
            <p class="text-xl font-light">El varillal 505 MCBO.</p>
          </div>
          <div>
            <p class="text-[10px] uppercase tracking-[0.4em] text-stone-500 mb-2 font-bold">Contacto Directo</p>
            <p class="text-xl font-light">info@archivault.arch</p>
            <p class="text-xl font-light">+58 23123523123</p>
          </div>
        </div>
      </div>

      <div class="md:col-span-7">
        <form @submit.prevent class="space-y-12">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div class="group relative">
              <label class="text-[10px] uppercase tracking-[0.3em] text-stone-500 transition-colors group-focus-within:text-white">Nombre</label>
              <input type="text" class="w-full bg-transparent border-b border-white/20 py-4 outline-none focus:border-white transition-colors font-light" placeholder="Tu nombre completo">
            </div>
            <div class="group relative">
              <label class="text-[10px] uppercase tracking-[0.3em] text-stone-500 transition-colors group-focus-within:text-white">Email</label>
              <input type="email" class="w-full bg-transparent border-b border-white/20 py-4 outline-none focus:border-white transition-colors font-light" placeholder="email@ejemplo.com">
            </div>
          </div>

          <div class="group relative">
            <label class="text-[10px] uppercase tracking-[0.3em] text-stone-500 transition-colors group-focus-within:text-white">Mensaje</label>
            <textarea rows="4" class="w-full bg-transparent border-b border-white/20 py-4 outline-none focus:border-white transition-colors font-light resize-none" placeholder="Cuéntanos sobre tu proyecto..."></textarea>
          </div>

          <button class="submit-btn group relative px-16 py-5 overflow-hidden border border-white/20 text-white transition-all hover:border-white w-full md:w-auto">
            <span class="relative z-10 text-[10px] uppercase tracking-[0.5em] font-bold">Enviar Mensaje</span>
            <div class="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 cubic-bezier(0.19, 1, 0.22, 1)"></div>
          </button>
        </form>
      </div>
    </div>
  </main>
</template>

<style scoped>
.contact-title {
  line-height: 1.1;
}

.submit-btn:hover span {
  color: #0c0a09;
}

@media (max-width: 768px) {
  .contact-title {
    line-height: 0.9;
  }
}
</style>