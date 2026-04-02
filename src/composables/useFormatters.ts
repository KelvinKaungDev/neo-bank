import type { TransactionType } from '@/types'

export function useFormatters() {
  function formatCurrency(value: number | undefined | null): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(value ?? 0)
  }

  function formatDate(value: string | undefined | null): string {
    if (!value) return '—'
    return new Date(value).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  function txIcon(type: TransactionType | string | undefined): string {
    const map: Record<string, string> = {
      DEPOSIT: '⬇',
      WITHDRAW: '⬆',
      WITHDRAWAL: '⬆',
      TRANSFER: '⇄'
    }
    return map[type?.toUpperCase() ?? ''] ?? '•'
  }

  function txBadgeClass(type: TransactionType | string | undefined): string {
    const map: Record<string, string> = {
      DEPOSIT: 'badge-deposit',
      WITHDRAW: 'badge-withdraw',
      WITHDRAWAL: 'badge-withdraw',
      TRANSFER: 'badge-transfer'
    }
    return map[type?.toUpperCase() ?? ''] ?? 'badge-deposit'
  }

  return { formatCurrency, formatDate, txIcon, txBadgeClass }
}
