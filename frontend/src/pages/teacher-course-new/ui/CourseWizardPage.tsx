import { Breadcrumb } from '@/widgets/breadcrumb'
import { CourseWizard } from '@/features/course-wizard'
import { useTranslation } from 'react-i18next'

/** Page de création de cours : fil d'Ariane + assistant multi-étapes. */
export function CourseWizardPage() {
  const { t } = useTranslation()
  return (
    <div>
      <Breadcrumb items={[{ label: t('teacherDashboard.breadcrumb'), to: '/teacher/courses' }, { label: t('courseWizard.pageTitle') }]} />
      <div className="container py-8">
        <CourseWizard />
      </div>
    </div>
  )
}
