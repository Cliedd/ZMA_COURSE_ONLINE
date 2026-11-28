import type { UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Field, Input } from '@/shared/ui'
import type { WizardFormValues } from '../model/useWizardForm'

const TEXTAREA_CLASSES =
  'min-h-[6rem] w-full rounded border border-line bg-surface px-3 py-2 font-sans text-body text-ink placeholder:text-ink-faint aria-[invalid=true]:border-danger'

/** Étape 2 : descriptions, volume horaire, crédits, compétences visées et recommandations / prérequis / débouchés. */
export function StepDetails({ form }: { form: UseFormReturn<WizardFormValues> }) {
  const { t } = useTranslation()
  const { register, formState: { errors } } = form

  return (
    <div className="space-y-5">
      <h2 className="font-serif text-h2 text-ink">{t('courseWizard.details')}</h2>

      <Field name="shortDescription" label={t('courseForm.shortDescription')} required error={errors.shortDescription?.message}>
        <Input placeholder={t('courseWizard.shortSummaryPlaceholder')} {...register('shortDescription')} />
      </Field>

      <Field name="description" label={t('courseForm.description')} error={errors.description?.message}>
        <textarea rows={5} className={TEXTAREA_CLASSES} placeholder={t('courseWizard.descriptionPlaceholder')} {...register('description')} />
      </Field>

      <div className="grid grid-cols-2 gap-4">
        <Field name="durationHours" label={t('courseForm.duration')} error={errors.durationHours?.message}>
          <Input type="number" min={0} step="1" {...register('durationHours')} />
        </Field>

        <Field name="ects" label={t('courseForm.ects')} error={errors.ects?.message}>
          <Input type="number" min={0} step="1" {...register('ects')} />
        </Field>
      </div>

      <Field name="skills" label={t('courseWizard.skillsLabel')} error={errors.skills?.message}>
        <div>
          <textarea
            rows={3}
            className={TEXTAREA_CLASSES}
            placeholder={t('courseWizard.skillsPlaceholder')}
            {...register('skills')}
          />
          <p className="mt-1 font-sans text-xs text-ink-faint">{t('courseWizard.skillsHelp')}</p>
        </div>
      </Field>

      <Field name="debouches" label={t('courseWizard.recommendationsLabel')} error={errors.debouches?.message}>
        <div>
          <textarea
            rows={3}
            className={TEXTAREA_CLASSES}
            placeholder={t('courseWizard.recommendationsPlaceholder')}
            {...register('debouches')}
          />
          <p className="mt-1 font-sans text-xs text-ink-faint">{t('courseWizard.recommendationsHelp')}</p>
        </div>
      </Field>
    </div>
  )
}
