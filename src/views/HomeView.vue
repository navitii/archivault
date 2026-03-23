<template>
  <main class="h-screen w-screen overflow-hidden bg-black">
    <swiper
      :modules="modules"
      :slides-per-view="1"
      :mousewheel="true"
      :speed="1500"
      class="h-full w-full"
    >
      <swiper-slide v-for="project in projects" :key="project.id">
        <div 
          class="relative h-full w-full cursor-pointer flex items-center justify-center group"
          @click="$router.push(`/proyecto/${project.id}`)"
        >
          <img 
            :src="project.image" 
            class="absolute inset-0 w-full h-full object-cover transition-transform duration-[10000ms] group-hover:scale-110"
          />
          <div class="absolute inset-0 bg-black/50 group-hover:bg-black/60 transition-colors duration-1000"></div>

          <div class="relative z-10 text-center w-full px-6">
            <p class="text-xs md:text-sm tracking-[1em] uppercase mb-12 text-white/60">
              {{ project.location }} — {{ project.year }}
            </p>
            
            <h2 class="text-7xl md:text-[12vw] font-serif italic text-white tracking-tighter leading-[0.8] mb-16 drop-shadow-2xl">
              {{ project.title }}
            </h2>
            
            <div class="flex justify-center">
              <span class="px-12 py-4 border border-white/30 text-[11px] uppercase tracking-[0.6em] text-white hover:bg-white hover:text-black transition-all duration-500 backdrop-blur-md">
                Ver Proyecto
              </span>
            </div>
          </div>
        </div>
      </swiper-slide>
    </swiper>
  </main>
</template>

<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Mousewheel } from 'swiper/modules';
import { projects } from '../data/projects';
import { onMounted, onUnmounted } from 'vue';
import 'swiper/css';

const modules = [Mousewheel];

onMounted(() => {
  document.body.style.overflow = 'hidden';
});

onUnmounted(() => {
  document.body.style.overflow = 'auto';
});
</script>

<style scoped>
.swiper-slide-active h2 {
  animation: revealTitle 1.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes revealTitle {
  from { opacity: 0; transform: translateY(50px) scale(0.95); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
</style>