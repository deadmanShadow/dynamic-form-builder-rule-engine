<script setup lang="ts">
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import { Menu, X } from 'lucide-vue-next';
import { useFormStore } from '../stores/form';

const route = useRoute();
const formStore = useFormStore();
const isMenuOpen = ref(false);

const links = [
  { name: 'Home', path: '/' },
  { name: 'Doc', path: '#', isAction: true },
  { name: 'Builder', path: '/builder' },
  { name: 'Preview', path: '/preview' },
];
</script>

<template>
  <nav 
    class="h-20 flex items-center z-50 sticky top-0 transition-all duration-300"
    :class="[
      $route.path === '/' 
        ? 'bg-gray-950 border-none' 
        : 'bg-white/80 backdrop-blur-xl border-b border-gray-100 shadow-sm'
    ]"
  >
    <div class="max-w-7xl mx-auto px-6 lg:px-8 w-full flex justify-between items-center">
      <div class="flex items-center">
        <router-link to="/" class="group flex items-center">
          <div class="flex items-baseline gap-0.5">
            <span 
              class="text-2xl sm:text-3xl font-black tracking-tighter transition-all duration-500 group-hover:scale-105"
              :class="$route.path === '/' ? 'text-white' : 'text-gray-950'"
            >
              Zyn
            </span>
            <span 
              class="text-2xl sm:text-3xl font-light italic tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-blue-500 transition-all duration-500 group-hover:tracking-widest"
            >
              form
            </span>
          </div>
          <div class="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse mt-2 ml-1"></div>
        </router-link>
      </div>

      <!-- Desktop Nav -->
      <div 
        class="hidden md:flex items-center gap-1 p-1.5 rounded-2xl border"
        :class="$route.path === '/' ? 'bg-white/5 border-white/5' : 'bg-gray-50 border-gray-100'"
      >
        <template v-for="link in links" :key="link.name">
          <button 
            v-if="link.isAction"
            @click="formStore.toggleDocs(true)"
            class="px-6 py-2.5 text-xs font-black uppercase tracking-widest transition-all rounded-xl"
            :class="[
              $route.path === '/' ? 'text-gray-400 hover:text-white' : 'text-gray-400 hover:text-gray-600'
            ]"
          >
            {{ link.name }}
          </button>
          <router-link 
            v-else
            :to="link.path" 
            class="px-6 py-2.5 text-xs font-black uppercase tracking-widest transition-all rounded-xl"
            :class="[
              $route.path === link.path 
                ? 'bg-indigo-600 text-white shadow-lg' 
                : ($route.path === '/' ? 'text-gray-400 hover:text-white' : 'text-gray-400 hover:text-gray-600')
            ]"
          >
            {{ link.name }}
          </router-link>
        </template>
      </div>

      <!-- Mobile Menu Button -->
      <button 
        @click="isMenuOpen = !isMenuOpen"
        class="md:hidden p-2 rounded-xl transition-colors"
        :class="$route.path === '/' ? 'text-white hover:bg-white/10' : 'text-gray-900 hover:bg-gray-100'"
      >
        <Menu v-if="!isMenuOpen" class="w-6 h-6" />
        <X v-else class="w-6 h-6" />
      </button>
    </div>

    <!-- Mobile Nav Overlay -->
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-4"
    >
      <div 
        v-if="isMenuOpen" 
        class="absolute top-20 left-0 w-full border-b md:hidden z-40 backdrop-blur-2xl shadow-2xl"
        :class="$route.path === '/' ? 'bg-gray-950/95 border-white/5' : 'bg-white/95 border-gray-100'"
      >
        <div class="flex flex-col p-6 gap-4">
          <template v-for="link in links" :key="link.name">
            <button 
              v-if="link.isAction"
              @click="formStore.toggleDocs(true); isMenuOpen = false"
              class="px-6 py-4 text-sm font-black uppercase tracking-widest transition-all rounded-2xl text-center"
              :class="[
                $route.path === '/' ? 'text-gray-400 hover:text-white bg-white/5' : 'text-gray-400 hover:text-gray-900 bg-gray-50'
              ]"
            >
              {{ link.name }}
            </button>
            <router-link 
              v-else
              :to="link.path" 
              @click="isMenuOpen = false"
              class="px-6 py-4 text-sm font-black uppercase tracking-widest transition-all rounded-2xl text-center"
              :class="[
                $route.path === link.path 
                  ? 'bg-indigo-600 text-white' 
                  : ($route.path === '/' ? 'text-gray-400 hover:text-white bg-white/5' : 'text-gray-400 hover:text-gray-900 bg-gray-50')
              ]"
            >
              {{ link.name }}
            </router-link>
          </template>
        </div>
      </div>
    </Transition>
  </nav>
</template>
