<script setup>
// Pile de notifications de l'administration (voir composables/useToast.js).
const { toasts, retirer } = useToast()

const styles = {
  succes: { barre: 'bg-palm', icone: 'text-forest', symbole: '✓' },
  erreur: { barre: 'bg-ember', icone: 'text-ember', symbole: '!' },
  info: { barre: 'bg-noir', icone: 'text-noir', symbole: 'i' }
}
</script>

<template>
  <div class="fixed z-50 top-4 right-4 left-4 sm:left-auto sm:w-96 flex flex-col gap-3 pointer-events-none" aria-live="polite">
    <TransitionGroup
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 translate-x-6"
      leave-active-class="transition duration-200 ease-in"
      leave-to-class="opacity-0 translate-x-6"
    >
      <div
        v-for="t in toasts"
        :key="t.id"
        :role="t.type === 'erreur' ? 'alert' : 'status'"
        class="pointer-events-auto relative flex items-start gap-3 overflow-hidden rounded-xl bg-white pl-5 pr-3 py-4 shadow-[0_12px_40px_rgba(0,0,0,0.15)]"
      >
        <span class="absolute inset-y-0 left-0 w-1.5" :class="styles[t.type].barre"></span>
        <span class="grid place-items-center w-6 h-6 shrink-0 rounded-full bg-concrete text-sm font-bold" :class="styles[t.type].icone" aria-hidden="true">{{ styles[t.type].symbole }}</span>
        <p class="flex-1 text-sm leading-relaxed text-noir pt-0.5">{{ t.texte }}</p>
        <button type="button" class="grid place-items-center w-6 h-6 shrink-0 rounded-full text-muted hover:text-noir hover:bg-concrete" aria-label="Fermer la notification" @click="retirer(t.id)">×</button>
      </div>
    </TransitionGroup>
  </div>
</template>
