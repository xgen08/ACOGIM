<script setup>
definePageMeta({ layout: 'admin', middleware: 'admin' })
useHead({ title: 'Tableau de bord — Administration ACOGIM-CI' })

const { user } = useUserSession()
const { data: stats } = await useFetch('/api/admin/stats')

const cartes = computed(() => [
  { libelle: 'Nouvelles demandes', valeur: stats.value?.nouveau ?? 0, to: adminUrl('/demandes?statut=nouveau'), accent: 'text-ember' },
  { libelle: 'En cours', valeur: stats.value?.en_cours ?? 0, to: adminUrl('/demandes?statut=en_cours'), accent: 'text-forest' },
  { libelle: 'Traitées', valeur: stats.value?.traite ?? 0, to: adminUrl('/demandes?statut=traite'), accent: 'text-noir' },
  { libelle: 'Total reçues', valeur: stats.value?.total ?? 0, to: adminUrl('/demandes'), accent: 'text-noir' }
])
</script>

<template>
  <div>
    <p class="eyebrow mb-2">Tableau de bord</p>
    <h1 class="font-display text-[clamp(28px,3vw,40px)] font-semibold text-noir mb-10">Bonjour {{ user?.nom }}.</h1>

    <div class="grid gap-5 sm:grid-cols-2 xl:grid-cols-4 mb-12">
      <NuxtLink
        v-for="c in cartes"
        :key="c.libelle"
        :to="c.to"
        class="bg-white rounded-2xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.05)] hover:shadow-[0_10px_32px_rgba(0,0,0,0.08)] transition-shadow"
      >
        <p class="font-display text-5xl font-bold leading-none mb-3" :class="c.accent">{{ c.valeur }}</p>
        <p class="text-sm font-semibold uppercase tracking-[0.1em] text-muted">{{ c.libelle }}</p>
      </NuxtLink>
    </div>

    <div class="bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.05)]">
      <div class="flex items-center justify-between px-6 py-5 border-b border-black/5">
        <h2 class="font-body text-lg font-semibold text-noir">Dernières demandes</h2>
        <NuxtLink :to="adminUrl('/demandes')" class="text-sm font-semibold text-ember hover:text-orange">Tout voir →</NuxtLink>
      </div>
      <ul v-if="stats?.dernieres?.length" class="divide-y divide-black/5">
        <li v-for="d in stats.dernieres" :key="d.id">
          <NuxtLink :to="adminUrl(`/demandes/${d.id}`)" class="flex flex-wrap items-center gap-x-4 gap-y-1 px-6 py-4 hover:bg-concrete transition-colors">
            <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold" :class="statutDemande(d.statut).pastille">{{ statutDemande(d.statut).libelle }}</span>
            <span class="font-semibold text-noir">{{ d.nom }}</span>
            <span class="text-sm text-muted">{{ d.activite || d.sujet || '—' }}</span>
            <span class="ml-auto text-sm text-muted">{{ dateFr(d.createdAt) }}</span>
          </NuxtLink>
        </li>
      </ul>
      <p v-else class="px-6 py-10 text-center text-muted">Aucune demande pour le moment. Elles apparaîtront ici dès qu'un visiteur remplira un formulaire du site.</p>
    </div>
  </div>
</template>
