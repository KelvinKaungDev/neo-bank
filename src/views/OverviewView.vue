<template>
  <div class="fade-up">
    <!-- Stats -->
    <div class="stat-grid">
      <div class="stat-card">
        <div class="stat-label">Total Balance</div>
        <div class="stat-value">{{ formatCurrency(bankStore.totalBalance) }}</div>
        <div class="stat-icon">💰</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Accounts</div>
        <div class="stat-value">{{ bankStore.accounts.length }}</div>
        <div class="stat-icon">🏦</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Transactions</div>
        <div class="stat-value">{{ bankStore.transactions.length }}</div>
        <div class="stat-icon">⇄</div>
      </div>
    </div>

    <!-- Quick actions -->
    <div class="quick-actions">
      <div class="quick-btn" @click="emit('open-modal', 'deposit')">
        <div class="quick-btn-icon">⬇️</div>
        <div class="quick-btn-label">Deposit</div>
      </div>
      <div class="quick-btn" @click="emit('open-modal', 'withdraw')">
        <div class="quick-btn-icon">⬆️</div>
        <div class="quick-btn-label">Withdraw</div>
      </div>
      <div class="quick-btn" @click="emit('open-modal', 'transfer')">
        <div class="quick-btn-icon">⇄</div>
        <div class="quick-btn-label">Transfer</div>
      </div>
      <div class="quick-btn" @click="emit('open-modal', 'createAccount')">
        <div class="quick-btn-icon">➕</div>
        <div class="quick-btn-label">New Account</div>
      </div>
    </div>

    <div class="overview-grid">
      <!-- Accounts summary -->
      <div class="card">
        <div class="card-title">Your Accounts</div>
        <div v-if="bankStore.accounts.length === 0" class="empty">
          <div class="empty-icon">🏦</div>
          <div class="empty-text">No accounts yet</div>
        </div>
        <div
          v-for="acc in bankStore.accounts"
          :key="acc.id"
          class="account-row"
        >
          <div>
            <div class="acc-type">{{ acc.accountType }}</div>
            <div class="acc-number">#{{ acc.accountNumber }}</div>
          </div>
          <div class="acc-balance">{{ formatCurrency(acc.balance) }}</div>
        </div>
      </div>

      <!-- Recent transactions -->
      <div class="card">
        <div class="card-title">Recent Transactions</div>
        <div v-if="bankStore.transactions.length === 0" class="empty">
          <div class="empty-icon">⇄</div>
          <div class="empty-text">No transactions yet</div>
        </div>
        <div
          v-for="tx in bankStore.transactions.slice(0, 5)"
          :key="tx.id"
          class="tx-row"
        >
          <div class="tx-left">
            <span class="tx-icon">{{ txIcon(tx.type) }}</span>
            <div>
              <div class="tx-type">{{ tx.type }}</div>
              <div class="tx-date">{{ formatDate(tx.createdAt ?? tx.date) }}</div>
            </div>
          </div>
          <div :class="tx.type === 'DEPOSIT' ? 'amount-pos' : 'amount-neg'">
            {{ formatCurrency(tx.amount) }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useBankStore } from '@/stores/bank'
import { useFormatters } from '@/composables/useFormatters'
import type { ModalType } from '@/types'

const bankStore = useBankStore()
const { formatCurrency, formatDate, txIcon } = useFormatters()

const emit = defineEmits<{
  (e: 'open-modal', type: ModalType): void
}>()
</script>

<style scoped>
.stat-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px; margin-bottom: 28px;
}
.stat-card {
  background: var(--white); border-radius: var(--radius);
  padding: 24px 28px; box-shadow: var(--shadow);
  position: relative; overflow: hidden;
}
.stat-card::after {
  content: ''; position: absolute;
  bottom: 0; left: 0; right: 0; height: 3px;
  background: var(--gold);
}
.stat-label {
  font-size: .8rem; font-weight: 600; letter-spacing: .6px;
  text-transform: uppercase; color: var(--ink-soft); margin-bottom: 10px;
}
.stat-value { font-family: 'DM Serif Display', serif; font-size: 2rem; color: var(--ink); }
.stat-icon  { position: absolute; top: 20px; right: 24px; font-size: 1.6rem; opacity: .15; }

.quick-actions {
  display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 12px; margin-bottom: 28px;
}
.quick-btn {
  background: var(--white); border: 1.5px solid var(--cream);
  border-radius: 14px; padding: 20px 16px; text-align: center;
  cursor: pointer; transition: all .2s;
  display: flex; flex-direction: column; align-items: center; gap: 10px;
}
.quick-btn:hover {
  border-color: var(--gold);
  box-shadow: 0 4px 20px rgba(201,168,76,.2);
  transform: translateY(-2px);
}
.quick-btn-icon  { font-size: 1.6rem; }
.quick-btn-label { font-size: .85rem; font-weight: 600; color: var(--ink); }

.overview-grid {
  display: grid; grid-template-columns: 1fr 1fr; gap: 20px;
}
@media (max-width: 800px) {
  .overview-grid { grid-template-columns: 1fr; }
}

.account-row {
  display: flex; align-items: center; justify-content: space-between;
  padding: 12px 0; border-bottom: 1px solid var(--cream);
}
.account-row:last-child { border-bottom: none; }
.acc-type   { font-weight: 600; font-size: .9rem; }
.acc-number { font-size: .78rem; color: var(--ink-soft); }
.acc-balance { font-family: 'DM Serif Display', serif; font-size: 1.1rem; }

.tx-row {
  display: flex; align-items: center; justify-content: space-between;
  padding: 12px 0; border-bottom: 1px solid var(--cream);
}
.tx-row:last-child { border-bottom: none; }
.tx-left { display: flex; align-items: center; gap: 10px; }
.tx-icon  { font-size: 1.1rem; }
.tx-type  { font-size: .88rem; font-weight: 600; }
.tx-date  { font-size: .75rem; color: var(--ink-soft); }
</style>
