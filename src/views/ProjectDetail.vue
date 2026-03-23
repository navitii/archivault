<template>
  <main v-if="project" class="bg-white min-h-screen pt-24 text-stone-900">
    <section class="h-[80vh] w-full overflow-hidden relative bg-stone-200">
      <img 
        :src="project.image" 
        class="w-full h-full object-cover transition-transform duration-[3000ms] hover:scale-105"
      />
      <div class="absolute inset-0 bg-black/20"></div>
      <div class="absolute bottom-0 left-0 p-12 md:p-20 text-white z-10">
        <h1 class="text-6xl md:text-8xl font-serif italic drop-shadow-lg leading-tight">
          {{ project.title }}
        </h1>
      </div>
    </section>

    <section class="max-w-7xl mx-auto px-10 py-24 grid grid-cols-1 md:grid-cols-12 gap-16">
      
      <div class="md:col-span-4">
        <div class="sticky top-40 space-y-10 border-t border-stone-200 pt-8">
          <div class="space-y-6 text-[10px] uppercase tracking-[0.3em] text-stone-500 font-medium">
            <div>
              <p class="text-stone-900 mb-2">Ubicación</p>
              <p>{{ project.location }}</p>
            </div>
            <div>
              <p class="text-stone-900 mb-2">Año</p>
              <p>{{ project.year }}</p>
            </div>
            <div>
              <p class="text-stone-900 mb-2">Categoría</p>
              <p>Arquitectura Residencial</p>
            </div>
          </div>
        </div>
      </div>

      <div class="md:col-span-8">
        <p class="text-3xl font-light leading-relaxed text-stone-800 font-serif italic mb-20">
          {{ project.description }}
        </p>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div class="aspect-[4/5] overflow-hidden bg-stone-100 group">
            <img src="https://cdn.assets-casacor.tec.br/file/casacor-images-news/2024/10/casal-ingleses-troca-casa-inglaterra-ape-minimalista-rio-natalia-lemos-credito-mca-estudio-2.webp" class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
          </div>
          <div class="aspect-[4/5] overflow-hidden bg-stone-100 group">
            <img src="https://images.unsplash.com/photo-1582037928769-181f2644ecb7?q=80&w=800" class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
          </div>
          <div class="md:col-span-2 aspect-[16/7] overflow-hidden bg-stone-100 group">
            <img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1200" class="w-full h-full object-cover transition-all duration-1000 group-hover:scale-105" />
          </div>
        </div>

        <div class="mt-24 pt-10 border-t border-stone-100">
          <router-link 
            to="/" 
            class="group inline-flex items-center text-[10px] uppercase tracking-[0.4em] font-bold"
          >
            <span class="mr-4 transition-transform group-hover:-translate-x-2">←</span>
            Volver a la colección
          </router-link>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { projects } from '../data/projects'

const route = useRoute()
const project = computed(() => {
  return projects.find(p => p.id === route.params.id)
})
</script>