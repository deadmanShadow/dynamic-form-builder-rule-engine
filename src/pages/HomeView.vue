<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import gsap from 'gsap';
import { 
  LayoutDashboard, 
  Zap, 
  ShieldCheck, 
  ArrowRight, 
  Layers,
  FileJson
} from 'lucide-vue-next';

const router = useRouter();
const cards = ref([]);
const ctaButtons = ref(null);

onMounted(() => {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.from('.hero-badge', {
    y: -40,
    opacity: 0,
    duration: 1.2,
    delay: 0.2
  })
  .from(cards.value, {
    y: 40,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15
  }, '-=0.4')
  .from('.schema-section', {
    opacity: 0,
    y: 100,
    duration: 1.2
  }, '-=0.4')
  .from(ctaButtons.value, {
    y: 50,
    opacity: 0,
    duration: 1
  }, '-=0.6');
});
</script>

<template>
  <div class="bg-gray-950 overflow-hidden selection:bg-indigo-500/30 selection:text-indigo-200">
    <!-- Hero Section -->
    <div class="relative pt-12 pb-4">
      <!-- Background Glow -->
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] -z-10 overflow-hidden pointer-events-none">
        <div class="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-600 rounded-full blur-[160px] opacity-20"></div>
        <div class="absolute bottom-[20%] right-[-10%] w-[40%] h-[40%] bg-blue-600 rounded-full blur-[140px] opacity-15"></div>
      </div>

      <div class="max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <!-- i collapse this because this theme is good but not relaible for home page -->
        <!-- <div class="mb-12 flex justify-center scale-75 sm:scale-100">
          <router-link to="/" class="group flex items-baseline gap-1">
            <span class="text-6xl sm:text-7xl font-black text-white tracking-tighter transition-all duration-700 group-hover:scale-105">Zyn</span>
            <span class="text-7xl sm:text-8xl font-thin italic bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-400 tracking-tight transition-all duration-700 group-hover:tracking-widest">form</span>
            <div class="w-4 h-4 sm:w-4 sm:h-4 rounded-full bg-indigo-500 animate-pulse ml-2"></div>
          </router-link>
        </div> -->
        <div class="hero-badge inline-flex items-center gap-2 px-4 py-2 sm:px-6 sm:py-3 rounded-full bg-white/5 border border-white/10 text-white text-[10px] sm:text-sm font-black mb-4 uppercase tracking-[0.2em] sm:tracking-[0.3em] shadow-2xl backdrop-blur-md">
          <span class="relative flex h-3 w-3">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span class="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
          </span>
          Modern Rule-Driven Forms
        </div>
      </div>
    </div>

    <!-- Schema Export Section -->
    <div class="schema-section py-12 sm:py-24 relative overflow-hidden border-t border-white/5 bg-black/20">
      <div class="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div class="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500 rounded-full blur-[120px]"></div>
        <div class="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500 rounded-full blur-[120px]"></div>
      </div>
      
      <div class="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-12 sm:mb-24">
          <div class="flex flex-col items-center lg:items-start">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-bold mb-6 uppercase tracking-widest">
              Standardized Output
            </div>
            <h2 class="text-3xl sm:text-4xl font-black text-white mb-6 tracking-tight leading-tight text-center lg:text-left">
              Portable & Flexible <br/>
              <span class="text-indigo-400">JSON Schema</span>
            </h2>
            <p class="text-lg sm:text-xl text-gray-400 mb-10 leading-relaxed font-medium text-center lg:text-left">
              Every form you build is instantly converted into a standardized JSON schema. 
              Export your designs, share them, or persist them locally with zero effort.
            </p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 w-full">
              <div v-for="item in ['JSON Synchronization', 'LocalStorage Auto-save', 'Instant Export/Import', 'Clean Data Structure']" :key="item" class="flex items-center justify-center lg:justify-start gap-3 text-xs sm:text-sm font-semibold text-gray-300 bg-white/5 p-3 rounded-xl lg:bg-transparent lg:p-0">
                <div class="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-400 flex-shrink-0 flex items-center justify-center border border-indigo-500/30">
                  <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/></svg>
                </div>
                {{ item }}
              </div>
            </div>
          </div>
          
          <div class="relative group scale-90 sm:scale-100 flex justify-center lg:justify-end">
            <div class="relative w-full max-w-lg">
              <div class="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-blue-600 rounded-[2rem] blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
              <div class="relative bg-black rounded-[2rem] p-8 border border-white/10 font-mono text-sm overflow-hidden shadow-2xl">
                <div class="flex items-center justify-between mb-8">
                  <div class="flex gap-2">
                    <div class="w-3 h-3 rounded-full bg-red-500/50"></div>
                    <div class="w-3 h-3 rounded-full bg-amber-500/50"></div>
                    <div class="w-3 h-3 rounded-full bg-green-500/50"></div>
                  </div>
                  <div class="flex items-center gap-2 text-white/40 text-[10px] font-bold tracking-widest uppercase">
                    <FileJson class="w-3 h-3" />
                    form-config.json
                  </div>
                </div>
                <pre class="text-indigo-300 leading-relaxed"><code>{
  "steps": [{ "id": "step-1", "title": "Contact" }],
  "fields": [
    {
      "id": "name-field",
      "type": "text",
      "label": "Full Name",
      "required": true
    },
    {
      "id": "dev-field",
      "type": "select",
      "label": "Experience",
      "rules": [{
        "action": "show",
        "condition": "is_dev == true"
      }]
    }
  ]
}</code></pre>
                <!-- Glowing effect on the code -->
                <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-indigo-500/5 blur-[100px] pointer-events-none"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Repositioned CTA Button -->
        <div ref="ctaButtons" class="flex justify-center border-t border-white/5 pt-8">
          <button 
            @click="router.push('/builder')"
            class="group px-6 py-3 bg-white text-black rounded-xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:bg-indigo-600 hover:text-white transition-all flex items-center gap-2 hover:-translate-y-1 active:translate-y-0"
          >
            Launch Zynform Builder
            <ArrowRight class="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
