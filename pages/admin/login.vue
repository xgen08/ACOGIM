<script setup>
definePageMeta({ layout: false })
useHead({ title: 'Connexion — Administration ACOGIM-CI' })
useSeoMeta({ robots: 'noindex, nofollow' })

const { loggedIn, fetch: rafraichirSession } = useUserSession()

// Aucun compte encore : on passe par la création du premier administrateur.
const { needsSetup } = await $fetch('/api/auth/setup')
if (needsSetup) await navigateTo(adminUrl('/setup'))
else if (loggedIn.value) await navigateTo(adminUrl())

const form = reactive({ email: '', password: '' })
const erreur = ref('')
const envoi = ref(false)

async function connexion() {
  erreur.value = ''
  envoi.value = true
  try {
    await $fetch('/api/auth/login', { method: 'POST', body: form })
    await rafraichirSession()
    await navigateTo(adminUrl())
  } catch (e) {
    erreur.value = e?.data?.statusMessage || 'Connexion impossible.'
  } finally {
    envoi.value = false
  }
}

const champ = 'w-full rounded-lg bg-concrete border border-transparent px-4 py-3 text-[15px] text-noir focus:bg-white focus:border-palm focus:outline-none focus:ring-2 focus:ring-palm/30'
</script>

<template>
  <div class="min-h-screen grid place-items-center bg-concrete px-5 py-12">
    <div class="w-full max-w-[420px]">
      <img :src="asset('/images/logo/acogim-lockup.png')" alt="ACOGIM-CI" class="h-24 w-auto mx-auto mb-8" />
      <form class="bg-white rounded-2xl p-8 shadow-[0_10px_40px_rgba(0,0,0,0.08)] space-y-5" @submit.prevent="connexion">
        <div>
          <p class="eyebrow mb-2">Administration</p>
          <h1 class="font-display text-3xl font-semibold text-noir">Connexion</h1>
        </div>
        <div>
          <label for="email" class="block text-[11px] font-semibold uppercase tracking-[0.15em] text-muted mb-2">E-mail</label>
          <input id="email" v-model="form.email" type="email" required autocomplete="username" :class="champ" />
        </div>
        <div>
          <label for="password" class="block text-[11px] font-semibold uppercase tracking-[0.15em] text-muted mb-2">Mot de passe</label>
          <input id="password" v-model="form.password" type="password" required autocomplete="current-password" :class="champ" />
        </div>
        <p v-if="erreur" class="text-sm text-ember" role="alert">{{ erreur }}</p>
        <button type="submit" :disabled="envoi" class="w-full h-12 rounded-lg bg-ember text-white font-semibold hover:bg-orange transition-colors disabled:opacity-60">
          {{ envoi ? 'Connexion…' : 'Se connecter' }}
        </button>
      </form>
    </div>
  </div>
</template>
