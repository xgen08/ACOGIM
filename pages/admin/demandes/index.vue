<script setup>
definePageMeta({ layout: 'admin', middleware: 'admin' })
useHead({ title: 'Demandes — Administration ACOGIM-CI' })

const route = useRoute()
const router = useRouter()

const statut = ref(route.query.statut || '')
const recherche = ref(route.query.q || '')
const q = ref(recherche.value)

// Recherche déclenchée 300 ms après la dernière frappe.
let minuteur
watch(recherche, (v) => {
  clearTimeout(minuteur)
  minuteur = setTimeout(() => { q.value = v }, 300)
})
watch([statut, q], () => router.replace({ query: { ...(statut.value && { statut: statut.value }), ...(q.value && { q: q.value }) } }))

const { data: demandes, pending } = await useFetch('/api/admin/demandes', {
  query: { statut, q },
  default: () => []
})
const { data: stats } = await useFetch('/api/admin/stats')

const onglets = computed(() => [
  { valeur: '', libelle: 'Toutes', total: stats.value?.total ?? 0 },
  ...STATUTS_DEMANDE.map((s) => ({ ...s, total: stats.value?.[s.valeur] ?? 0 }))
])
</script>

<template>
  <div>
    <div class="flex flex-wrap items-end justify-between gap-4 mb-8">
      <div>
        <p class="eyebrow mb-2">Formulaires du site</p>
        <h1 class="font-display text-[clamp(28px,3vw,40px)] font-semibold text-noir">Demandes</h1>
      </div>
      <a href="/api/admin/demandes/export" class="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-noir text-white text-sm font-semibold hover:bg-charcoal transition-colors">
        Exporter (Excel / CSV)
      </a>
    </div>

    <!-- Filtres -->
    <div class="bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.05)]">
      <div class="flex flex-col lg:flex-row lg:items-center gap-4 px-5 pt-4 border-b border-black/5">
        <div class="flex gap-1 overflow-x-auto -mb-px [scrollbar-width:none]">
          <button
            v-for="o in onglets"
            :key="o.valeur"
            type="button"
            class="shrink-0 inline-flex items-center gap-2 px-4 py-3 border-b-2 text-sm font-medium whitespace-nowrap transition-colors"
            :class="statut === o.valeur ? 'border-ember text-noir' : 'border-transparent text-muted hover:text-noir'"
            @click="statut = o.valeur"
          >
            {{ o.libelle }}
            <span class="min-w-[22px] h-[22px] px-1.5 grid place-items-center rounded-full text-[11px] font-semibold" :class="statut === o.valeur ? 'bg-ember text-white' : 'bg-black/[0.06] text-muted'">{{ o.total }}</span>
          </button>
        </div>
        <input
          v-model="recherche"
          type="search"
          placeholder="Rechercher un nom, un téléphone, un message…"
          class="lg:ml-auto lg:w-80 mb-4 lg:mb-3 rounded-lg bg-concrete px-4 py-2.5 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-palm/30"
        />
      </div>

      <!-- Liste -->
      <div v-if="demandes.length" class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="text-left text-[11px] uppercase tracking-[0.12em] text-muted">
              <th class="px-5 py-3 font-semibold">Statut</th>
              <th class="px-5 py-3 font-semibold">Nom</th>
              <th class="px-5 py-3 font-semibold">Contact</th>
              <th class="px-5 py-3 font-semibold">Activité</th>
              <th class="px-5 py-3 font-semibold">Reçue le</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-black/5">
            <tr
              v-for="d in demandes"
              :key="d.id"
              class="cursor-pointer hover:bg-concrete transition-colors"
              :class="d.statut === 'nouveau' ? 'font-semibold' : ''"
              @click="navigateTo(adminUrl(`/demandes/${d.id}`))"
            >
              <td class="px-5 py-4"><span class="px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap" :class="statutDemande(d.statut).pastille">{{ statutDemande(d.statut).libelle }}</span></td>
              <td class="px-5 py-4 text-noir">
                <NuxtLink :to="adminUrl(`/demandes/${d.id}`)" class="hover:text-ember" @click.stop>{{ d.nom }}</NuxtLink>
              </td>
              <td class="px-5 py-4 text-muted whitespace-nowrap">{{ d.telephone }}<span v-if="d.email" class="block text-xs">{{ d.email }}</span></td>
              <td class="px-5 py-4 text-muted">{{ d.activite || d.sujet || '—' }}</td>
              <td class="px-5 py-4 text-muted whitespace-nowrap">{{ dateFr(d.createdAt) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p v-else class="px-6 py-14 text-center text-muted">
        {{ pending ? 'Chargement…' : (statut || q ? 'Aucune demande ne correspond à ces filtres.' : 'Aucune demande reçue pour le moment.') }}
      </p>
    </div>
  </div>
</template>
