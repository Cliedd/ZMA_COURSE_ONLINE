import type { UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Field } from '@/shared/ui'
import type { WizardFormValues } from '../model/useWizardForm'

const TEXTAREA_CLASSES =
  'min-h-[6rem] w-full rounded border border-line bg-surface px-3 py-2 font-sans text-body text-ink placeholder:text-ink-faint aria-[invalid=true]:border-danger'

/** Étape 3 : compétences visées et recommandations / prérequis / débouchés du cours. */
export function StepRecommendations({ form }: { form: UseFormReturn<WizardFormValues> }) {
  const { t } = useTranslation()
  const { register, formState: { errors } } = form

  return (
    <div className="space-y-5">
      <div className="space-y-1">
        <h2 className="font-serif text-h2 text-ink">{t('courseWizard.stepRecommendationsTitle')}</h2>
        <p className="font-sans text-sm text-ink-muted">
          {t('courseWizard.stepRecommendationsBody')}
        </p>
      </div>

      <Field
        name="skills"
        label={t('courseWizard.skillsLabel')}
        error={errors.skills?.message}
      >
        <div>
          <textarea
            rows={4}
            className={TEXTAREA_CLASSES}
            placeholder={t('courseWizard.stepRecommendationsPlaceholder')}
            {...register('skills')}
          />
          <p className="mt-1 font-sans text-xs text-ink-faint">
            {t('courseWizard.skillsHelp')}
          </p>
        </div>
      </Field>

      <Field
        name="debouches"
        label={t('courseWizard.recommendationsLabel')}
        error={errors.debouches?.message}
      >
        <div>
          <textarea
            rows={4}
            className={TEXTAREA_CLASSES}
            placeholder={t('courseWizard.recommendationsPlaceholder')}
            {...register('debouches')}
          />
          <p className="mt-1 font-sans text-xs text-ink-faint">
            {t('courseWizard.stepRecommendationsHelp')}
          </p>
        </div>
      </Field>
    </div>
  )
}
