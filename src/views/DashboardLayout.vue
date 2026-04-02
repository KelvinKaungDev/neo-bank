<template>
  <div class="dash-shell">
    <AppSidebar @open-modal="openModal" />

    <main class="dash-main">
      <header class="dash-header">
        <h1 class="dash-page-title">{{ pageTitle }}</h1>
        <div class="header-actions">
          <button
            v-if="route.name === 'accounts'"
            class="btn btn-gold btn-sm"
            @click="openModal('createAccount')"
          >
            + New Account
          </button>
          <button
            v-if="route.name === 'transactions'"
            class="btn btn-outline btn-sm"
            @click="bankStore.fetchTransactions()"
          >
            ↺ Refresh
          </button>
        </div>
      </header>

      <div class="dash-content">
        <RouterView />
      </div>
    </main>

    <!-- Global action modal -->
    <ActionModal
      v-if="activeModal"
      :type="activeModal"
      @close="closeModal"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, RouterView } from 'vue-router'
import AppSidebar from '@/components/AppSidebar.vue'
import ActionModal from '@/components/ActionModal.vue'
import { useBankStore } from '@/stores/bank'
import type { ModalType } from '@/types'

const route     = useRoute()
const bankStore = useBankStore()

const activeModal = ref<ModalType>(null)

const pageTitle = computed<string>(() => {
  const map: Record<string, string> = {
    overview:     'Overview',
    accounts:     'My Accounts',
    transactions: 'Transactions'
  }
  return map[route.name as string] ?? ''
})

function openModal(type: ModalType): void {
  activeModal.value = type
}
function closeModal(): void {
  activeModal.value = null
}

onMounted(async () => {
  await Promise.all([bankStore.fetchAccounts(), bankStore.fetchTransactions()])
})
</script>

<style scoped>
.dash-shell {
  display: flex;
  min-height: 100vh;
  width: 100%;
}
.dash-main {
  margin-left: 260px;
  flex: 1;
  background: var(--paper);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
.dash-header {
  background: var(--white);
  padding: 20px 40px;
  display: flex; align-items: center; justify-content: space-between;
  border-bottom: 1px solid var(--cream);
  position: sticky; top: 0; z-index: 10;
}
.dash-page-title {
  font-family: 'DM Serif Display', serif;
  font-size: 1.5rem; color: var(--ink);
}
.header-actions { display: flex; gap: 12px; align-items: center; }
.dash-content { padding: 36px 40px; flex: 1; }

@media (max-width: 900px) {
  .dash-main { margin-left: 220px; }
  .dash-content { padding: 24px; }
  .dash-header { padding: 16px 24px; }
}
@media (max-width: 640px) {
  .dash-main { margin-left: 0; }
}
</style>
