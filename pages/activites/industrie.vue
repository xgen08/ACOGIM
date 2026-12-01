<script setup>
import { projets } from '~/data/projets.js'

const projetsIndustrie = projets.filter((p) => p.categorie === 'Industrie')

// Textes et images modifiables depuis /admin/site/industrie (data/sectionsIndustrie.js).
const c = await useContenuPage('industrie')

// Services du pôle industriel (cahier des charges, menu 3) : numéros, couleurs et icônes ici,
// textes depuis le contenu.
const styleServices = [
  { color: 'text-forest', icon: 'search' },
  { color: 'text-orange', icon: 'layers' },
  { color: 'text-forest', icon: 'tool' },
  { color: 'text-orange', icon: 'users' },
  { color: 'text-forest', icon: 'book' },
  { color: 'text-orange', icon: 'award' }
]
const services = computed(() =>
  styleServices.map((st, i) => ({
    ...st,
    num: String(i + 1).padStart(2, '0'),
    title: c.value.prestations[`service_${i + 1}_titre`],
    text: c.value.prestations[`service_${i + 1}_texte`]
  }))
)

const publics = computed(() => (c.value.prestations.publics || '').split('\n').map((l) => l.trim()).filter(Boolean))
</script>

<template>
  <div>
    <PageHero :image="c.banniere.image" :eyebrow="c.banniere.eyebrow" :lead="c.banniere.introduction">
      {{ c.banniere.titre }} <span>{{ c.banniere.titre_accent }}</span>
    </PageHero>

    <!-- Services -->
    <section class="bg-white py-[120px]">
      <div class="mx-auto max-w-[1280px] px-8">
        <div class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div>
            <p v-reveal class="eyebrow mb-4">{{ c.prestations.eyebrow }}</p>
            <h2 v-reveal="100" class="font-display font-semibold text-[clamp(32px,4vw,48px)] leading-[1.15] text-noir">
              {{ c.prestations.titre }} <span class="text-orange italic font-normal">{{ c.prestations.titre_accent }}</span>
            </h2>
          </div>
          <ul v-reveal="200" class="flex flex-wrap gap-2" aria-label="Pour qui">
            <li
              v-for="p in publics"
              :key="p"
              class="px-4 py-2 rounded-full bg-concrete border border-black/5 text-[13px] font-medium text-charcoal"
            >
              {{ p }}
            </li>
          </ul>
        </div>

        <div class="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mt-[60px]">
          <div
            v-for="(s, i) in services"
            :key="s.num"
            v-reveal="(i % 3) * 120"
            class="flex flex-col bg-white rounded px-10 py-12 shadow-[0_4px_24px_rgba(0,0,0,0.05)] transition-shadow duration-300 hover:shadow-[0_10px_32px_rgba(0,0,0,0.08)]"
          >
            <div class="flex items-center justify-between mb-8">
              <p class="font-display text-5xl font-bold leading-none" :class="s.color">{{ s.num }}</p>
              <AppIcon :name="s.icon" class="w-10 h-10" :class="s.color" />
            </div>
            <h3 class="font-body text-[22px] font-semibold text-noir mb-4">{{ s.title }}</h3>
            <p class="text-[15px] leading-[1.8] text-muted">{{ s.text }}</p>
            <NuxtLink v-if="s.to" :to="s.to" class="btn-text mt-8 self-start">En savoir plus →</NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Qualité ISO : précision sur le rôle d'ACOGIM-CI -->
    <section class="glow isolate bg-noir text-white py-[120px]">
      <img :src="asset(c.iso.image)" alt="" class="absolute inset-0 -z-10 w-full h-full object-cover" />
      <div class="absolute inset-0 -z-10 bg-noir/85"></div>
      <div class="relative z-10 mx-auto max-w-[1280px] px-8 grid gap-12 lg:grid-cols-2 items-center">
        <div v-reveal="{ from: 'left' }">
          <p class="eyebrow !text-palm mb-4">{{ c.iso.eyebrow }}</p>
          <h2 class="font-display font-semibold text-[clamp(32px,4vw,48px)] leading-[1.15]">
            {{ c.iso.titre }} <span class="text-orange italic font-normal">{{ c.iso.titre_accent }}</span>
          </h2>
        </div>
        <div v-reveal="{ from: 'right', delay: 150 }" class="space-y-6">
          <p class="text-[17px] leading-[1.9] text-white/75 whitespace-pre-line">{{ c.iso.texte }}</p>
          <p class="flex gap-4 rounded bg-white/[0.08] border border-white/10 p-6 text-[15px] leading-[1.8] text-white/80">
            <AppIcon name="award" class="w-6 h-6 shrink-0 text-palm mt-0.5" />
            <span>
              <template v-for="(morceau, k) in enGras(c.iso.encadre)" :key="k">
                <strong v-if="morceau.gras" class="text-white font-semibold">{{ morceau.texte }}</strong>
                <template v-else>{{ morceau.texte }}</template>
              </template>
            </span>
          </p>
        </div>
      </div>
    </section>

    <!-- Projets du pôle -->
    <section v-if="projetsIndustrie.length" class="bg-concrete py-[120px]">
      <div class="mx-auto max-w-[1280px] px-8 grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-center">
        <div v-reveal="{ from: 'left' }">
          <p class="eyebrow mb-4">{{ c.projets.eyebrow }}</p>
          <h2 class="font-display font-semibold text-[clamp(28px,3.5vw,40px)] leading-[1.2] text-noir">
            {{ c.projets.titre }} <span class="text-orange italic font-normal">{{ c.projets.titre_accent }}</span>
          </h2>
          <NuxtLink to="/realisations" class="btn-text mt-8">{{ c.projets.lien }}</NuxtLink>
        </div>
        <div class="grid gap-8 sm:grid-cols-2">
          <div v-for="(p, i) in projetsIndustrie" :key="p.titre" v-reveal="i * 120">
            <ProjetCard :projet="p" class="h-full" />
          </div>
        </div>
      </div>
    </section>

    <DevisSection
      subject="Industrie"
      :title="c.devis.titre_formulaire"
      :eyebrow="c.devis.eyebrow"
      :intro="c.devis.intro"
      activite="Industrie — études, réalisation, conseil, formation, ISO"
    >
      <template #title>{{ c.devis.titre }} <span>{{ c.devis.titre_accent }}</span></template>
    </DevisSection>
  </div>
</template>
