import { http, HttpResponse } from 'msw'
import { describe, it, expect } from 'vitest'
import { mswServer } from '@/test/msw'
import { courseSchema } from './model/course.schema'
import { courseApi } from './api/courseApi'
import { courseSkills, courseOutcomes, courseCurriculum, curriculumLessonCount } from './lib/parseCourse'
import { localizeOfficialCourse } from './lib/localizeOfficialCourse'
import { i18n } from '@/shared/config/i18n'
import { AppError } from '@/shared/api/http'

const API = 'http://localhost/api/v1'

const minimalCourse = { id: '1', slug: 'piano', title: 'Piano classique' }

function officialInstrumentalCourse() {
  const description =
    "Train to the standards of the world's finest academies. Instrumental technique through the Czerny, Kreutzer, Arban, and Taffanel-Gaubert methods. Repertoire spanning Baroque, Classical, and Romantic works through contemporary creation."

  return courseSchema.parse({
    ...minimalCourse,
    slug: 'licence-interpretation-instrumentale',
    title: "Bachelor's in Instrumental Performance",
    description,
    shortDescription: `${description.slice(0, 117)}...`,
    skillsJson: JSON.stringify([
      'Complete mastery of instrumental technique',
      'Repertoire from Bach to Bartók',
      'Orchestral and chamber music practice',
      'Advanced ear training and tonal harmony',
      'Preparation for international competitions',
      "50-minute Bachelor's recital",
    ]),
    debouches:
      'Orchestral musician|Chamber musician|Soloist|Accompanist|Conservatory teacher',
    curriculumJson: JSON.stringify([
      {
        id: 's1',
        title: 'S1-S2 — Core Curriculum & Fundamentals',
        lessons: [
          'Intensive rhythmic and melodic ear training',
          'Tonal harmony: triads, dominant 7th chords',
          'History of Western music (origins–19th century)',
          'History of world music traditions (introduction)',
          'Musical English',
          'Individual instrument lessons: foundational technique',
          'Chamber orchestra — tutti and sectionals',
        ],
      },
      {
        id: 's2',
        title: 'S3-S4 — Advanced Study',
        lessons: [
          'Solo repertoire: Romantic sonatas and concertos',
          'In-depth stylistic study',
          'Advanced sight-reading',
          'Chamber music (2 to 5 musicians)',
          'Advanced harmony: 7th chords, 9ths, alterations',
          'Introduction to counterpoint',
          'Introduction to jazz and world music traditions',
        ],
      },
      {
        id: 's3',
        title: 'S5-S6 — Recital Level & Professional Development',
        lessons: [
          "Individual lessons, 2h/week — competition level",
          "Preparing the 50-minute Bachelor's recital",
          'Internship with a professional orchestra or ensemble',
          'International masterclass',
          'Studio recording',
          'Performing arts law and methodology',
        ],
      },
    ]),
  })
}

describe('courseSchema', () => {
  it('accepte un cours minimal et applique les valeurs par défaut', () => {
    const c = courseSchema.parse(minimalCourse)
    expect(c.price).toBe(0)
    expect(c.rating).toBeNull()
    expect(c.sections).toEqual([])
    expect(c.published).toBe(true)
  })

  it('rejette un cours sans identifiant', () => {
    expect(() => courseSchema.parse({ slug: 'x', title: 'y' })).toThrow()
  })

  it('conserve les champs fournis', () => {
    const c = courseSchema.parse({ ...minimalCourse, price: 18, rating: 4.9, level: 'Licence', ects: 12 })
    expect(c.price).toBe(18)
    expect(c.rating).toBe(4.9)
    expect(c.ects).toBe(12)
  })
})

describe('parseCourse', () => {
  it('parse les compétences en JSON', () => {
    const c = courseSchema.parse({ ...minimalCourse, skillsJson: '["Lecture","Rythme"]' })
    expect(courseSkills(c)).toEqual(['Lecture', 'Rythme'])
  })

  it('parse les compétences séparées par des barres', () => {
    const c = courseSchema.parse({ ...minimalCourse, skillsJson: 'Lecture|Rythme|Harmonie' })
    expect(courseSkills(c)).toEqual(['Lecture', 'Rythme', 'Harmonie'])
  })

  it('ne casse pas sur un JSON invalide', () => {
    const c = courseSchema.parse({ ...minimalCourse, skillsJson: '{cassé' })
    expect(courseSkills(c)).toEqual([])
  })

  it('parse les débouchés séparés par des barres', () => {
    const c = courseSchema.parse({ ...minimalCourse, debouches: 'Concertiste|Professeur' })
    expect(courseOutcomes(c)).toEqual(['Concertiste', 'Professeur'])
  })

  it('parse et compte le programme', () => {
    const curriculum = JSON.stringify([{ id: 's1', title: 'Fondations', lessons: ['A', 'B'] }, { id: 's2', title: 'Suite', lessons: ['C'] }])
    const c = courseSchema.parse({ ...minimalCourse, curriculumJson: curriculum })
    const sections = courseCurriculum(c)
    expect(sections).toHaveLength(2)
    expect(sections[0]!.lessons).toMatchObject([{ title: 'A', mediaId: null }, { title: 'B', mediaId: null }])
    expect(curriculumLessonCount(sections)).toBe(3)
  })
})

describe('localizeOfficialCourse', () => {
  it('localise les cours officiels uniquement pour l’affichage en français', async () => {
    const originalLanguage = i18n.resolvedLanguage ?? 'en'
    const course = officialInstrumentalCourse()

    await i18n.changeLanguage('fr')
    const localized = localizeOfficialCourse(course)
    await i18n.changeLanguage(originalLanguage)

    expect(localized.title).toBe('Licence en interprétation instrumentale')
    expect(localized.description).toContain('grandes académies du monde')
    expect(localized.shortDescription).not.toBe(course.shortDescription)
    expect(course.title).toBe("Bachelor's in Instrumental Performance")
    expect(course.description).toContain("world's finest academies")
  })

  it('localise les détails du catalogue tout en préservant les identifiants et médias', async () => {
    const originalLanguage = i18n.resolvedLanguage ?? 'en'
    const course = officialInstrumentalCourse()
    const sourceCurriculum = JSON.parse(course.curriculumJson)
    sourceCurriculum[0]!.lessons[0] = {
      id: 'lesson-1',
      title: sourceCurriculum[0]!.lessons[0]!,
      mediaId: 'media-1',
    }
    const courseWithMedia = courseSchema.parse({
      ...course,
      curriculumJson: JSON.stringify(sourceCurriculum),
    })

    await i18n.changeLanguage('fr')
    const localized = localizeOfficialCourse(courseWithMedia)
    await i18n.changeLanguage(originalLanguage)

    expect(courseSkills(localized)[0]).toBe('Maîtrise complète de la technique instrumentale')
    expect(courseOutcomes(localized)[0]).toBe('Musicien d’orchestre')
    expect(courseCurriculum(localized)[0]?.title).toBe('S1-S2 — Tronc commun et fondamentaux')
    expect(courseCurriculum(localized)[0]?.lessons[0]).toMatchObject({
      id: 'lesson-1',
      title: 'Formation auditive rythmique et mélodique intensive',
      mediaId: 'media-1',
    })
    expect(courseSkills(course)[0]).toBe('Complete mastery of instrumental technique')
    expect(courseOutcomes(course)[0]).toBe('Orchestral musician')
  })

  it('traduit malgré un résumé hérité d’un ancien seed', async () => {
    const originalLanguage = i18n.resolvedLanguage ?? 'en'
    const course = courseSchema.parse({
      ...officialInstrumentalCourse(),
      shortDescription: 'Legacy summary from an older seed',
    })

    await i18n.changeLanguage('fr')
    const localized = localizeOfficialCourse(course)
    await i18n.changeLanguage(originalLanguage)

    expect(localized.title).toBe('Licence en interprétation instrumentale')
    expect(localized.shortDescription).toContain('grandes académies du monde')
  })

  it('ne traduit pas le contenu enseignant modifié d’un cours officiel', async () => {
    const originalLanguage = i18n.resolvedLanguage ?? 'en'
    const course = courseSchema.parse({
      ...officialInstrumentalCourse(),
      description: 'Teacher-edited description',
    })

    await i18n.changeLanguage('fr')
    const localized = localizeOfficialCourse(course)
    await i18n.changeLanguage(originalLanguage)

    expect(localized).toBe(course)
  })

  it('ne modifie pas les cours créés par les enseignants', async () => {
    const originalLanguage = i18n.resolvedLanguage ?? 'en'
    const course = courseSchema.parse({ ...minimalCourse, title: 'Cours de piano personnalisé' })

    await i18n.changeLanguage('fr')
    const localized = localizeOfficialCourse(course)
    await i18n.changeLanguage(originalLanguage)

    expect(localized).toBe(course)
  })
})

describe('courseApi', () => {
  it('liste les cours depuis une page Spring et valide la réponse', async () => {
    mswServer.use(http.get(`${API}/courses`, () =>
      HttpResponse.json({ content: [minimalCourse], totalElements: 1, number: 0, totalPages: 1 }),
    ))
    const page = await courseApi.list({ department: 'Interprétation' })
    expect(page.content).toHaveLength(1)
    expect(page.content[0]!.title).toBe('Piano classique')
    expect(page.totalElements).toBe(1)
  })

  it('récupère un cours par son slug', async () => {
    mswServer.use(http.get(`${API}/courses/slug/piano`, () => HttpResponse.json(minimalCourse)))
    const c = await courseApi.getBySlug('piano')
    expect(c.slug).toBe('piano')
  })

  it('lève une AppError si la réponse ne correspond pas au schéma', async () => {
    mswServer.use(http.get(`${API}/courses/slug/piano`, () => HttpResponse.json({ slug: 'piano' })))
    await expect(courseApi.getBySlug('piano')).rejects.toBeInstanceOf(AppError)
  })
})
