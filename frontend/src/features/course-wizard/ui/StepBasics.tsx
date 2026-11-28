import type { UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Field, Input } from '@/shared/ui'
import { COURSE_LEVELS } from '@/entities/course'
import { departmentLabel, levelLabel } from '@/shared/config/navigation'
import { DEPARTMENTS } from '../model/useWizardForm'
import type { WizardFormValues } from '../model/useWizardForm'

const SELECT_CLASSES = 'min-h-touch rounded border border-line bg-surface px-3 font-sans text-body text-ink'

/** Étape 1 : titre, département, niveau et prix du cours. */
export function StepBasics({ form }: { form: UseFormReturn<WizardFormValues> }) {
  const { t } = useTranslation()
  const { register, formState: { errors } } = form

  return (
    <div className="space-y-5">
      <h2 className="font-serif text-h2 text-ink">{t('courseWizard.basics')}</h2>

      <Field name="title" label={t('courseWizard.courseTitle')} required error={errors.title?.message}>
        <Input placeholder={t('courseWizard.titlePlaceholder')} {...register('title')} />
      </Field>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="department" className="font-sans text-sm font-medium text-ink">
          {t('courseForm.department')}
        </label>
        <select id="department" className={SELECT_CLASSES} {...register('department')}>
          <option value="">{t('courseWizard.selectDepartment')}</option>
          {DEPARTMENTS.map((department) => (
            <option key={department} value={department}>{departmentLabel(t, department)}</option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="level" className="font-sans text-sm font-medium text-ink">
          {t('courseForm.level')}
        </label>
        <select id="level" className={SELECT_CLASSES} {...register('level')}>
          <option value="">{t('courseWizard.selectLevel')}</option>
          {COURSE_LEVELS.map((level) => (
            <option key={level} value={level}>{levelLabel(t, level)}</option>
          ))}
        </select>
      </div>

      <Field name="price" label={t('courseForm.price')} required error={errors.price?.message}>
        <Input
          type="number"
          min={0.01}
          step="0.01"
          placeholder={t('courseWizard.pricePlaceholder')}
          {...register('price')}
        />
      </Field>
    </div>
  )
}
