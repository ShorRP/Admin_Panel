export const BOT_LOG_FAMILY_KEYS = [
  "rules",
  "voice-channels",
  "tickets",
  "game-servers",
  "automatic-sanctions",
  "reception",
] as const

export type BotLogFamilyKey = (typeof BOT_LOG_FAMILY_KEYS)[number]

export const BOT_LOG_FAMILIES: Record<
  BotLogFamilyKey,
  { label: string; actions: readonly string[] }
> = {
  rules: { label: "Règlement", actions: ["Rôle Membre donné"] },
  "voice-channels": {
    label: "Vocaux",
    actions: [
      "Vocal créé",
      "Vocal supprimé",
      "Focus Mode activé",
      "Focus Mode désactivé",
      "Membre expulsé",
    ],
  },
  tickets: { label: "Tickets", actions: ["Ticket ouvert", "Ticket fermé"] },
  "game-servers": { label: "Serveurs de jeu", actions: ["Salon renommé"] },
  "automatic-sanctions": {
    label: "Sanctions automatiques",
    actions: ["Membre expulsé", "Compte banni"],
  },
  reception: {
    label: "Accueil",
    actions: ["Arrivée annoncée", "Départ annoncé"],
  },
}

export function familyKeyOfLabel(label: string): BotLogFamilyKey | null {
  return (
    BOT_LOG_FAMILY_KEYS.find((key) => BOT_LOG_FAMILIES[key].label === label) ??
    null
  )
}
