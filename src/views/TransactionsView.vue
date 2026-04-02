<template>
  <div class="fade-up">
    <div class="card">
      <div class="card-title">All Transactions</div>

      <!-- Loading -->
      <div v-if="bankStore.txLoading" class="loading-center">
        <span class="spinner spinner-dark" style="width: 28px; height: 28px" />
      </div>

      <!-- Empty -->
      <div v-else-if="bankStore.transactions.length === 0" class="empty">
        <div class="empty-icon">⇄</div>
        <div class="empty-text">No transactions found</div>
      </div>

      <!-- Table -->
      <div v-else class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Type</th>
              <th>Amount</th>
              <th>Account</th>
              <th>Date</th>
              <th>Note</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="tx in bankStore.transactions" :key="tx.id">
              <td>
                <span class="badge-pill" :class="txBadgeClass(tx.type)">
                  {{ txIcon(tx.type) }} {{ tx.type }}
                </span>
              </td>
              <td :class="tx.type === 'DEPOSIT' ? 'amount-pos' : 'amount-neg'">
                {{ tx.type === 'DEPOSIT' ? '+' : '-' }}{{ formatCurrency(tx.amount) }}
              </td>
              <td class="muted">#{{ tx.accountId ?? tx.accountNumber ?? '—' }}</td>
              <td class="muted">{{ formatDate(tx.createdAt ?? tx.date) }}</td>
              <td class="muted">{{ tx.description ?? tx.note ?? '—' }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useBankStore } from '@/stores/bank'
import { useFormatters } from '@/composables/useFormatters'

const bankStore = useBankStore()
const { formatCurrency, formatDate, txIcon, txBadgeClass } = useFormatters()
</script>

<style scoped>
.loading-center {
  display: flex; justify-content: center; align-items: center;
  padding: 48px;
}
.muted { color: var(--ink-soft); font-size: .85rem; }
</style>
