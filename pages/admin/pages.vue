<template>
  <div class="min-h-screen bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 py-8">
      <div class="flex items-center justify-between mb-8">
        <h1 class="text-3xl font-bold">Pages & contenus</h1>
        <button
          @click="showNewPageForm = true"
          class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          + Nouvelle page
        </button>
      </div>

      <!-- Formulaire nouvelle page -->
      <div v-if="showNewPageForm" class="bg-white p-6 rounded-lg shadow mb-8">
        <h2 class="text-xl font-bold mb-4">Créer une nouvelle page</h2>
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium mb-1">Slug (ex: accueil, activites/industrie)</label>
            <input
              v-model="newPage.slug"
              type="text"
              class="w-full px-3 py-2 border rounded-lg"
              placeholder="accueil"
            />
          </div>
          <div>
            <label class="block text-sm font-medium mb-1">Titre</label>
            <input
              v-model="newPage.titre"
              type="text"
              class="w-full px-3 py-2 border rounded-lg"
              placeholder="Accueil"
            />
          </div>
          <div>
            <label class="block text-sm font-medium mb-1">Description (optionnel)</label>
            <textarea
              v-model="newPage.description"
              class="w-full px-3 py-2 border rounded-lg"
              placeholder="Description courte..."
              rows="3"
            />
          </div>
          <div class="flex gap-2">
            <button
              @click="createPage"
              :disabled="loading"
              class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
            >
              {{ loading ? 'Création...' : 'Créer' }}
            </button>
            <button
              @click="showNewPageForm = false"
              class="px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400"
            >
              Annuler
            </button>
          </div>
        </div>
      </div>

      <!-- Liste des pages -->
      <div class="bg-white rounded-lg shadow">
        <table class="w-full">
          <thead class="border-b">
            <tr>
              <th class="text-left px-6 py-4 font-semibold">Slug</th>
              <th class="text-left px-6 py-4 font-semibold">Titre</th>
              <th class="text-left px-6 py-4 font-semibold">Sections</th>
              <th class="text-left px-6 py-4 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="page in pages" :key="page.id" class="border-b hover:bg-gray-50">
              <td class="px-6 py-4 font-mono text-sm">{{ page.slug }}</td>
              <td class="px-6 py-4">{{ page.titre }}</td>
              <td class="px-6 py-4">{{ page.sections?.length || 0 }} sections</td>
              <td class="px-6 py-4 flex gap-2">
                <NuxtLink
                  :to="adminUrl(`/pages/${page.slug}`)"
                  class="px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
                >
                  Éditer
                </NuxtLink>
                <button
                  @click="deletePage(page.slug)"
                  class="px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200"
                >
                  Supprimer
                </button>
              </td>
            </tr>
            <tr v-if="pages.length === 0">
              <td colspan="4" class="px-6 py-8 text-center text-gray-500">
                Aucune page. Créez-en une pour commencer !
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: 'admin'
})

interface Page {
  id: number
  slug: string
  titre: string
  description?: string
  sections?: Array<any>
}

const pages = ref<Page[]>([])
const showNewPageForm = ref(false)
const loading = ref(false)
const newPage = ref({ slug: '', titre: '', description: '' })

onMounted(async () => {
  await loadPages()
})

async function loadPages() {
  try {
    pages.value = await $fetch('/api/pages')
  } catch (err) {
    console.error('Erreur:', err)
  }
}

async function createPage() {
  if (!newPage.value.slug || !newPage.value.titre) {
    alert('Slug et titre obligatoires')
    return
  }

  loading.value = true
  try {
    const res = await $fetch('/api/admin/pages', {
      method: 'POST',
      body: {
        slug: newPage.value.slug,
        titre: newPage.value.titre,
        description: newPage.value.description || null
      }
    })

    if (res.ok) {
      await loadPages()
      showNewPageForm.value = false
      newPage.value = { slug: '', titre: '', description: '' }
    }
  } catch (err: any) {
    alert(`Erreur: ${err.data?.statusMessage || err.message}`)
  } finally {
    loading.value = false
  }
}

async function deletePage(slug: string) {
  if (!confirm(`Supprimer la page "${slug}" et tout son contenu ?`)) return

  try {
    await $fetch(`/api/admin/pages/${slug}`, { method: 'DELETE' })
    await loadPages()
  } catch (err: any) {
    alert(`Erreur: ${err.data?.statusMessage || err.message}`)
  }
}
</script>
