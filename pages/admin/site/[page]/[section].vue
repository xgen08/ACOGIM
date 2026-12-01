<script setup>
// Modification d'une section d'une page du site : formulaire + historique des modifications.
definePageMeta({ layout: 'admin', middleware: 'admin' })

const route = useRoute()
const url = `/api/admin/sections/${route.params.page}/${route.params.section}`
const retour = adminUrl(`/site/${route.params.page}`)
const { data, error } = await useFetch(url)
useHead({ title: () => `${data.value?.section.titre ?? 'Section'} · ${data.value?.page.titre ?? ''} — Administration ACOGIM-CI` })

// Valeurs du formulaire (copie modifiable du contenu enregistré).
const valeurs = ref({ ...(data.value?.contenu ?? {}) })
// Nouvelles images choisies, pas encore envoyées : { cle: { fichier, apercu } }.
const fichiers = ref({})
// Chargement : vrai pendant l'enregistrement (formulaire verrouillé, spinners).
const envoi = ref(false)
const toast = useToast()

// Images de la section, affichées en petits cadres en haut du formulaire.
const nomImage = (c) => (c.groupe && c.groupe !== c.label ? `${c.groupe} · ${c.label}` : c.label)
const images = computed(() => (data.value?.section.champs ?? []).filter((c) => c.type === 'image'))

// Champs texte regroupés pour l'affichage (« Général », puis « Photo 1 », « Pôle immobilier »…).
const groupes = computed(() => {
  const liste = []
  for (const champ of data.value?.section.champs ?? []) {
    if (champ.type === 'image') continue
    const nom = champ.groupe || 'Général'
    let g = liste.find((x) => x.nom === nom)
    if (!g) liste.push((g = { nom, champs: [] }))
    g.champs.push(champ)
  }
  return liste
})

const libelles = computed(() => Object.fromEntries((data.value?.section.champs ?? []).map((c) => [c.key, nomImage(c)])))

const modifie = computed(() =>
  Object.keys(fichiers.value).length > 0 ||
  Object.entries(valeurs.value).some(([k, v]) => v !== data.value?.contenu[k])
)

// Chemins du site (/images/…) ou fichiers envoyés (/uploads/…) : préfixés si besoin.
const srcImage = (v) => (!v ? '' : /^(https?:|blob:|data:)/.test(v) ? v : asset(v))
const estImage = (v) => typeof v === 'string' && /\.(jpe?g|png|webp|avif|gif)$/i.test(v)

function choisirImage(cle, evenement) {
  const fichier = evenement.target.files?.[0]
  if (!fichier) return
  if (fichiers.value[cle]) URL.revokeObjectURL(fichiers.value[cle].apercu)
  fichiers.value = { ...fichiers.value, [cle]: { fichier, apercu: URL.createObjectURL(fichier) } }
}

function annulerImage(cle) {
  URL.revokeObjectURL(fichiers.value[cle].apercu)
  const { [cle]: _, ...reste } = fichiers.value
  fichiers.value = reste
  versionFichiers.value++
}

// Change à chaque réinitialisation pour recréer les champs fichier (le navigateur ne permet pas de les vider).
const versionFichiers = ref(0)

function reinitialiser() {
  Object.values(fichiers.value).forEach((f) => URL.revokeObjectURL(f.apercu))
  fichiers.value = {}
  versionFichiers.value++
  valeurs.value = { ...data.value.contenu }
}

async function enregistrer() {
  if (envoi.value) return
  envoi.value = true
  try {
    const corps = new FormData()
    const textes = Object.fromEntries(data.value.section.champs.filter((c) => c.type !== 'image').map((c) => [c.key, valeurs.value[c.key] ?? '']))
    corps.append('contenu', JSON.stringify(textes))
    for (const [cle, { fichier }] of Object.entries(fichiers.value)) corps.append(`image:${cle}`, fichier)

    const reponse = await $fetch(url, { method: 'PUT', body: corps })
    data.value = reponse
    reinitialiser()
    const n = reponse.modifies
    if (n) toast.succes(n === 1 ? `1 modification enregistrée. Elle est visible sur la page « ${data.value.page.titre} ».` : `${n} modifications enregistrées. Elles sont visibles sur la page « ${data.value.page.titre} ».`)
    else toast.info('Aucune modification à enregistrer.')
  } catch (e) {
    toast.erreur(e?.data?.statusMessage || e?.statusMessage || "L'enregistrement a échoué. Réessayez.")
  } finally {
    envoi.value = false
  }
}

onBeforeUnmount(() => Object.values(fichiers.value).forEach((f) => URL.revokeObjectURL(f.apercu)))

const TYPES = { text_edit: 'Texte modifié', image_upload: 'Image remplacée', delete: 'Suppression' }
const champClasse = 'w-full rounded-lg bg-concrete px-4 py-2.5 text-[15px] text-noir focus:bg-white focus:outline-none focus:ring-2 focus:ring-palm/30'
</script>

<template>
  <div v-if="error" class="py-20 text-center">
    <p class="font-display text-2xl text-noir mb-4">Section introuvable.</p>
    <NuxtLink :to="retour" class="text-ember font-semibold">← Retour aux sections</NuxtLink>
  </div>

  <div v-else-if="data">
    <NuxtLink :to="retour" class="inline-flex items-center gap-1 text-sm font-semibold text-muted hover:text-ember mb-6">← Sections · {{ data.page.titre }}</NuxtLink>

    <div class="flex flex-wrap items-start justify-between gap-4 mb-8">
      <div>
        <p class="eyebrow mb-2">{{ data.page.titre }}</p>
        <h1 class="font-display text-[clamp(28px,3vw,40px)] font-semibold text-noir">{{ data.section.titre }}</h1>
        <p class="text-muted mt-1">{{ data.section.description }}</p>
      </div>
      <span
        class="px-3 py-1.5 rounded-full text-xs font-semibold"
        :class="data.section.visible ? 'bg-palm/20 text-forest' : 'bg-black/[0.06] text-muted'"
      >
        {{ data.section.visible ? 'Affichée sur le site' : 'Masquée sur le site' }}
      </span>
    </div>

    <!-- Formulaire -->
    <form class="space-y-6" :aria-busy="envoi" @submit.prevent="enregistrer">
      <!-- Verrouillé pendant l'enregistrement -->
      <fieldset :disabled="envoi" class="space-y-6 min-w-0 transition-opacity" :class="envoi ? 'opacity-70 cursor-wait' : ''">
      <!-- Images : petits cadres, « + » au survol pour remplacer -->
      <section v-if="images.length" class="bg-white rounded-2xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.05)]">
        <div class="flex flex-wrap items-baseline justify-between gap-2 mb-5">
          <h2 class="text-[11px] font-semibold uppercase tracking-[0.15em] text-muted">Images</h2>
          <p class="text-xs text-muted">Survolez une image puis cliquez sur « + » pour la remplacer — JPG, PNG, WebP, AVIF ou GIF, 8 Mo max.</p>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          <div v-for="c in images" :key="c.key" class="min-w-0">
            <div class="group relative aspect-[4/3] rounded-xl overflow-hidden bg-concrete ring-offset-2 focus-within:ring-2 focus-within:ring-palm">
              <img
                v-if="fichiers[c.key] || valeurs[c.key]"
                :src="fichiers[c.key]?.apercu || srcImage(valeurs[c.key])"
                :alt="nomImage(c)"
                class="w-full h-full object-cover"
              />
              <!-- Envoi en cours de cette image -->
              <div v-if="envoi && fichiers[c.key]" class="absolute inset-0 z-10 grid place-items-center bg-noir/55">
                <svg class="w-8 h-8 animate-spin text-white" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity=".3" stroke-width="3"/><path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>
                <span class="sr-only">Envoi de l'image en cours</span>
              </div>
              <label
                v-if="!envoi"
                :for="`champ-${c.key}`"
                class="absolute inset-0 grid place-items-center cursor-pointer bg-noir/0 opacity-0 transition group-hover:bg-noir/45 group-hover:opacity-100 group-focus-within:bg-noir/45 group-focus-within:opacity-100"
                :title="`Remplacer : ${nomImage(c)}`"
              >
                <span class="grid place-items-center w-11 h-11 rounded-full bg-white text-noir text-2xl font-light leading-none shadow-lg" aria-hidden="true">+</span>
                <span class="sr-only">Remplacer l'image « {{ nomImage(c) }} »</span>
              </label>
              <input
                :id="`champ-${c.key}`"
                :key="`${c.key}-${versionFichiers}`"
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
                class="sr-only"
                @change="choisirImage(c.key, $event)"
              />
              <span v-if="fichiers[c.key]" class="absolute top-1.5 left-1.5 px-2 py-0.5 rounded-full bg-ember text-white text-[10px] font-semibold">Nouvelle</span>
              <button
                v-if="fichiers[c.key]"
                type="button"
                class="absolute top-1.5 right-1.5 grid place-items-center w-6 h-6 rounded-full bg-white/90 text-noir text-sm leading-none hover:bg-white"
                :aria-label="`Annuler le changement de « ${nomImage(c)} »`"
                @click="annulerImage(c.key)"
              >×</button>
            </div>
            <p class="mt-2 text-xs font-semibold text-noir truncate">{{ nomImage(c) }}</p>
          </div>
        </div>
      </section>

      <section
        v-for="g in groupes"
        :key="g.nom"
        class="bg-white rounded-2xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.05)]"
      >
        <h2 class="text-[11px] font-semibold uppercase tracking-[0.15em] text-muted mb-5">{{ g.nom }}</h2>
        <div class="grid gap-5 md:grid-cols-2">
          <div
            v-for="c in g.champs"
            :key="c.key"
            :class="c.type === 'text' ? '' : 'md:col-span-2'"
          >
            <label :for="`champ-${c.key}`" class="block text-sm font-semibold text-noir mb-2">{{ c.label }}</label>

            <textarea
              v-if="c.type === 'textarea'"
              :id="`champ-${c.key}`"
              v-model="valeurs[c.key]"
              rows="4"
              :class="champClasse"
            ></textarea>

            <input v-else :id="`champ-${c.key}`" v-model="valeurs[c.key]" type="text" :class="champClasse" />
          </div>
        </div>
      </section>
      </fieldset>

      <!-- Barre d'enregistrement -->
      <div class="sticky bottom-4 z-10 flex flex-wrap items-center justify-end gap-3 bg-white/95 backdrop-blur rounded-2xl px-6 py-4 shadow-[0_10px_32px_rgba(0,0,0,0.08)]">
        <p v-if="envoi" class="mr-auto text-sm text-muted" role="status">
          {{ Object.keys(fichiers).length ? 'Envoi des images et enregistrement…' : 'Enregistrement en cours…' }}
        </p>
        <p v-else-if="modifie" class="mr-auto text-sm text-muted">Modifications non enregistrées.</p>
        <button type="button" :disabled="!modifie || envoi" class="h-11 px-5 rounded-lg text-sm font-semibold text-muted hover:text-noir disabled:opacity-40" @click="reinitialiser">Annuler</button>
        <button
          type="submit"
          :disabled="!modifie || envoi"
          class="inline-flex items-center justify-center gap-2 h-11 min-w-[150px] px-6 rounded-lg bg-ember text-white text-sm font-semibold hover:bg-orange transition-colors disabled:opacity-50"
          :class="envoi ? 'disabled:opacity-90 cursor-wait' : ''"
        >
          <svg v-if="envoi" class="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity=".35" stroke-width="3"/><path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>
          {{ envoi ? 'Enregistrement…' : 'Enregistrer' }}
        </button>
      </div>
    </form>

    <!-- Historique -->
    <section class="mt-10 bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.05)]">
      <div class="px-6 py-5 border-b border-black/5">
        <h2 class="font-body text-lg font-semibold text-noir">Historique des modifications</h2>
      </div>
      <div v-if="data.historique.length" class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="text-left text-[11px] uppercase tracking-[0.12em] text-muted">
              <th class="px-5 py-3 font-semibold">Date</th>
              <th class="px-5 py-3 font-semibold">Par</th>
              <th class="px-5 py-3 font-semibold">Champ</th>
              <th class="px-5 py-3 font-semibold">Action</th>
              <th class="px-5 py-3 font-semibold">Avant</th>
              <th class="px-5 py-3 font-semibold">Après</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-black/5 align-top">
            <tr v-for="h in data.historique" :key="h.id">
              <td class="px-5 py-4 text-muted whitespace-nowrap">{{ dateFr(h.date) }}</td>
              <td class="px-5 py-4 text-noir whitespace-nowrap">{{ h.auteur || '—' }}</td>
              <td class="px-5 py-4 text-noir">{{ libelles[h.champ] || h.champ }}</td>
              <td class="px-5 py-4 text-muted whitespace-nowrap">{{ TYPES[h.type] || h.type }}</td>
              <td v-for="(v, j) in [h.ancienne, h.nouvelle]" :key="j" class="px-5 py-4 text-muted max-w-[280px]">
                <img v-if="estImage(v)" :src="srcImage(v)" alt="" class="w-24 aspect-[16/10] object-cover rounded-md bg-concrete" />
                <span v-else class="line-clamp-3 break-words whitespace-pre-line">{{ v || '—' }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p v-else class="px-6 py-10 text-center text-muted">Aucune modification pour le moment.</p>
    </section>
  </div>
</template>
