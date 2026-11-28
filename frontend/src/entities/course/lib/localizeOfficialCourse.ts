import { i18n } from '@/shared/config/i18n'
import type { Course } from '../model/course.schema'
import { courseCurriculum, courseOutcomes, courseSkills, lessonTitle } from './parseCourse'
import {
  officialCourseTranslationsFr,
  type OfficialCourseTranslationFr,
} from './officialCourseTranslations.fr'

const translationsBySlug = new Map<string, OfficialCourseTranslationFr>(
  Object.entries(officialCourseTranslationsFr),
)

const translationsBySourceTitle = new Map(
  Object.values(officialCourseTranslationsFr).map((translation) => [
    translation.sourceTitle,
    translation.title,
  ]),
)

function isFrench(): boolean {
  return i18n.resolvedLanguage?.startsWith('fr') ?? false
}

function getFrenchTranslation(slug: string): OfficialCourseTranslationFr | undefined {
  return translationsBySlug.get(slug)
}

/** `shortDescription` is left out on purpose: rows seeded before it was derived
 * from `description` still hold a stale value, which must not disable translation. */
function sourceFingerprint(course: Course): string {
  const canonicalSource = JSON.stringify({
    title: course.title,
    description: course.description,
    skills: courseSkills(course),
    outcomes: courseOutcomes(course),
    curriculum: courseCurriculum(course).map((section) => ({
      title: section.title,
      lessons: section.lessons.map(lessonTitle),
    })),
  })

  let hash = 2166136261
  for (let index = 0; index < canonicalSource.length; index += 1) {
    hash = Math.imul(hash ^ canonicalSource.charCodeAt(index), 16777619) >>> 0
  }
  return hash.toString(16).padStart(8, '0')
}

export function localizeOfficialCourseTitle(course: Pick<Course, 'slug' | 'title'>): string {
  if (!isFrench()) return course.title
  const translation = getFrenchTranslation(course.slug)
  return translation?.sourceTitle === course.title ? translation.title : course.title
}

export function localizeOfficialCourseName(title: string): string {
  if (!isFrench()) return title
  return translationsBySourceTitle.get(title) ?? title
}

export function localizeOfficialCourse(course: Course): Course {
  if (!isFrench()) return course

  const translation = getFrenchTranslation(course.slug)
  if (!translation || sourceFingerprint(course) !== translation.sourceFingerprint) return course

  const sections = courseCurriculum(course)
  const localizedCurriculum = sections.map((section, sectionIndex) => {
    const translatedSection = translation.curriculum[sectionIndex]
    if (!translatedSection) return section

    return {
      ...section,
      title: translatedSection.title,
      lessons: section.lessons.map((lesson, lessonIndex) => ({
        ...lesson,
        title: translatedSection.lessons[lessonIndex] ?? lesson.title,
      })),
    }
  })

  return {
    ...course,
    title: translation.title,
    description: translation.description,
    shortDescription:
      translation.description.length > 120
        ? `${translation.description.slice(0, 117)}...`
        : translation.description,
    skillsJson: JSON.stringify(
      courseSkills(course).map((skill, index) => translation.skills[index] ?? skill),
    ),
    debouches: courseOutcomes(course)
      .map((outcome, index) => translation.outcomes[index] ?? outcome)
      .join('|'),
    curriculumJson: JSON.stringify(localizedCurriculum),
  }
}
