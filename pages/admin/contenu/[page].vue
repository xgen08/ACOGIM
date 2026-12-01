<template>
  <div class="min-h-screen bg-gray-50">
    <div class="max-w-6xl mx-auto px-4 py-8">
      <NuxtLink :to="adminUrl('/contenu')" class="text-blue-600 hover:underline mb-4 block">← Retour</NuxtLink>
      <h1 class="text-3xl font-bold mb-8">{{ contenu?.nom }}</h1>

      <div v-if="loading" class="text-center py-8">Chargement...</div>

      <div v-else-if="contenu" class="space-y-8">
        <div v-for="(section, sectionId) in contenu.sections" :key="sectionId" class="bg-white p-6 rounded-lg shadow">
          <h2 class="text-2xl font-bold mb-4">{{ section.label }}</h2>

          <!-- Données tabulaires -->
          <div v-if="section.type === 'data' && Array.isArray(section.data) && section.data.length" class="overflow-x-auto">
            <table class="w-full text-sm border">
              <thead class="border-b bg-gray-50">
                <tr>
                  <th v-for="col in getCols(section.data[0])" :key="col" class="px-4 py-2 text-left">
                    {{ col }}
                  </th>
                  <th class="px-4 py-2 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, idx) in section.data" :key="idx" class="border-b hover:bg-gray-50">
                  <td v-for="col in getCols(section.data[0])" :key="col" class="px-4 py-2 truncate">
                    {{ String(item[col] || '').substring(0, 40) }}
                  </td>
                  <td class="px-4 py-2">
                    <button
                      @click="editItem(item, sectionId, idx)"
                      class="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs"
                    >
                      ✏️ Éditer
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div v-else class="text-gray-500 py-4">
            {{ section.data?.length ? '0 élément' : 'Aucune donnée' }}
          </div>
        </div>
      </div>

      <!-- Modal édition -->
      <div v-if="editingData" class="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
        <div class="bg-white rounded-lg max-w-2xl w-full p-6 max-h-[80vh] overflow-y-auto">
          <h3 class="text-xl font-bold mb-4">Éditer</h3>
          <div class="space-y-3 mb-6">
            <div v-for="(val, key) in editingData" :key="key">
              <label class="text-sm font-medium">{{ key }}</label>
              <textarea
                v-if="typeof val === 'object'"
                :value="JSON.stringify(val, null, 2)"
                @input="editingData[key] = $event.target.value"
                class="w-full px-3 py-2 border rounded font-mono text-xs"
                rows="3"
              />
              <input
                v-else
                type="text"
                :value="val"
                @input="editingData[key] = $event.target.value"
                class="w-full px-3 py-2 border rounded"
              />
            </div>
          </div>
          <div class="flex gap-2">
            <button @click="closeEdit" class="px-4 py-2 bg-gray-300 rounded">Annuler</button>
            <button @click="closeEdit" class="px-4 py-2 bg-blue-600 text-white rounded">Sauvegarder (non implémenté)</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: 'admin',
  layout: 'admin'
})

const route = useRoute()
const contenu = ref<any>(null)
const loading = ref(true)
const editingData = ref<any>(null)

onMounted(async () => {
  contenu.value = await $fetch(`/api/admin/contenu/${route.params.page}`)
  loading.value = false
})

function getCols(item: any): string[] {
  return Object.keys(item).filter(k => typeof item[k] !== 'object').slice(0, 3)
}

function editItem(item: any, sectionId: string, idx: number) {
  editingData.value = { ...item }
}

function closeEdit() {
  editingData.value = null
}
</script>
