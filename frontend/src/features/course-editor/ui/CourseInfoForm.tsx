/* eslint-disable max-lines */
import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { ImageIcon, Loader2, X } from 'lucide-react'
import { Field, Input, Button, toast } from '@/shared/ui'
import { COURSE_LEVELS, courseSkills, courseOutcomes } from '@/entities/course'
import { levelLabel } from '@/shared/config/navigation'
import type { Course, CourseWriteRequest } from '@/entities/course'
import { ALLOWED_IMAGE_TYPES, MAX_IMAGE_SIZE_BYTES, UploadError, uploadCourseThumbnail } from '../api/mediaApi'

function createSchema(t: (key: string) => string) {
  return z.object({
    title: z.string().min(1, t('courseForm.titleRequired')),
    shortDescription: z.string().min(1, t('courseForm.shortDescriptionRequired')),
    description: z.string(),
    price: z.coerce.number().min(0, t('courseForm.pricePositive')),
    level: z.string(),
    department: z.string(),
    durationHours: z.coerce.number().optional(),
    ects: z.coerce.number().optional(),
    skills: z.string().optional(),
    debouches: z.string().optional(),
  })
}
type Values = z.infer<ReturnType<typeof createSchema>>

const selectClass = 'min-h-touch w-full rounded border border-line bg-surface px-3 font-sans text-body text-ink'
const textareaClass = 'w-full rounded border border-line bg-surface px-3 py-2 font-sans text-body text-ink'

const DEPARTMENTS: { value: string; label: string }[] = [
  { value: 'Performance & Instrumental Practice', label: 'nav.departments.interpretation' },
  { value: 'Composition, Writing & Music Theory', label: 'nav.departments.composition' },
  { value: 'Music Technology & Audiovisual Production', label: 'nav.departments.technologies' },
  { value: 'Music Education & Teacher Training', label: 'nav.departments.pedagogie' },
  { value: 'Musicology, Heritage & Cultural Management', label: 'nav.departments.musicologie' },
]

/** Formulaire des informations principales d'un cours (titre, description, tarif, niveau, compétences, débouchés…). */
export function CourseInfoForm({ course, onSave }: { course: Course; onSave: (data: CourseWriteRequest) => void }) {
  const { t } = useTranslation()
  const { register, handleSubmit, formState: { errors } } = useForm<Values>({
    resolver: zodResolver(createSchema(t)),
    defaultValues: {
      title: course.title,
      shortDescription: course.shortDescription,
      description: course.description,
      price: course.price,
      level: course.level,
      department: course.department,
      durationHours: course.durationHours,
      ects: course.ects ?? undefined,
      skills: courseSkills(course).join('\n'),
      debouches: courseOutcomes(course).join('\n'),
    },
  })

  // ── Photo de couverture ──────────────────────────────────────────────────
  const [thumbnailMediaId, setThumbnailMediaId] = useState<string | null>(course.thumbnailMediaId ?? null)
  const [uploadingThumb, setUploadingThumb] = useState(false)
  const [thumbProgress, setThumbProgress] = useState(0)
  const thumbInputRef = useRef<HTMLInputElement>(null)

  const handleThumbnailFile = async (file: File | undefined) => {
    if (!file) return
    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      toast.error(t('courseForm.unsupportedImage'))
      return
    }
    if (file.size > MAX_IMAGE_SIZE_BYTES) {
      toast.error(t('courseForm.imageTooLarge'))
      return
    }
    setUploadingThumb(true)
    setThumbProgress(0)
    try {
      const mediaId = await uploadCourseThumbnail(file, setThumbProgress)
      setThumbnailMediaId(mediaId)
      toast.success(t('courseForm.uploadSuccess'))
    } catch (err) {
      const msg =
        err instanceof UploadError && err.kind === 'auth'
          ? t('courseForm.uploadAuth')
          : err instanceof UploadError && err.kind === 'server'
            ? t('courseForm.uploadServer')
            : t('courseForm.uploadFailed')
      toast.error(msg)
    } finally {
      setUploadingThumb(false)
      if (thumbInputRef.current) thumbInputRef.current.value = ''
    }
  }

  const removeThumbnail = () => setThumbnailMediaId(null)

  const onSubmit = handleSubmit((values) => {
    const skillsArray = values.skills
      ? values.skills.split('\n').map((s) => s.trim()).filter(Boolean)
      : []
    const debouchesArray = values.debouches
      ? values.debouches.split('\n').map((s) => s.trim()).filter(Boolean)
      : []

    onSave({
      title: values.title,
      shortDescription: values.shortDescription,
      description: values.description,
      price: values.price,
      level: values.level,
      department: values.department,
      durationHours: values.durationHours,
      ects: values.ects,
      skillsJson: skillsArray.length > 0 ? JSON.stringify(skillsArray) : '',
      debouches: debouchesArray.length > 0 ? debouchesArray.join(' | ') : '',
      thumbnailMediaId: thumbnailMediaId ?? undefined,
    })
  })

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5" noValidate>
      <h2 className="font-serif text-h3 text-ink">{t('courseForm.title')}</h2>

      <Field name="title" label={t('courseForm.titleLabel')} required error={errors.title?.message}>
        <Input {...register('title')} />
      </Field>

      <Field name="shortDescription" label={t('courseForm.shortDescription')} required error={errors.shortDescription?.message}>
        <Input {...register('shortDescription')} />
      </Field>

      <Field name="description" label={t('courseForm.description')}>
        <textarea rows={6} className={textareaClass} {...register('description')} />
      </Field>

      <Field name="skills" label={t('courseForm.skills')}>
        <textarea rows={4} className={textareaClass} placeholder={t('courseForm.skillsPlaceholder')} {...register('skills')} />
      </Field>

      <Field name="debouches" label={t('courseForm.outcomes')}>
        <textarea rows={4} className={textareaClass} placeholder={t('courseForm.outcomesPlaceholder')} {...register('debouches')} />
      </Field>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field name="price" label={t('courseForm.price')} required error={errors.price?.message}>
          <Input type="number" min={0} step="0.01" {...register('price')} />
        </Field>

        <Field name="level" label={t('courseForm.level')}>
          <select className={selectClass} {...register('level')}>
            {COURSE_LEVELS.map((level) => (
              <option key={level} value={level}>{levelLabel(t, level)}</option>
            ))}
          </select>
        </Field>

        <Field name="department" label={t('courseForm.department')}>
          <select className={selectClass} {...register('department')}>
            {DEPARTMENTS.map((dept) => (
              <option key={dept.value} value={dept.value}>{t(dept.label)}</option>
            ))}
          </select>
        </Field>

        <Field name="durationHours" label={t('courseForm.duration')}>
          <Input type="number" min={0} {...register('durationHours')} />
        </Field>

        <Field name="ects" label={t('courseForm.ects')}>
          <Input type="number" min={0} {...register('ects')} />
        </Field>
      </div>

      {/* ── Photo de couverture ─────────────────────────────────────── */}
      <div className="flex flex-col gap-2">
        <span className="font-sans text-sm font-medium text-ink">{t('courseForm.cover')}</span>
        <input
          ref={thumbInputRef}
          type="file"
          accept={ALLOWED_IMAGE_TYPES.join(',')}
          className="hidden"
          aria-label={t('courseForm.chooseCover')}
          onChange={(e) => void handleThumbnailFile(e.target.files?.[0])}
        />
        {thumbnailMediaId ? (
          <div className="relative w-full max-w-sm overflow-hidden rounded border border-line">
            <img
              src={`/api/v1/media/${thumbnailMediaId}/public-image`}
              alt={t('courseForm.coverPreview')}
              className="aspect-[16/10] w-full object-cover"
            />
            <button
              type="button"
              onClick={removeThumbnail}
              aria-label={t('courseForm.removeCover')}
              className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-surface/80 text-danger backdrop-blur-sm"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          </div>
        ) : (
          <div className="flex aspect-[16/10] w-full max-w-sm items-center justify-center rounded border border-dashed border-line bg-surface-alt">
            <ImageIcon className="h-8 w-8 text-ink-faint" aria-hidden />
          </div>
        )}
        {uploadingThumb ? (
          <div className="flex items-center gap-2 font-sans text-sm text-ink-muted">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            <span>{t('courseForm.uploading', { progress: thumbProgress })}</span>
          </div>
        ) : (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => thumbInputRef.current?.click()}
            className="self-start"
          >
            <ImageIcon className="h-3.5 w-3.5" aria-hidden />
            {thumbnailMediaId ? t('courseForm.changePhoto') : t('courseForm.chooseImage')}
          </Button>
        )}
        <p className="font-sans text-xs text-ink-muted">
          {t('courseForm.coverHint')}
        </p>
      </div>

      <div>
        <Button type="submit" variant="primary">{t('courseForm.save')}</Button>
      </div>
    </form>
  )
}
