import { Trash2, Loader2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { formatDateTime } from '@/shared/config/i18n'
import type { Announcement } from '@/entities/announcement'

export function AnnouncementCard({
  msg,
  onDelete,
  deleting,
}: {
  msg: Announcement
  onDelete: () => void
  deleting: boolean
}) {
  const { t } = useTranslation()
  const date = formatDateTime(msg.sentAt)

  return (
    <article className="rounded border border-line bg-surface p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <p className="font-sans text-eyebrow font-bold uppercase tracking-[0.16em] text-ink-muted">
            {msg.senderName}&nbsp;&mdash;&nbsp;{date}
          </p>
          <p className="mt-2 font-sans text-body text-ink whitespace-pre-wrap">
            {msg.content ?? ''}
          </p>
        </div>
        <button
          type="button"
          aria-label={t('announcements.delete')}
          onClick={onDelete}
          disabled={deleting}
          className="shrink-0 rounded p-1.5 text-ink-muted hover:text-danger disabled:opacity-40"
        >
          {deleting ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
          ) : (
            <Trash2 className="h-4 w-4" aria-hidden />
          )}
        </button>
      </div>
    </article>
  )
}
