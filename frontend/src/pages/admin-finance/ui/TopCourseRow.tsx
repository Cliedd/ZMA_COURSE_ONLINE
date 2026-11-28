import { formatPrice } from '@/shared/config/i18n'
import { useTranslation } from 'react-i18next'
import { localizeOfficialCourse } from '@/entities/course'
import type { CourseRevenue } from './financeStats'

/** Une ligne du classement des cours par revenu potentiel. Non exportée du module. */
export function TopCourseRow({ item }: { item: CourseRevenue }) {
  const { t } = useTranslation()
  const displayCourse = localizeOfficialCourse(item.course)
  return (
    <li className="flex items-center justify-between border border-line bg-surface p-4">
      <div>
        <p className="font-serif text-h3 text-ink">{displayCourse.title}</p>
        <p className="font-sans text-eyebrow text-ink-muted">
          {formatPrice(item.course.price)} · {t('adminFinance.enrolled', { count: item.course.studentsCount })}
        </p>
      </div>
      <p className="font-serif text-h3 text-ink">{formatPrice(item.revenue)}</p>
    </li>
  )
}
