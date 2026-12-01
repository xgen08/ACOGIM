<script setup>
definePageMeta({ layout: false })
useHead({ title: 'Premier compte — Administration ACOGIM-CI' })
useSeoMeta({ robots: 'noindex, nofollow' })

const { fetch: rafraichirSession } = useUserSession()

// Cette page ne sert qu'une fois : tant qu'aucun compte n'existe.
const { needsSetup, codeRequis } = await $fetch('/api/auth/setup')
if (!needsSetup) await navigateTo(adminUrl('/login'))

const form = reactive({ code: '', nom: '', email: '', password: '', confirmation: '' })
const erreur = ref('')
const envoi = ref(false)

async function creer() {
  erreur.value = ''
  if (form.password !== form.confirmation) {
    erreur.value = 'Les deux mots de passe ne correspondent pas.'
    return
  }
  envoi.value = true
  try {
    await $fetch('/api/auth/setup', { method: 'POST', body: { code: form.code, nom: form.nom, email: form.email, password: form.password } })
    await rafraichirSession()
    await navigateTo(adminUrl())
  } catch (e) {
    erreur.value = e?.data?.data?.issues?.[0]?.message || e?.data?.statusMessage || 'Création impossible.'
  } finally {
    envoi.value = false
  }
}

const champ = 'w-full rounded-lg bg-concrete border border-transparent px-4 py-3 text-[15px] text-noir focus:bg-white focus:border-palm focus:outline-none focus:ring-2 focus:ring-palm/30'
const label = 'block text-[11px] font-semibold uppercase tracking-[0.15em] text-muted mb-2'
</script>

<template>
  <div class="min-h-screen grid place-items-center bg-concrete px-5 py-12">
    <div class="w-full max-w-[460px]">
      <img :src="asset('/images/logo/acogim-lockup.png')" alt="ACOGIM-CI" class="h-24 w-auto mx-auto mb-8" />
      <form class="bg-white rounded-2xl p-8 shadow-[0_10px_40px_rgba(0,0,0,0.08)] space-y-5" @submit.prevent="creer">
        <div>
          <p class="eyebrow mb-2">Première connexion</p>
          <h1 class="font-display text-3xl font-semibold text-noir mb-2">Créer le compte administrateur</h1>
          <p class="text-sm text-muted">Ce compte aura accès à tout le tableau de bord. Cette étape n'est proposée qu'une seule fois.</p>
        </div>
        <div v-if="codeRequis">
          <label for="code" :class="label">Code d'installation</label>
          <input id="code" v-model="form.code" type="password" required autocomplete="off" :class="champ" />
          <p class="mt-1 text-xs text-muted">Valeur de NUXT_ADMIN_SETUP_TOKEN définie sur le serveur.</p>
        </div>
        <div>
          <label for="nom" :class="label">Nom</label>
          <input id="nom" v-model="form.nom" required autocomplete="name" :class="champ" />
        </div>
        <div>
          <label for="email" :class="label">E-mail</label>
          <input id="email" v-model="form.email" type="email" required autocomplete="username" :class="champ" />
        </div>
        <div>
          <label for="password" :class="label">Mot de passe (10 caractères minimum)</label>
          <input id="password" v-model="form.password" type="password" required minlength="10" autocomplete="new-password" :class="champ" />
        </div>
        <div>
          <label for="confirmation" :class="label">Confirmer le mot de passe</label>
          <input id="confirmation" v-model="form.confirmation" type="password" required autocomplete="new-password" :class="champ" />
        </div>
        <p v-if="erreur" class="text-sm text-ember" role="alert">{{ erreur }}</p>
        <button type="submit" :disabled="envoi" class="w-full h-12 rounded-lg bg-ember text-white font-semibold hover:bg-orange transition-colors disabled:opacity-60">
          {{ envoi ? 'Création…' : 'Créer le compte' }}
        </button>
      </form>
    </div>
  </div>
</template>
