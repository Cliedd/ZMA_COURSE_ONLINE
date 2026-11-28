import type { OfficialCourseSlugFr, OfficialCourseTranslationFr } from './officialCourseTranslations.types'

export const officialCourseTranslationsFrPart08 = {
  'certificat-perfectionnement-instrumental': {
    sourceTitle: 'Certificate in Instrumental Advancement',
    sourceFingerprint: '1b4e00e2',
    title: 'Certificat de perfectionnement instrumental',
    description:
      'Une formation intensive de six mois comprenant six heures de cours instrumentaux par semaine, la pratique orchestrale et de la musique de chambre, ainsi que des masterclasses avec des artistes internationaux invités. Présentez-vous à un jury final composé de professionnels.',
    skills: [
      'Cours instrumentaux intensifs, 6 h/semaine',
      'Pratique orchestrale et musique de chambre',
      'Masterclasses avec des artistes internationaux',
      'Jury final devant un panel de professionnels',
    ],
    outcomes: [
      'Perfectionnement pour musiciens expérimentés',
      'Préparation à l’entrée en licence',
    ],
    curriculum: [
      {
        title: 'Programme intensif de 6 mois',
        lessons: [
          'Cours instrumentaux, 6 h/semaine',
          'Orchestre et musique de chambre',
          'Masterclasses avec des artistes invités',
          'Jury final du certificat',
        ],
      },
    ],
  },
  'certificat-jazz-arrangement': {
    sourceTitle: 'Certificate in Jazz & Arranging',
    sourceFingerprint: 'e16153c6',
    title: 'Certificat en jazz et arrangement',
    description:
      'En trois mois, apprenez à écrire pour de petites formations de jazz, du trio au quintette. Étudiez l’orchestration jazz, transcrivez les grands maîtres, participez à un atelier de composition originale et présentez un concert public.',
    skills: [
      'Écriture pour trio, quatuor et quintette de jazz',
      'Orchestration jazz : polyphonie, contrepoint',
      'Transcription des grands maîtres (Ellington, Davis, Evans)',
      'Composition originale',
      'Concert public de présentation',
    ],
    outcomes: ['Arrangeur jazz', 'Compositeur pour petits ensembles'],
    curriculum: [
      {
        title: 'Programme de 3 mois',
        lessons: [
          'Écriture pour petits ensembles de jazz',
          'Techniques d’orchestration jazz',
          'Transcription des grands maîtres',
          'Atelier de composition originale',
          'Concert public de présentation',
        ],
      },
    ],
  },
  'certificat-instruments-du-monde': {
    sourceTitle: 'Certificate in World Instruments — Practice & Repertoire',
    sourceFingerprint: 'a2ce28a2',
    title: 'Certificat en instruments du monde : pratique et répertoire',
    description:
      'Pendant trois mois, approfondissez la technique de l’instrument de votre choix : djembé, kora, balafon, ngoni ou sanza. Travaillez un répertoire de concert de niveau intermédiaire et la pratique polyrythmique en ensemble, puis passez un jury final public.',
    skills: [
      'Technique intensive : djembé, kora, balafon, ngoni ou sanza',
      'Répertoire de concert de niveau intermédiaire',
      'Pratique polyrythmique en ensemble',
      'Jury final public',
    ],
    outcomes: ['Musicien de musiques du monde', 'Animateur culturel'],
    curriculum: [
      {
        title: 'Programme de 3 mois',
        lessons: [
          'Technique intensive sur l’instrument choisi',
          'Répertoire de concert de niveau intermédiaire',
          'Pratique polyrythmique en ensemble',
          'Jury final public',
        ],
      },
    ],
  },
  'certificat-technique-vocale': {
    sourceTitle: 'Certificate in Vocal Technique',
    sourceFingerprint: '0e81fc83',
    title: 'Certificat en technique vocale',
    description:
      'En trois mois, étudiez la physiologie de la voix, les bases du bel canto, la gestion du souffle et la diction française et italienne. Travaillez le répertoire pour chœurs et ensembles vocaux lors de cours individuels hebdomadaires et de séances collectives.',
    skills: [
      'Physiologie de la voix — bases du bel canto',
      'Gestion du souffle et diction',
      'Diction française et italienne',
      'Répertoire pour chœurs et ensembles vocaux',
      'Cours individuels hebdomadaires',
    ],
    outcomes: ['Choriste professionnel', 'Professeur de chant débutant'],
    curriculum: [
      {
        title: 'Programme de 3 mois',
        lessons: [
          'Physiologie de la voix',
          'Technique fondamentale du bel canto',
          'Gestion du souffle',
          'Diction française et italienne',
          'Répertoire pour chœurs et ensembles vocaux',
        ],
      },
    ],
  },
  'certificat-orchestration': {
    sourceTitle: 'Certificate in Orchestration',
    sourceFingerprint: '5deba6bc',
    title: 'Certificat en orchestration',
    description:
      'Pendant trois mois, apprenez les techniques d’orchestration pour petits et grands ensembles, la transcription et l’arrangement. Les partitions orchestrées sont interprétées par les étudiants instrumentistes. Le projet final consiste à arranger une œuvre traditionnelle pour orchestre de chambre.',
    skills: [
      'Orchestration pour petits et grands ensembles',
      'Transcription et arrangement',
      'Partitions interprétées en classe par les instrumentistes',
      'Projet final : arrangement d’une œuvre traditionnelle',
    ],
    outcomes: ['Arrangeur', 'Assistant compositeur'],
    curriculum: [
      {
        title: 'Programme de 3 mois',
        lessons: [
          'Techniques d’orchestration',
          'Transcription et arrangement',
          'Atelier : partitions interprétées en classe',
          'Projet final : arrangement d’une œuvre traditionnelle pour orchestre de chambre',
        ],
      },
    ],
  },
} satisfies Partial<Record<OfficialCourseSlugFr, OfficialCourseTranslationFr>>
