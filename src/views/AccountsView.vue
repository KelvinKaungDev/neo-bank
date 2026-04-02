<template>
  <div class="fade-up">
    <!-- Loading skeleton -->
    <template v-if="bankStore.accountsLoading">
      <div v-for="n in 2" :key="n" class="card" style="margin-bottom: 20px">
        <div class="skeleton skeleton-title" />
        <div class="skeleton skeleton-text" />
        <div class="skeleton skeleton-text" style="width: 50%" />
      </div>
    </template>

    <!-- Empty -->
    <div v-else-if="bankStore.accounts.length === 0" class="card">
      <div class="empty">
        <div class="empty-icon">🏦</div>
        <div class="empty-text">No accounts yet. Create your first account!</div>
      </div>
    </div>

    <!-- Account cards -->
    <template v-else>
      <div
        v-for="acc in bankStore.accounts"
        :key="acc.id"
        class="account-card"
      >
        <div class="account-card-label">Account Balance</div>
        <div class="account-card-number">{{ formatCurrency(acc.balance) }}</div>
        <div class="account-card-id">Account #{{ acc.accountNumber }}</div>
        <div class="account-card-row">
          <span class="account-card-tag">{{ acc.accountType }}</span>
          <div class="card-actions">
            <button
              class="btn btn-sm card-btn"
              @click="emit('open-modal', 'deposit')"
            >
              Deposit
            </button>
            <button
              class="btn btn-sm card-btn"
              @click="emit('open-modal', 'withdraw')"
            >
              Withdraw
            </button>
            <button
              class="btn btn-sm card-btn-gold"
              @click="emit('open-modal', 'transfer')"
            >
              Transfer
            </button>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useBankStore } from '@/stores/bank'
import { useFormatters } from '@/composables/useFormatters'
import type { ModalType } from '@/types'

const bankStore = useBankStore()
const { formatCurrency } = useFormatters()

const emit = defineEmits<{
  (e: 'open-modal', type: ModalType): void
}>()
</script>

<style scoped>
.account-card {
  background: var(--ink); border-radius: 20px;
  padding: 28px 32px; color: #fff;
  position: relative; overflow: hidden; margin-bottom: 20px;
}
.account-card::before {
  content: ''; position: absolute;
  width: 240px; height: 240px; border-radius: 50%;
  background: radial-gradient(circle, rgba(201,168,76,.2) 0%, transparent 70%);
  top: -60px; right: -40px;
}
.account-card-label {
  font-size: .78rem; font-weight: 600; letter-spacing: 1px;
  text-transform: uppercase; opacity: .5; margin-bottom: 10px;
}
.account-card-number {
  font-family: 'DM Serif Display', serif;
  font-size: 2.6rem; margin-bottom: 4px;
}
.account-card-id  { opacity: .45; font-size: .82rem; margin-bottom: 24px; }
.account-card-row { display: flex; justify-content: space-between; align-items: center; }
.account-card-tag {
  background: rgba(255,255,255,.1); border-radius: 20px;
  padding: 5px 14px; font-size: .8rem; color: var(--gold);
}
.card-actions { display: flex; gap: 10px; }
.card-btn {
  background: rgba(255,255,255,.1); color: #fff; border: none;
}
.card-btn:hover { background: rgba(255,255,255,.18); }
.card-btn-gold {
  background: rgba(201,168,76,.2); color: var(--gold);
  border: none; padding: 9px 18px; font-size: .87rem;
  border-radius: 10px; font-weight: 600; cursor: pointer;
  transition: all .2s;
}
.card-btn-gold:hover { background: rgba(201,168,76,.35); }
</style>
