import { Badge, Button } from '@/shared/ui'
import { useTranslation } from 'react-i18next'

export interface PublishControlProps {
  published: boolean
  onTogglePublish: () => void
  onDelete: () => void
  pending?: boolean
}

/** Publication et suppression du cours, avec confirmation native avant suppression. */
export function PublishControl({ published, onTogglePublish, onDelete, pending }: PublishControlProps) {
  const { t } = useTranslation()
  const handleDelete = () => {
    if (window.confirm(t('coursePublish.deleteConfirm'))) {
      onDelete()
    }
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <span className="font-sans text-sm text-ink-muted">{t('coursePublish.status')}</span>
        <Badge tone={published ? 'success' : 'default'}>{published ? t('coursePublish.published') : t('coursePublish.draft')}</Badge>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="button" variant="secondary" disabled={pending} onClick={onTogglePublish}>
          {published ? t('coursePublish.unpublish') : t('coursePublish.publish')}
        </Button>
        <Button type="button" variant="danger" disabled={pending} onClick={handleDelete}>
          {t('coursePublish.delete')}
        </Button>
      </div>
    </div>
  )
}
