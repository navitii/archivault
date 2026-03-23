<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const cursor = ref(null)

const moveCursor = (e) => {
  if (cursor.value) {
    window.requestAnimationFrame(() => {
      cursor.value.style.left = `${e.clientX}px`
      cursor.value.style.top = `${e.clientY}px`
      cursor.value.style.opacity = "1"
    })
  }
}

onMounted(() => {
  window.addEventListener('mousemove', moveCursor)
})

onUnmounted(() => {
  window.removeEventListener('mousemove', moveCursor)
})
</script>

<template>
  <div class="min-h-screen font-sans selection:bg-stone-500/30">
    
    <nav class="fixed top-0 w-full z-50 px-6 md:px-12 py-8 flex justify-between items-center mix-blend-difference text-white">
      <router-link to="/" class="text-2xl font-serif italic tracking-tighter">
        Archi.Vault
      </router-link>

      <div class="hidden md:flex space-x-12 text-[10px] uppercase tracking-[0.4em] font-bold">
        <router-link to="/" class="hover:text-stone-400 transition-colors">Proyectos</router-link>
        <router-link to="/estudio" class="hover:text-stone-400 transition-colors">Estudio</router-link>
        <router-link to="/contacto" class="hover:text-stone-400 transition-colors">Contacto</router-link>
      </div>

      <div class="flex md:hidden space-x-6 text-[9px] uppercase tracking-[0.2em] font-bold">
        <router-link to="/" class="border-b border-white/20 pb-1">Proyectos</router-link>
        <router-link to="/contacto" class="border-b border-white/20 pb-1">Contacto</router-link>
      </div>
    </nav>

    <router-view v-slot="{ Component }">
      <transition name="fade" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>
  </div>

  <div 
    ref="cursor" 
    class="custom-cursor hidden md:block"
    style="top: 0; left: 0; margin-left: -10px; margin-top: -10px; opacity: 0;"
  ></div>
</template>

<style>
  .fade-enter-active, .fade-leave-active { transition: opacity 0.8s ease; }
  .fade-enter-from, .fade-leave-to { opacity: 0; }
</style>