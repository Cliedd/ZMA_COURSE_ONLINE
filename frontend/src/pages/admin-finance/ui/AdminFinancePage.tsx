import { Skeleton } from '@/shared/ui'
import { Breadcrumb } from '@/widgets/breadcrumb'
import { useAdminCourses } from '@/entities/course'
import { useRevenueAnalytics, useTeacherPayouts } from '@/entities/payment'
import { formatPrice } from '@/shared/config/i18n'
import { useTranslation } from 'react-i18next'
import { computeFinanceStats } from './financeStats'
import { TopCourseRow } from './TopCourseRow'

/** Vraies statistiques de paiements (zma-payment) + estimation catalogue en complément (répartition par cours non trackée côté paiement). */
export function AdminFinancePage() {
  const { t } = useTranslation()
  const { data, isLoading, isError } = useAdminCourses()
  const courses = data?.content ?? []
  const { paidCount, freeCount, topCourses } = computeFinanceStats(courses)

  const revenue = useRevenueAnalytics('month')
  const payouts = useTeacherPayouts()

  return (
    <div>
      <Breadcrumb items={[{ label: t('adminOverview.breadcrumb'), to: '/admin' }, { label: t('adminFinance.breadcrumb') }]} />
      <div className="container py-8">
        <h1 className="font-serif text-h1 text-ink">{t('adminFinance.title')}</h1>
        <p className="mt-1 font-sans text-body italic text-ink-muted">
          {t('adminFinance.subtitle')}
        </p>

        {revenue.isLoading ? (
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-24 w-full" />
            ))}
          </div>
        ) : revenue.isError ? (
          <div className="mt-8 border border-line bg-surface p-8 text-center">
            <p className="font-sans text-body text-danger">
              {t('adminFinance.loadPaymentsError')}
            </p>
          </div>
        ) : (
          <>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="border border-line bg-surface p-5">
                <p className="font-sans text-eyebrow text-ink-muted">{t('adminFinance.totalRevenue')}</p>
                <p className="mt-1 font-serif text-h2 text-ink">{formatPrice(revenue.data?.totalRevenue ?? 0)}</p>
              </div>
              <div className="border border-line bg-surface p-5">
                <p className="font-sans text-eyebrow text-ink-muted">{t('adminFinance.successfulTransactions')}</p>
                <p className="mt-1 font-serif text-h2 text-ink">{revenue.data?.totalTransactions ?? 0}</p>
              </div>
              <div className="border border-line bg-surface p-5">
                <p className="font-sans text-eyebrow text-ink-muted">{t('adminFinance.catalogCourses')}</p>
                <p className="mt-1 font-serif text-h2 text-ink">{paidCount + freeCount}</p>
              </div>
            </div>

            <div className="mt-8">
              <h2 className="font-serif text-h2 text-ink">{t('adminFinance.monthlyRevenue')}</h2>
              {(revenue.data?.points.length ?? 0) === 0 ? (
                <div className="mt-4 border border-line bg-surface p-12 text-center">
                  <p className="font-serif text-h3 text-ink">{t('adminFinance.noPayments')}</p>
                </div>
              ) : (
                <ul className="mt-4 space-y-2">
                  {revenue.data!.points.map((point) => (
                    <li key={point.period} className="flex items-center justify-between border border-line bg-surface p-4">
                      <p className="font-sans text-body text-ink">{point.period}</p>
                      <p className="font-sans text-eyebrow text-ink-muted">{t('adminFinance.transactions', { count: point.transactionCount })}</p>
                      <p className="font-serif text-h3 text-ink">{formatPrice(point.amount)}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </>
        )}

        <div className="mt-10">
          <h2 className="font-serif text-h2 text-ink">{t('adminFinance.teacherPayouts')}</h2>
          <p className="mt-1 font-sans text-eyebrow text-ink-muted">
            {payouts.data ? t('adminFinance.teacherShare', { percent: Math.round(payouts.data.teacherShareRate * 100) }) : ''}
          </p>
          {payouts.isLoading ? (
            <div className="mt-4 space-y-2">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-16 w-full" />
              ))}
            </div>
          ) : payouts.isError ? (
            <div className="mt-4 border border-line bg-surface p-8 text-center">
              <p className="font-sans text-body text-danger">{t('adminFinance.payoutsError')}</p>
            </div>
          ) : (payouts.data?.payouts.length ?? 0) === 0 ? (
            <div className="mt-4 border border-line bg-surface p-12 text-center">
              <p className="font-serif text-h3 text-ink">{t('adminFinance.noTeacherRevenue')}</p>
            </div>
          ) : (
            <ul className="mt-4 space-y-3">
              {payouts.data!.payouts.map((payout) => (
                <li key={payout.teacherEmail} className="flex items-center justify-between border border-line bg-surface p-4">
                  <div>
                    <p className="font-serif text-h3 text-ink">{payout.teacherEmail}</p>
                    <p className="font-sans text-eyebrow text-ink-muted">
                      {t('adminFinance.sales', { count: payout.transactionCount })} · {t('adminFinance.totalRevenueLabel')} {formatPrice(payout.totalRevenue)}
                    </p>
                  </div>
                  <p className="font-serif text-h3 text-ink">{formatPrice(payout.teacherShare)}</p>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-10">
          <h2 className="font-serif text-h2 text-ink">{t('adminFinance.estimatedRevenue')}</h2>
          <p className="mt-1 font-sans text-eyebrow text-ink-muted italic">
            {t('adminFinance.estimatedRevenueHint')}
          </p>
          {isLoading ? (
            <div className="mt-4 space-y-2">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-16 w-full" />
              ))}
            </div>
          ) : isError ? (
            <div className="mt-4 border border-line bg-surface p-8 text-center">
              <p className="font-sans text-body text-danger">{t('adminFinance.catalogueError')}</p>
            </div>
          ) : topCourses.length === 0 ? (
            <div className="mt-4 border border-line bg-surface p-12 text-center">
              <p className="font-serif text-h3 text-ink">{t('adminFinance.noCourses')}</p>
            </div>
          ) : (
            <ul className="mt-4 space-y-3">
              {topCourses.map((item) => (
                <TopCourseRow key={item.course.id} item={item} />
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
