// Notifications « toast » de l'administration, affichées par components/AppToasts.vue (layout admin).
//   const toast = useToast()
//   toast.succes('Modifications enregistrées.')
//   toast.erreur("L'enregistrement a échoué.")
let compteur = 0

export function useToast() {
  const toasts = useState('admin-toasts', () => [])

  function retirer(id) {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }

  function afficher(type, texte, duree = 4000) {
    const id = ++compteur
    toasts.value = [...toasts.value, { id, type, texte }]
    if (import.meta.client && duree) setTimeout(() => retirer(id), duree)
    return id
  }

  return {
    toasts,
    retirer,
    succes: (texte, duree) => afficher('succes', texte, duree),
    erreur: (texte, duree = 6000) => afficher('erreur', texte, duree),
    info: (texte, duree) => afficher('info', texte, duree)
  }
}
