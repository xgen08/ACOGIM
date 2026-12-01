<template>
  <div class="flex-1 flex overflow-hidden">
    <!-- PAGES + SECTIONS (Colonne gauche) -->
    <div class="w-80 border-r border-gray-200 overflow-y-auto bg-white">
      <div class="p-4 border-b sticky top-0 bg-white z-10"><h3 class="font-bold text-lg">📄 Pages</h3></div>
      <div class="p-2 space-y-1">
        <button v-for="page in pages" :key="page.id" @click="selectedPage = page.id"
          :class="[selectedPage === page.id ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-100',
          'w-full text-left px-4 py-2 rounded-lg font-medium transition-colors text-sm']">
          {{ page.nom }}
        </button>
      </div>

      <div class="p-4 border-t sticky top-0 bg-white z-10"><h3 class="font-bold text-lg">📋 Sections</h3></div>
      <div class="p-2 space-y-1 pb-20">
        <button v-for="section in currentSections" :key="section.id" @click="selectedSection = section"
          :class="[selectedSection?.id === section.id ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200',
          'w-full text-left px-4 py-2 rounded-lg font-medium transition-colors text-sm']">
          {{ section.nom }}
        </button>
      </div>
    </div>

    <!-- ÉDITEUR (Colonne droite) -->
    <div class="flex-1 overflow-y-auto p-8">
      <div v-if="selectedSection" class="max-w-3xl">
        <div class="flex items-center justify-between mb-6">
          <div>
            <p class="text-gray-600 text-sm">{{ currentPage?.nom }}</p>
            <h2 class="text-3xl font-bold">{{ selectedSection.nom }}</h2>
          </div>
          <button @click="showHistory = !showHistory" class="px-4 py-2 bg-gray-200 text-gray-700 rounded">
            {{ showHistory ? '✎ Éditer' : '📋 Historique' }}
          </button>
        </div>

        <div v-if="!showHistory" class="bg-white p-6 rounded-lg shadow space-y-4">
          <div><label class="block text-sm font-medium mb-2">Titre</label>
            <input v-model="editData.titre" type="text" class="w-full px-3 py-2 border rounded-lg"/></div>
          <div><label class="block text-sm font-medium mb-2">Description</label>
            <textarea v-model="editData.desc" class="w-full px-3 py-2 border rounded-lg h-32"/></div>
          <div><label class="block text-sm font-medium mb-2">Image</label>
            <div class="border-2 border-dashed rounded-lg p-4 text-center bg-gray-50">
              <input type="file" accept="image/*" @change="handleImageUpload" class="hidden" ref="fileInput"/>
              <button @click="$refs.fileInput?.click()" class="text-blue-600 hover:underline font-medium">📤 Uploader</button>
            </div>
          </div>
          <div class="flex gap-2 pt-4 border-t">
            <button @click="saveChanges" class="px-6 py-2 bg-green-600 text-white rounded">✓ Sauvegarder</button>
            <button @click="resetEdit" class="px-6 py-2 bg-gray-300 text-gray-700 rounded">✕ Annuler</button>
          </div>
        </div>

        <div v-else class="bg-white p-6 rounded-lg shadow">
          <h3 class="font-bold text-lg mb-4">📋 Historique</h3>
          <div v-if="history.length" class="space-y-3">
            <div v-for="entry in history" :key="entry.id" class="border-l-4 border-blue-500 pl-4 py-2">
              <div class="flex justify-between"><span class="font-medium">{{ entry.fieldName }}</span>
                <span class="text-sm text-gray-600">{{ formatDate(entry.createdAt) }}</span></div>
              <div class="text-sm text-gray-700">{{ entry.changeType }}</div>
            </div>
          </div>
          <div v-else class="text-gray-500 py-8">Aucune modification</div>
        </div>
      </div>
      <div v-else class="text-center text-gray-500 py-16"><p class="text-lg">👈 Sélectionnez une section</p></div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'admin', layout: 'admin' })
const selectedPage = ref('accueil')
const selectedSection = ref<any>(null)
const showHistory = ref(false)
const editData = ref<any>({})
const history = ref<any[]>([])
const fileInput = ref()

const pages = [
  { id: 'accueil', nom: '🏠 Accueil' },
  { id: 'qui-sommes-nous', nom: '👥 Qui sommes-nous' },
  { id: 'realisations', nom: '🏗️ Réalisations' },
  { id: 'phototheque', nom: '📸 Photothèque' },
  { id: 'immobilier', nom: '🏢 Immobilier' },
  { id: 'industrie', nom: '⚙️ Industrie' },
  { id: 'construction', nom: '🔨 Construction' }
]

const sectionsMap: Record<string, any[]> = {
  accueil: [{ id: 'hero', nom: 'Hero Carousel' }, { id: 'presentation', nom: 'Présentation ACOGIM-CI' }, { id: 'activites', nom: 'Nos activités' }, { id: 'engagements', nom: 'Engagements' }, { id: 'projets', nom: 'Projets Carousel' }, { id: 'chiffres', nom: 'Chiffres clés' }, { id: 'annonces', nom: 'Annonces immobilières' }],
  'qui-sommes-nous': [{ id: 'fiche', nom: 'Fiche entreprise' }, { id: 'presentation', nom: 'Présentation' }, { id: 'histoire', nom: 'Historique' }, { id: 'vision', nom: 'Vision & Mission' }, { id: 'valeurs', nom: 'Valeurs' }, { id: 'equipe', nom: 'Équipe' }],
  realisations: [{ id: 'projets', nom: 'Projets' }],
  phototheque: [{ id: 'photos', nom: 'Photos' }],
  immobilier: [{ id: 'accompagnement', nom: 'Accompagnement' }, { id: 'proprietes', nom: 'Propriétés' }],
  industrie: [{ id: 'services', nom: 'Services' }, { id: 'projets', nom: 'Projets' }],
  construction: [{ id: 'demarche', nom: 'Démarche' }, { id: 'projets', nom: 'Projets' }]
}

const currentPage = computed(() => pages.find(p => p.id === selectedPage.value))
const currentSections = computed(() => sectionsMap[selectedPage.value] || [])

function formatDate(date: string) { return new Date(date).toLocaleString('fr-FR') }
function handleImageUpload() { alert('Upload non implémenté') }
function saveChanges() { alert('Sauvegarde non implémentée') }
function resetEdit() { editData.value = {} }

watch(() => selectedSection.value, () => { editData.value = { titre: '', desc: '' }; showHistory.value = false })
</script>
