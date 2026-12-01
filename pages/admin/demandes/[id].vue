<script setup>
definePageMeta({ layout: 'admin', middleware: 'admin' })

const route = useRoute()
const { user } = useUserSession()
const { data: demande, error } = await useFetch(`/api/admin/demandes/${route.params.id}`)
useHead({ title: () => `${demande.value?.nom ?? 'Demande'} — Administration ACOGIM-CI` })

const statut = ref(demande.value?.statut ?? 'nouveau')
const notes = ref(demande.value?.notes ?? '')
const message = ref('')
const envoi = ref(false)

// Ouvrir une demande « nouvelle » la passe automatiquement « en cours ».
onMounted(async () => {
  if (demande.value?.statut === 'nouveau') {
    statut.value = 'en_cours'
    await enregistrer(false)
  }
})

async function enregistrer(afficher = true) {
  envoi.value = true
  try {
    demande.value = await $fetch(`/api/admin/demandes/${route.params.id}`, { method: 'PATCH', body: { statut: statut.value, notes: notes.value } })
    if (afficher) {
      message.value = 'Modifications enregistrées.'
      setTimeout(() => { message.value = '' }, 2500)
    }
  } finally {
    envoi.value = false
  }
}

async function supprimer() {
  if (!confirm(`Supprimer définitivement la demande de ${demande.value.nom} ?`)) return
  await $fetch(`/api/admin/demandes/${route.params.id}`, { method: 'DELETE' })
  await navigateTo(adminUrl('/demandes'))
}

// Numéro au format international pour WhatsApp (Côte d'Ivoire : +225).
const whatsapp = computed(() => {
  const n = (demande.value?.telephone || '').replace(/\D/g, '')
  return n ? `https://wa.me/${n.startsWith('225') ? n : '225' + n}` : null
})
</script>

<template>
  <div v-if="error" class="py-20 text-center">
    <p class="font-display text-2xl text-noir mb-4">Demande introuvable.</p>
    <NuxtLink :to="adminUrl('/demandes')" class="text-ember font-semibold">← Retour aux demandes</NuxtLink>
  </div>

  <div v-else-if="demande">
    <NuxtLink :to="adminUrl('/demandes')" class="inline-flex items-center gap-1 text-sm font-semibold text-muted hover:text-ember mb-6">← Toutes les demandes</NuxtLink>

    <div class="flex flex-wrap items-start justify-between gap-4 mb-8">
      <div>
        <p class="eyebrow mb-2">{{ demande.sujet || 'Demande' }} · reçue le {{ dateFr(demande.createdAt) }}</p>
        <h1 class="font-display text-[clamp(28px,3vw,40px)] font-semibold text-noir">{{ demande.nom }}</h1>
      </div>
      <span class="px-3 py-1.5 rounded-full text-xs font-semibold" :class="statutDemande(demande.statut).pastille">{{ statutDemande(demande.statut).libelle }}</span>
    </div>

    <div class="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <!-- Contenu de la demande -->
      <div class="space-y-6">
        <section class="bg-white rounded-2xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.05)]">
          <h2 class="text-[11px] font-semibold uppercase tracking-[0.15em] text-muted mb-3">Message</h2>
          <p class="text-[15px] leading-[1.8] text-charcoal whitespace-pre-line">{{ demande.message }}</p>
        </section>

        <section class="bg-white rounded-2xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.05)]">
          <h2 class="text-[11px] font-semibold uppercase tracking-[0.15em] text-muted mb-3">Notes internes</h2>
          <textarea v-model="notes" rows="5" placeholder="Rappel prévu, devis envoyé, montant…" class="w-full rounded-lg bg-concrete px-4 py-3 text-[15px] focus:bg-white focus:outline-none focus:ring-2 focus:ring-palm/30"></textarea>
        </section>
      </div>

      <!-- Contact et suivi -->
      <div class="space-y-6">
        <section class="bg-white rounded-2xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.05)] space-y-4">
          <h2 class="text-[11px] font-semibold uppercase tracking-[0.15em] text-muted">Contact</h2>
          <dl class="space-y-3 text-[15px]">
            <div><dt class="text-xs text-muted">Téléphone</dt><dd class="font-semibold text-noir">{{ demande.telephone }}</dd></div>
            <div v-if="demande.email"><dt class="text-xs text-muted">E-mail</dt><dd class="font-semibold text-noir break-all">{{ demande.email }}</dd></div>
            <div><dt class="text-xs text-muted">Activité</dt><dd class="text-noir">{{ demande.activite || '—' }}</dd></div>
            <div v-if="demande.page"><dt class="text-xs text-muted">Envoyée depuis</dt><dd class="text-noir">{{ demande.page }}</dd></div>
          </dl>
          <div class="grid grid-cols-2 gap-2 pt-2">
            <a :href="`tel:${demande.telephone}`" class="inline-flex items-center justify-center h-11 rounded-lg bg-ember text-white text-sm font-semibold hover:bg-orange transition-colors">Appeler</a>
            <a v-if="whatsapp" :href="whatsapp" target="_blank" rel="noopener" class="inline-flex items-center justify-center h-11 rounded-lg bg-palm text-noir text-sm font-semibold hover:brightness-95 transition">WhatsApp</a>
            <a v-if="demande.email" :href="`mailto:${demande.email}?subject=${encodeURIComponent('Votre demande — ACOGIM-CI')}`" class="col-span-2 inline-flex items-center justify-center h-11 rounded-lg bg-black/[0.05] text-noir text-sm font-semibold hover:bg-black/[0.09] transition-colors">Répondre par e-mail</a>
          </div>
        </section>

        <section class="bg-white rounded-2xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.05)] space-y-4">
          <h2 class="text-[11px] font-semibold uppercase tracking-[0.15em] text-muted">Suivi</h2>
          <div class="grid grid-cols-2 gap-2">
            <button
              v-for="s in STATUTS_DEMANDE"
              :key="s.valeur"
              type="button"
              class="h-10 rounded-lg text-sm font-semibold border transition-colors"
              :class="statut === s.valeur ? 'border-noir bg-noir text-white' : 'border-black/10 text-muted hover:border-noir hover:text-noir'"
              @click="statut = s.valeur"
            >
              {{ s.libelle }}
            </button>
          </div>
          <button type="button" :disabled="envoi" class="w-full h-12 rounded-lg bg-ember text-white font-semibold hover:bg-orange transition-colors disabled:opacity-60" @click="enregistrer()">
            {{ envoi ? 'Enregistrement…' : 'Enregistrer' }}
          </button>
          <p v-if="message" class="text-sm text-forest text-center" role="status">{{ message }}</p>
          <button v-if="user?.role === 'admin'" type="button" class="w-full text-sm text-muted hover:text-ember transition-colors" @click="supprimer">Supprimer la demande</button>
        </section>
      </div>
    </div>
  </div>
</template>
