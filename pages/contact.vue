<script setup>
import { lienTelephone } from '~/data/champsCommuns.js'

// Textes et images modifiables depuis /admin/site/contact (data/sectionsContact.js).
const c = await useContenuPage('contact')

const lignes = (texte) => (texte || '').split('\n').map((l) => l.trim()).filter(Boolean)
const telephones = (texte) => lignes(texte).map((affichage) => ({ affichage, lien: lienTelephone(affichage) }))

const cartes = computed(() => {
  const v = c.value.coordonnees
  return [
    { icon: 'map-pin', label: v.adresse_titre, lignes: lignes(v.adresse_lignes) },
    { icon: 'home', label: v.agence_titre, tel: telephones(v.agence_telephones) },
    { icon: 'clipboard', label: v.projet_titre, tel: telephones(v.projet_telephones) }
  ]
})
</script>

<template>
  <div>
    <PageHero :image="c.banniere.image" :eyebrow="c.banniere.eyebrow" :lead="c.banniere.introduction">
      {{ c.banniere.titre }} <span>{{ c.banniere.titre_accent }}</span>
    </PageHero>

    <!-- Coordonnées, à cheval sur le hero -->
    <section class="relative z-10 mx-auto max-w-[1280px] px-8 -mt-14">
      <div class="grid gap-6 md:grid-cols-3">
        <div
          v-for="(carte, i) in cartes"
          :key="i"
          v-reveal="i * 100"
          class="bg-white rounded p-8 shadow-[0_10px_40px_rgba(0,0,0,0.08)]"
        >
          <span class="w-12 h-12 mb-6 rounded-full bg-palm/20 text-forest flex items-center justify-center">
            <AppIcon :name="carte.icon" class="w-6 h-6" />
          </span>
          <p class="text-[11px] font-semibold uppercase tracking-[0.15em] text-muted mb-3">{{ carte.label }}</p>
          <ul class="space-y-1 text-[15px] text-noir">
            <li v-for="l in carte.lignes" :key="l">{{ l }}</li>
            <li v-for="t in carte.tel" :key="t.lien">
              <a :href="`tel:${t.lien}`" class="text-xl font-semibold tabular-nums hover:text-ember transition-colors">{{ t.affichage }}</a>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <DevisSection
      subject="Contact"
      :title="c.devis.titre_formulaire"
      :eyebrow="c.devis.eyebrow"
      :intro="c.devis.intro"
      :show-contacts="false"
    >
      <template #title>{{ c.devis.titre }} <span>{{ c.devis.titre_accent }}</span></template>
    </DevisSection>
  </div>
</template>
