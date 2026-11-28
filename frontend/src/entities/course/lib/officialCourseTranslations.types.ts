export interface OfficialCourseTranslationFr {
  sourceTitle: string
  sourceFingerprint: string
  title: string
  description: string
  skills: string[]
  outcomes: string[]
  curriculum: Array<{ title: string; lessons: string[] }>
}

export type OfficialCourseSlugFr =
  | 'licence-interpretation-instrumentale'
  | 'master-interpretation-recherche-artistique'
  | 'licence-jazz-musiques-improvisees'
  | 'master-jazz-performance-direction-ensemble'
  | 'licence-percussion-musiques-du-monde'
  | 'master-interpretation-fusion-mondiale'
  | 'licence-chant-techniques-vocales'
  | 'master-chant-lyrique-opera'
  | 'licence-composition-ecriture-musicale'
  | 'master-composition-creation-musicale'
  | 'master-composition-musique-image'
  | 'licence-techniques-son-production'
  | 'master-production-mixage-postproduction'
  | 'licence-audiovisuel-broadcast'
  | 'master-postproduction-sound-design'
  | 'licence-pedagogie-musicale'
  | 'master-didactique-transmission-musicale'
  | 'licence-musicologie-patrimoine'
  | 'master-ethnomusicologie-patrimoine'
  | 'master-management-arts-industries-culturelles'
  | 'doctorat-pratique-artistique-dma'
  | 'doctorat-musicologie-phd'
  | 'certificat-perfectionnement-instrumental'
  | 'certificat-jazz-arrangement'
  | 'certificat-instruments-du-monde'
  | 'certificat-technique-vocale'
  | 'certificat-orchestration'
  | 'certificat-musique-film-sound-design'
  | 'certificat-home-studio-professionnel'
  | 'certificat-mastering-streaming'
  | 'certificat-gestion-carriere-artistique'
  | 'certificat-eveil-musical-enfants'
