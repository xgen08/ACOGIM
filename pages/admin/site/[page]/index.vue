<script setup>
// Sections d'une page du site modifiable depuis l'admin (voir data/pagesEditables.js).
import { pageEditable } from '~/data/pagesEditables.js'

definePageMeta({ layout: 'admin', middleware: 'admin' })

const route = useRoute()
const page = computed(() => pageEditable(route.params.page))
useHead({ title: () => `${page.value?.titre ?? 'Page'} — Administration ACOGIM-CI` })
</script>

<template>
  <div v-if="!page" class="py-20 text-center">
    <p class="font-display text-2xl text-noir mb-4">Page introuvable.</p>
    <NuxtLink :to="adminUrl()" class="text-ember font-semibold">← Tableau de bord</NuxtLink>
  </div>

  <div v-else>
    <div class="flex flex-wrap items-end justify-between gap-4 mb-10">
      <div>
        <p class="eyebrow mb-2">Page « {{ page.titre }} »</p>
        <h1 class="font-display text-[clamp(28px,3vw,40px)] font-semibold text-noir">Sections de la page</h1>
      </div>
      <a :href="page.url" target="_blank" class="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-ember">
        <AppIcon name="eye" class="w-4 h-4" /> Voir la page sur le site
      </a>
    </div>

    <div class="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      <NuxtLink
        v-for="(s, i) in page.sections"
        :key="s.id"
        :to="adminUrl(`/site/${page.id}/${s.id}`)"
        class="group bg-white rounded-2xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.05)] hover:shadow-[0_10px_32px_rgba(0,0,0,0.08)] transition-shadow flex flex-col gap-4"
      >
        <div class="flex items-start justify-between gap-3">
          <span class="grid place-items-center w-11 h-11 rounded-xl bg-concrete text-forest">
            <AppIcon :name="s.icon" class="w-5 h-5" />
          </span>
          <span
            class="px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap"
            :class="s.visible ? 'bg-palm/20 text-forest' : 'bg-black/[0.06] text-muted'"
          >
            {{ s.visible ? 'Affichée' : 'Masquée' }}
          </span>
        </div>
        <div class="flex-1">
          <p class="text-xs font-semibold uppercase tracking-[0.12em] text-muted mb-1">Section {{ i + 1 }}</p>
          <h2 class="font-body text-lg font-semibold text-noir mb-1 group-hover:text-ember transition-colors">{{ s.titre }}</h2>
          <p class="text-sm leading-relaxed text-muted">{{ s.description }}</p>
        </div>
        <span class="text-sm font-semibold text-ember">Modifier →</span>
      </NuxtLink>
    </div>
  </div>
</template>
