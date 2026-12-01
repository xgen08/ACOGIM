<template>
  <div class="min-h-screen bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 py-8">
      <div class="mb-8">
        <NuxtLink :to="adminUrl('/pages')" class="text-blue-600 hover:underline">← Retour</NuxtLink>
        <h1 class="text-3xl font-bold mt-2">{{ page?.titre }}</h1>
        <p class="text-gray-600 font-mono">{{ route.params.slug }}</p>
      </div>

      <div class="grid grid-cols-3 gap-8">
        <!-- Sections -->
        <div class="col-span-2 space-y-6">
          <!-- Ajouter section -->
          <div class="bg-white p-6 rounded-lg shadow">
            <h2 class="text-xl font-bold mb-4">Ajouter une section</h2>
            <div class="space-y-3">
              <input
                v-model="newSection.nom"
                placeholder="Nom (ex: hero, features)"
                class="w-full px-3 py-2 border rounded-lg"
              />
              <input
                v-model="newSection.type"
                placeholder="Type (hero, richtext, gallery)"
                class="w-full px-3 py-2 border rounded-lg"
              />
              <button
                @click="addSection"
                class="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Ajouter
              </button>
            </div>
          </div>

          <!-- Sections -->
          <div class="space-y-4">
            <div
              v-for="section in page?.sections"
              :key="section.id"
              class="bg-white p-6 rounded-lg shadow"
            >
              <div class="flex justify-between items-start mb-4">
                <div>
                  <h3 class="text-lg font-bold">{{ section.nom }}</h3>
                  <p class="text-sm text-gray-600">{{ section.type }}</p>
                </div>
                <button
                  @click="deleteSection(section.id)"
                  class="px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200 text-sm"
                >
                  ✕ Supprimer
                </button>
              </div>

              <!-- Contenu -->
              <div class="mb-4">
                <label class="block text-sm font-medium mb-2">Contenu (JSON)</label>
                <textarea
                  :value="JSON.stringify(section.contenu, null, 2)"
                  @input="updateSectionContent(section.id, $event.target.value)"
                  class="w-full px-3 py-2 border rounded-lg font-mono text-xs"
                  rows="4"
                />
              </div>

              <!-- Assets -->
              <div>
                <h4 class="font-semibold mb-2 text-sm">Images ({{ section.assets?.length || 0 }})</h4>
                <div class="space-y-2 mb-3">
                  <div
                    v-for="asset in section.assets"
                    :key="asset.id"
                    class="flex items-center gap-2 bg-gray-100 p-2 rounded text-sm"
                  >
                    <img :src="asset.url" :alt="asset.alt" class="h-8 w-8 object-cover rounded" />
                    <span class="flex-1">{{ asset.url }}</span>
                    <button
                      @click="deleteAsset(asset.id)"
                      class="px-2 py-1 bg-red-500 text-white rounded text-xs"
                    >
                      ✕
                    </button>
                  </div>
                </div>
                <label class="block border-2 border-dashed rounded-lg p-3 text-center cursor-pointer hover:bg-gray-100 text-sm">
                  <input
                    type="file"
                    accept="image/*"
                    @change="(e) => uploadImage(section.id, e)"
                    class="hidden"
                  />
                  📤 Upload image
                </label>
              </div>
            </div>
          </div>
        </div>

        <!-- Infos -->
        <div class="bg-white p-6 rounded-lg shadow h-fit">
          <h3 class="font-bold mb-4">Infos</h3>
          <div class="space-y-3 text-sm">
            <div>
              <p class="text-gray-600">Slug</p>
              <code class="text-xs">{{ page?.slug }}</code>
            </div>
            <div>
              <p class="text-gray-600">Sections</p>
              <p>{{ page?.sections?.length || 0 }}</p>
            </div>
            <div v-if="page?.updatedAt">
              <p class="text-gray-600">Modifié</p>
              <p class="text-xs">{{ new Date(page.updatedAt).toLocaleString() }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'admin' })

const route = useRoute()
const page = ref<any>(null)
const newSection = ref({ nom: '', type: '' })

onMounted(async () => {
  page.value = await $fetch(`/api/pages/${route.params.slug}`)
})

async function addSection() {
  if (!newSection.value.nom || !newSection.value.type) {
    alert('Nom et type obligatoires')
    return
  }

  const res = await $fetch(`/api/admin/pages/${route.params.slug}/sections`, {
    method: 'POST',
    body: { nom: newSection.value.nom, type: newSection.value.type, contenu: {} }
  })

  if (res.ok) {
    page.value = await $fetch(`/api/pages/${route.params.slug}`)
    newSection.value = { nom: '', type: '' }
  }
}

async function updateSectionContent(sectionId: number, json: string) {
  try {
    await $fetch(`/api/admin/pages/${route.params.slug}/sections`, {
      method: 'POST',
      body: { id: sectionId, nom: '', type: '', contenu: JSON.parse(json) }
    })
  } catch (err) {
    console.warn('JSON invalide:', err)
  }
}

async function deleteSection(sectionId: number) {
  if (!confirm('Supprimer cette section ?')) return
  await $fetch(`/api/admin/pages/${route.params.slug}/sections/${sectionId}`, { method: 'DELETE' })
  page.value = await $fetch(`/api/pages/${route.params.slug}`)
}

async function uploadImage(sectionId: number, event: any) {
  const file = event.target.files?.[0]
  if (!file) return

  const form = new FormData()
  form.append('file', file)
  form.append('meta', JSON.stringify({ sectionId }))

  await $fetch(`/api/admin/pages/${route.params.slug}/assets`, {
    method: 'POST',
    body: form
  })
  page.value = await $fetch(`/api/pages/${route.params.slug}`)
}

async function deleteAsset(assetId: number) {
  if (!confirm('Supprimer ?')) return
  await $fetch(`/api/admin/pages/${route.params.slug}/assets/${assetId}`, { method: 'DELETE' })
  page.value = await $fetch(`/api/pages/${route.params.slug}`)
}
</script>
