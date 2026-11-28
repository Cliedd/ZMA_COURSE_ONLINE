import { i18n } from '@/shared/config/i18n'
import type { Course } from '../model/course.schema'

interface OfficialCourseTranslation {
  title: string
  description: string
}

const frenchOfficialCourses: Record<string, OfficialCourseTranslation> = {
  'licence-interpretation-instrumentale': {
    title: 'Licence en interprétation instrumentale',
    description: 'Formez-vous aux exigences des plus grandes académies du monde. Travaillez la technique instrumentale avec les méthodes de Czerny, Kreutzer, Arban et Taffanel-Gaubert. Explorez un répertoire allant du baroque au romantisme, jusqu’à la création contemporaine.',
  },
  'master-interpretation-recherche-artistique': {
    title: 'Master en interprétation et recherche artistique',
    description: 'Bénéficiez de deux heures de cours individuels par semaine avec un maître renommé. Approfondissez le grand répertoire soliste, l’analyse de l’interprétation historique et la pratique avancée de la musique d’ensemble des XXe et XXIe siècles. Réalisez un mémoire de recherche artistique.',
  },
  'licence-jazz-musiques-improvisees': {
    title: 'Licence en jazz et musiques improvisées',
    description: 'Étudiez les méthodes de référence de David Baker, Jerry Coker et Mark Levine. Maîtrisez l’harmonie jazz, les modes, le bebop et le post-bop. Parcourez l’histoire du jazz, de ses origines aux courants contemporains, et jouez en big band comme en petites formations.',
  },
  'master-jazz-performance-direction-ensemble': {
    title: 'Master en interprétation jazz et direction d’ensemble',
    description: 'Perfectionnez votre pratique instrumentale au plus haut niveau. Composez et arrangez pour de grands ensembles de 10 à 20 musiciens, en étudiant les orchestrations de référence d’Ellington, Basie, Maria Schneider et Ibrahim. Réalisez un album complet en studio.',
  },
  'licence-percussion-musiques-du-monde': {
    title: 'Licence en percussions du monde et traditions musicales',
    description: 'Au cœur de l’identité de ZMA, cette formation enseigne le djembé, le balafon, la kora, le ngoni, la sanza et le tambour parlant avec la même exigence que la musique classique occidentale. Travaillez la polyrythmie, la collecte de terrain et la fusion mondiale aux côtés de musiciens virtuoses de renommée internationale.',
  },
  'master-interpretation-fusion-mondiale': {
    title: 'Master en interprétation de fusion mondiale et création originale',
    description: 'Bénéficiez de cours individuels de haut niveau avec un maître renommé. Composez pour de grands ensembles de fusion mondiale et étudiez le parcours d’artistes de référence tels que Richard Bona, Youssou N’Dour, Angélique Kidjo et Rokia Traoré.',
  },
  'licence-chant-techniques-vocales': {
    title: 'Licence en chant et technique vocale',
    description: 'Apprenez le bel canto, référence de ZMA en matière de formation vocale. Étudiez l’anatomie de la voix, le soutien diaphragmatique, le placement vocal et la diction en français, italien, anglais et dans d’autres langues. Explorez l’opéra, la mélodie française, le lied, le spiritual et le chant du monde.',
  },
  'master-chant-lyrique-opera': {
    title: 'Master en chant lyrique et arts vocaux',
    description: 'Préparez vos rôles d’opéra avec un coach vocal et un metteur en scène. Travaillez le répertoire de Mozart, Verdi, Puccini, Debussy et Britten, tout en étudiant des interprètes majeurs tels que Jessye Norman, Leontyne Price et Angélique Kidjo. Incarnez un rôle complet sur scène devant un public.',
  },
  'licence-composition-ecriture-musicale': {
    title: 'Licence en composition et écriture musicale',
    description: 'Maîtrisez l’harmonie tonale, le contrepoint et l’analyse des formes musicales. Étudiez l’orchestration par familles d’instruments, l’écriture modale et pentatonique du monde, ainsi que les logiciels Sibelius et MuseScore. Composez la musique d’un court métrage.',
  },
  'master-composition-creation-musicale': {
    title: 'Master en composition et création musicale',
    description: 'Composez pour orchestre et grands ensembles. Explorez les techniques contemporaines — multiphoniques, micro-intervalles, clusters et spectralisme — ainsi que la musique électroacoustique et l’écriture pour le cinéma et la télévision. Enregistrez votre œuvre avec un orchestre ou un ensemble professionnel.',
  },
  'master-composition-musique-image': {
    title: 'Master en composition pour l’image',
    description: 'Analysez les grandes musiques de film de Herrmann, Williams, Zimmer et Morricone, ainsi que celles de compositeurs du monde entier. Travaillez la synchronisation musicale, la création sonore et le bruitage, puis réalisez une musique complète en partenariat avec une école de cinéma.',
  },
  'licence-techniques-son-production': {
    title: 'Licence en ingénierie du son et production musicale',
    description: 'Apprenez selon les standards d’Abbey Road, du SAE Institute et de Berklee. Maîtrisez Pro Tools, Logic Pro, les consoles SSL et Neve, l’enregistrement multipiste, les percussions du monde, le mixage, la compression et la réverbération. Produisez un EP de quatre à six titres.',
  },
  'master-production-mixage-postproduction': {
    title: 'Master en production musicale, mixage et postproduction avancés',
    description: 'Approfondissez l’enregistrement orchestral et symphonique ainsi que le mixage professionnel par stems et par comparaison de références. Maîtrisez le mastering numérique et les normes de niveau sonore des plateformes, puis le mixage immersif 5.1 et binaural. Produisez un album complet de A à Z.',
  },
  'licence-audiovisuel-broadcast': {
    title: 'Licence en audiovisuel et diffusion',
    description: 'Apprenez la production vidéo, l’éclairage et la postproduction avec Premiere Pro et DaVinci Resolve. Utilisez Pro Tools en postproduction, travaillez en régie TV et radio, diffusez en direct avec OBS, Wirecast ou YouTube Live et réalisez des captations de concerts multicaméras.',
  },
  'master-postproduction-sound-design': {
    title: 'Master en postproduction et design sonore',
    description: 'Créez des univers sonores pour le cinéma international. Approfondissez le montage des dialogues, le doublage et le bruitage, puis assurez la supervision musicale d’un projet audiovisuel. Votre mémoire portera sur l’identité sonore d’un film majeur du cinéma mondial.',
  },
  'licence-pedagogie-musicale': {
    title: 'Licence en pédagogie musicale',
    description: 'Étudiez les méthodes de référence de Kodály, Orff et Dalcroze, adaptées à des contextes culturels variés. Découvrez la psychologie du développement, les méthodes d’enseignement instrumental et effectuez un stage en école de musique. Concevez des supports pédagogiques adaptés.',
  },
  'master-didactique-transmission-musicale': {
    title: 'Master en didactique et transmission musicale',
    description: 'Explorez la pédagogie de la création musicale et l’enseignement spécialisé aux jeunes enfants, aux adultes débutants et aux personnes en situation de handicap. Concevez un cursus complet et animez votre propre session de formation de deux jours.',
  },
  'licence-musicologie-patrimoine': {
    title: 'Licence en musicologie et patrimoine musical mondial',
    description: 'Étudiez l’histoire des traditions musicales du monde, des civilisations anciennes à nos jours. Découvrez l’ethnomusicologie de Charles Seeger, John Blacking et Simha Arom, l’organologie selon Hornbostel-Sachs et les archives sonores numériques du Phonogrammarchiv, de l’ILAM et de l’UNESCO.',
  },
  'master-ethnomusicologie-patrimoine': {
    title: 'Master en ethnomusicologie et sauvegarde du patrimoine immatériel',
    description: 'Apprenez les méthodes de terrain : enregistrement, accords avec les communautés et éthique. Étudiez la Convention de l’UNESCO de 2003 sur le patrimoine immatériel et la propriété intellectuelle des musiques traditionnelles auprès de l’OAPI. Organisez un concert de restitution et enregistrez le répertoire collecté.',
  },
  'master-management-arts-industries-culturelles': {
    title: 'Master en management des arts et industries culturelles',
    description: 'Développez les compétences professionnelles recherchées par l’industrie musicale mondiale. Étudiez le droit d’auteur — SOCAM, OAPI et BSIC —, la distribution sur Boomplay, Audiomack et Africori, la programmation de tournées et les contrats discographiques. Effectuez un stage obligatoire de trois mois dans une organisation culturelle.',
  },
  'doctorat-pratique-artistique-dma': {
    title: 'Doctorat en pratique artistique (DMA)',
    description: 'Un parcours de trois ans associant cours individuels de niveau virtuose (au moins deux heures par semaine), séminaires de recherche-création et au moins trois récitals ou concerts publics par an. Présentez une thèse artistique et un mémoire de 80 pages, encadrez des cours de première année et participez à des conférences internationales.',
  },
  'doctorat-musicologie-phd': {
    title: 'Doctorat en musicologie (Ph.D.)',
    description: 'Un parcours de trois ans consacré à une recherche originale en musicologie mondiale. Rédigez une thèse d’au moins 250 pages, publiez au moins deux articles dans des revues à comité de lecture, assurez 60 heures annuelles d’enseignement encadré, participez à deux conférences internationales et soutenez votre travail devant un jury international.',
  },
  'certificat-perfectionnement-instrumental': {
    title: 'Certificat de perfectionnement instrumental',
    description: 'Une formation intensive de six mois comprenant six heures de cours instrumentaux par semaine, la pratique orchestrale et de la musique de chambre, ainsi que des masterclasses avec des artistes internationaux invités. Présentez-vous à un jury final composé de professionnels.',
  },
  'certificat-jazz-arrangement': {
    title: 'Certificat en jazz et arrangement',
    description: 'En trois mois, apprenez à écrire pour de petites formations de jazz, du trio au quintette. Étudiez l’orchestration jazz, transcrivez les grands maîtres, participez à un atelier de composition originale et présentez un concert public.',
  },
  'certificat-instruments-du-monde': {
    title: 'Certificat en instruments du monde : pratique et répertoire',
    description: 'Pendant trois mois, approfondissez la technique de l’instrument de votre choix : djembé, kora, balafon, ngoni ou sanza. Travaillez un répertoire de concert de niveau intermédiaire et la pratique polyrythmique en ensemble, puis passez un jury final public.',
  },
  'certificat-technique-vocale': {
    title: 'Certificat en technique vocale',
    description: 'En trois mois, étudiez la physiologie de la voix, les bases du bel canto, la gestion du souffle et la diction française et italienne. Travaillez le répertoire pour chœurs et ensembles vocaux lors de cours individuels hebdomadaires et de séances collectives.',
  },
  'certificat-orchestration': {
    title: 'Certificat en orchestration',
    description: 'Pendant trois mois, apprenez les techniques d’orchestration pour petits et grands ensembles, la transcription et l’arrangement. Les partitions orchestrées sont interprétées par les étudiants instrumentistes. Le projet final consiste à arranger une œuvre traditionnelle pour orchestre de chambre.',
  },
  'certificat-musique-film-sound-design': {
    title: 'Certificat en musique de film et design sonore',
    description: 'Pendant six mois, analysez en profondeur les grandes musiques de film internationales et apprenez la composition à l’image, le design sonore et le bruitage. Utilisez Logic Pro, Cubase et Sibelius, puis réalisez la musique complète d’une séquence de film.',
  },
  'certificat-home-studio-professionnel': {
    title: 'Certificat en home studio professionnel',
    description: 'En trois mois, apprenez à aménager un home studio aux standards professionnels avec un budget réaliste, à traiter efficacement l’acoustique, à enregistrer et mixer en autonomie et à préparer un mastering pour les plateformes de streaming. Découvrez les méthodes de producteurs indépendants reconnus.',
  },
  'certificat-mastering-streaming': {
    title: 'Certificat en mastering et préparation au streaming',
    description: 'En deux mois, maîtrisez le mastering numérique professionnel, les normes LUFS propres à Spotify, Apple Music, YouTube et Tidal, ainsi que les formats de livraison. Développez votre écoute critique sur des systèmes de référence et préparez les livrables pour les agrégateurs numériques.',
  },
  'certificat-gestion-carriere-artistique': {
    title: 'Certificat en gestion de carrière artistique à l’ère numérique',
    description: 'En trois mois, élaborez une stratégie pour artiste indépendant. Découvrez les bases du droit d’auteur auprès de la SOCAM et de l’OAPI, la distribution sur Boomplay, Audiomack et Spotify, la communication numérique et les réseaux sociaux. Apprenez à programmer des concerts locaux et à lire les contrats de management courants.',
  },
  'certificat-eveil-musical-enfants': {
    title: 'Certificat en éveil et initiation musicale (0–12 ans)',
    description: 'En trois mois, découvrez le répertoire pour enfants, les jeux musicaux de percussion corporelle et d’instruments, ainsi que les comptines et chansons traditionnelles adaptées. Apprenez à animer de grands groupes et à créer des ateliers avec peu de matériel, puis effectuez un stage pratique en école maternelle.',
  },
} satisfies Record<string, OfficialCourseTranslation>

function shortDescription(description: string, preferredLength: number): string {
  const maxLength = preferredLength > 0 ? preferredLength : 160
  if (description.length <= maxLength) return description

  const cutoff = description.lastIndexOf(' ', maxLength - 1)
  const end = cutoff > maxLength * 0.75 ? cutoff : maxLength - 1
  return `${description.slice(0, end).trimEnd()}…`
}

export function localizeOfficialCourseTitle(course: Pick<Course, 'slug' | 'title'>): string {
  const locale = i18n.resolvedLanguage || i18n.language
  if (!locale.startsWith('fr')) return course.title
  return frenchOfficialCourses[course.slug]?.title ?? course.title
}

/** Localizes only seeded catalog entries for display; API/editor values stay unchanged. */
export function localizeOfficialCourse(course: Course): Course {
  const locale = i18n.resolvedLanguage || i18n.language
  if (!locale.startsWith('fr')) return course

  const translation = frenchOfficialCourses[course.slug]
  if (!translation) return course

  return {
    ...course,
    title: localizeOfficialCourseTitle(course),
    description: translation.description,
    shortDescription: shortDescription(translation.description, course.shortDescription.length),
  }
}
