import type { OfficialCourseSlugFr, OfficialCourseTranslationFr } from './officialCourseTranslations.types'
import { officialCourseTranslationsFrPart01 } from './officialCourseTranslations.fr.part01'
import { officialCourseTranslationsFrPart02 } from './officialCourseTranslations.fr.part02'
import { officialCourseTranslationsFrPart03 } from './officialCourseTranslations.fr.part03'
import { officialCourseTranslationsFrPart04 } from './officialCourseTranslations.fr.part04'
import { officialCourseTranslationsFrPart05 } from './officialCourseTranslations.fr.part05'
import { officialCourseTranslationsFrPart06 } from './officialCourseTranslations.fr.part06'
import { officialCourseTranslationsFrPart07 } from './officialCourseTranslations.fr.part07'
import { officialCourseTranslationsFrPart08 } from './officialCourseTranslations.fr.part08'
import { officialCourseTranslationsFrPart09 } from './officialCourseTranslations.fr.part09'

export type { OfficialCourseSlugFr, OfficialCourseTranslationFr } from './officialCourseTranslations.types'

export const officialCourseTranslationsFr = {
  ...officialCourseTranslationsFrPart01,
  ...officialCourseTranslationsFrPart02,
  ...officialCourseTranslationsFrPart03,
  ...officialCourseTranslationsFrPart04,
  ...officialCourseTranslationsFrPart05,
  ...officialCourseTranslationsFrPart06,
  ...officialCourseTranslationsFrPart07,
  ...officialCourseTranslationsFrPart08,
  ...officialCourseTranslationsFrPart09,} satisfies Record<OfficialCourseSlugFr, OfficialCourseTranslationFr>
