<script setup>
import { pagesEditables } from '~/data/pagesEditables.js'

const { user, clear } = useUserSession()
const route = useRoute()

// Jamais indexé par les moteurs de recherche.
useSeoMeta({ robots: 'noindex, nofollow' })

// Nombre de nouvelles demandes, affiché à côté de « Demandes ».
const { data: stats, refresh } = await useFetch('/api/admin/stats', { default: () => ({ nouveau: 0 }) })
watch(() => route.fullPath, () => refresh())

const menuOuvert = ref(false)
watch(() => route.fullPath, () => { menuOuvert.value = false })

const liens = [
  { to: adminUrl(), libelle: 'Tableau de bord', icon: 'layers', exact: true },
  { to: adminUrl('/demandes'), libelle: 'Demandes', icon: 'clipboard', badge: true }
]

// Pages du site modifiables (data/pagesEditables.js), regroupées sous « Pages du site ».
const pagesSite = pagesEditables.map((p) => ({ to: adminUrl(`/site/${p.id}`), libelle: p.titre, icon: p.icon }))

const actif = (l) => (l.exact ? route.path === l.to : route.path.startsWith(l.to))

async function deconnexion() {
  await $fetch('/api/auth/logout', { method: 'POST' })
  await clear()
  await navigateTo(adminUrl('/login'))
}
</script>

<template>
  <div class="min-h-screen bg-concrete lg:flex">
    <!-- Barre latérale -->
    <aside
      class="fixed inset-y-0 left-0 z-40 w-72 bg-noir text-white flex flex-col transition-transform duration-300 lg:translate-x-0 lg:sticky lg:top-0 lg:h-screen"
      :class="menuOuvert ? 'translate-x-0' : '-translate-x-full'"
    >
      <div class="px-6 py-6 border-b border-white/10">
        <NuxtLink :to="adminUrl()" class="flex items-center gap-3">
          <img :src="asset('/images/logo/acogim-icon.png')" alt="" class="h-9 w-auto" />
          <span class="leading-tight">
            <span class="block font-display text-lg font-bold"><span class="text-palm">ACOGIM</span><span class="text-orange">-CI</span></span>
            <span class="block text-[11px] uppercase tracking-[0.15em] text-white/50">Administration</span>
          </span>
        </NuxtLink>
      </div>

      <nav class="flex-1 overflow-y-auto px-3 py-5 space-y-1">
        <!-- Liens principaux -->
        <NuxtLink
          v-for="l in liens"
          :key="l.to"
          :to="l.to"
          class="flex items-center gap-3 rounded-lg px-4 py-3 text-[15px] font-medium transition-colors"
          :class="actif(l) ? 'bg-white/10 text-white' : 'text-white/65 hover:bg-white/5 hover:text-white'"
        >
          <AppIcon :name="l.icon" class="w-5 h-5" :class="actif(l) ? 'text-palm' : ''" />
          {{ l.libelle }}
          <span v-if="l.badge && stats.nouveau" class="ml-auto min-w-[22px] h-[22px] px-1.5 grid place-items-center rounded-full bg-ember text-[11px] font-bold">{{ stats.nouveau }}</span>
        </NuxtLink>

        <!-- Pages du site -->
        <p class="px-4 pt-6 pb-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-white/35">Pages du site</p>
        <NuxtLink
          v-for="l in pagesSite"
          :key="l.to"
          :to="l.to"
          class="flex items-center gap-3 rounded-lg px-4 py-2.5 text-[15px] font-medium transition-colors"
          :class="actif(l) ? 'bg-white/10 text-white' : 'text-white/65 hover:bg-white/5 hover:text-white'"
        >
          <AppIcon :name="l.icon" class="w-5 h-5" :class="actif(l) ? 'text-palm' : ''" />
          {{ l.libelle }}
        </NuxtLink>
      </nav>

      <div class="px-6 py-5 border-t border-white/10 space-y-3">
        <a href="/" target="_blank" class="flex items-center gap-2 text-sm text-white/60 hover:text-palm transition-colors">
          <AppIcon name="eye" class="w-4 h-4" /> Voir le site
        </a>
        <div class="flex items-center justify-between gap-3">
          <div class="min-w-0">
            <p class="text-sm font-semibold truncate">{{ user?.nom }}</p>
            <p class="text-xs text-white/45 truncate">{{ user?.email }}</p>
          </div>
          <button type="button" class="shrink-0 text-xs font-semibold uppercase tracking-[0.08em] text-white/60 hover:text-orange transition-colors" @click="deconnexion">
            Déconnexion
          </button>
        </div>
      </div>
    </aside>

    <!-- Voile mobile -->
    <div v-if="menuOuvert" class="fixed inset-0 z-30 bg-noir/50 lg:hidden" @click="menuOuvert = false"></div>

    <div class="flex-1 min-w-0">
      <!-- Barre du haut (mobile) -->
      <header class="lg:hidden sticky top-0 z-20 flex items-center justify-between bg-white border-b border-black/5 px-5 h-16">
        <span class="font-display text-lg font-bold"><span class="text-forest">ACOGIM</span><span class="text-ember">-CI</span></span>
        <button type="button" class="grid place-items-center w-11 h-11 rounded-xl bg-black/[0.05]" aria-label="Ouvrir le menu" @click="menuOuvert = true">
          <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        </button>
      </header>

      <main class="px-5 sm:px-8 lg:px-12 py-8 lg:py-12 max-w-[1280px]">
        <slot />
      </main>
      <AppToasts />
    </div>
  </div>
</template>
