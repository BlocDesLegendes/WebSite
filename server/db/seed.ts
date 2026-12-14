import { hashPassword } from '../utils/password'
import { articles, events, settings, timeSlots, users } from './schema'
import type { useDb } from '../utils/db'

type Db = ReturnType<typeof useDb>

// Seed idempotent : ne remplit que les tables vides.
// Données de démonstration pour le POC — à remplacer par les vraies infos du club.
export function seedIfEmpty(db: Db) {
  //Nothing
}
