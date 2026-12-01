import { desc } from 'drizzle-orm'

const LIBELLES: Record<string, string> = { nouveau: 'Nouveau', en_cours: 'En cours', traite: 'Traité', sans_suite: 'Sans suite' }

// Export CSV lisible directement dans Excel (séparateur « ; », accents conservés).
export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const lignes = await useDb().select().from(schema.demandes).orderBy(desc(schema.demandes.createdAt))

  const cellule = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`
  const entetes = ['Date', 'Statut', 'Nom', 'Téléphone', 'E-mail', 'Activité', 'Formulaire', 'Page', 'Message', 'Notes']
  const csv = [
    entetes.map(cellule).join(';'),
    ...lignes.map((d) => [
      new Date(d.createdAt).toLocaleString('fr-FR'),
      LIBELLES[d.statut] ?? d.statut,
      d.nom, d.telephone, d.email, d.activite, d.sujet, d.page, d.message, d.notes
    ].map(cellule).join(';'))
  ].join('\r\n')

  setHeader(event, 'Content-Type', 'text/csv; charset=utf-8')
  setHeader(event, 'Content-Disposition', `attachment; filename="demandes-acogim-${new Date().toISOString().slice(0, 10)}.csv"`)
  return '﻿' + csv
})
