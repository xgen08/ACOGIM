import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core'

// Comptes du tableau de bord /admin.
export const users = sqliteTable('users', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  email: text('email').notNull().unique(),
  nom: text('nom').notNull(),
  passwordHash: text('password_hash').notNull(),
  role: text('role', { enum: ['admin', 'commercial'] }).notNull().default('admin'),
  createdAt: text('created_at').notNull()
})

// Demandes envoyées par les formulaires du site (devis et contact).
export const demandes = sqliteTable('demandes', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  nom: text('nom').notNull(),
  telephone: text('telephone').notNull(),
  email: text('email'),
  activite: text('activite'),
  message: text('message').notNull(),
  sujet: text('sujet'), // titre du formulaire d'origine (ex. « Industrie »)
  page: text('page'), // adresse de la page d'origine (ex. /activites/industrie)
  statut: text('statut', { enum: ['nouveau', 'en_cours', 'traite', 'sans_suite'] }).notNull().default('nouveau'),
  notes: text('notes'),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull()
})

// Contenu des pages éditables du site (pages statiques, sections, etc.).
export const pages = sqliteTable('pages', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  slug: text('slug').notNull().unique(), // ex: "accueil", "activites/industrie"
  titre: text('titre').notNull(),
  description: text('description'),
  updatedAt: text('updated_at').notNull(),
  createdAt: text('created_at').notNull()
})

// Sections d'une page (hero, contenu, gallery, etc.).
export const pageSections = sqliteTable('page_sections', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  pageId: integer('page_id').notNull(),
  nom: text('nom').notNull(), // ex: "hero", "features", "gallery"
  type: text('type').notNull(), // ex: "hero", "richtext", "gallery", "team"
  ordre: integer('ordre').notNull().default(0), // pour le tri
  contenu: text('contenu'), // JSON: {title, description, buttonText, ...}
  updatedAt: text('updated_at').notNull(),
  createdAt: text('created_at').notNull()
})

// Images et assets des pages.
export const pageAssets = sqliteTable('page_assets', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  pageSectionId: integer('page_section_id').notNull(),
  type: text('type').notNull(), // 'image', 'video', 'document'
  url: text('url').notNull(), // chemin relatif: /uploads/image.jpg
  alt: text('alt'), // texte alternatif pour les images
  titre: text('titre'), // titre optionnel
  ordre: integer('ordre').notNull().default(0),
  uploadedAt: text('uploaded_at').notNull()
})

// Historique des modifications de contenu
export const sectionHistory = sqliteTable('section_history', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  pageId: text('page_id').notNull(), // ex: 'accueil', 'qui-sommes-nous'
  sectionName: text('section_name').notNull(), // ex: 'hero', 'poles'
  userId: integer('user_id').notNull(),
  changeType: text('change_type').notNull(), // 'text_edit', 'image_upload', 'delete'
  fieldName: text('field_name'), // ex: 'titre', 'image_url'
  oldValue: text('old_value'), // valeur avant
  newValue: text('new_value'), // valeur après
  createdAt: text('created_at').notNull()
})

// Contenu modifié d'une section de page (ex. accueil / banniere).
// Les champs non modifiés gardent leur valeur par défaut (data/sectionsAccueil.js).
export const sectionContenus = sqliteTable('section_contenus', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  pageId: text('page_id').notNull(), // ex: 'accueil'
  section: text('section').notNull(), // ex: 'banniere'
  contenu: text('contenu').notNull(), // JSON : { cle: valeur }
  updatedAt: text('updated_at').notNull()
})

export const STATUTS =['nouveau', 'en_cours', 'traite', 'sans_suite'] as const
