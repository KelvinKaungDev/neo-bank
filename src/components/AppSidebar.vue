<template>
  <aside class="sidebar">
    <div class="sidebar-logo">◆ NeoBank</div>

    <div class="nav-group-label">Main</div>
    <RouterLink class="nav-item" :class="{ active: route.name === 'overview' }" to="/dashboard">
      <span class="nav-icon">🏠</span> Overview
    </RouterLink>
    <RouterLink class="nav-item" :class="{ active: route.name === 'accounts' }" to="/dashboard/accounts">
      <span class="nav-icon">🏦</span> Accounts
    </RouterLink>
    <RouterLink class="nav-item" :class="{ active: route.name === 'transactions' }" to="/dashboard/transactions">
      <span class="nav-icon">⇄</span> Transactions
    </RouterLink>

    <div class="nav-group-label">Actions</div>
    <button class="nav-item" @click="emit('open-modal', 'deposit')">
      <span class="nav-icon">⬇</span> Deposit
    </button>
    <button class="nav-item" @click="emit('open-modal', 'withdraw')">
      <span class="nav-icon">⬆</span> Withdraw
    </button>
    <button class="nav-item" @click="emit('open-modal', 'transfer')">
      <span class="nav-icon">⇄</span> Transfer
    </button>

    <div class="sidebar-bottom">
      <div class="sidebar-user">
        <div class="avatar">{{ authStore.userInitials }}</div>
        <div>
          <div class="sidebar-user-name">{{ authStore.currentUser?.username }}</div>
          <div class="sidebar-user-role">Account holder</div>
        </div>
      </div>
      <button class="btn btn-outline btn-sm btn-full" @click="handleLogout">
        Sign out
      </button>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import type { ModalType } from '@/types'

const route     = useRoute()
const router    = useRouter()
const authStore = useAuthStore()

const emit = defineEmits<{
  (e: 'open-modal', type: ModalType): void
}>()

async function handleLogout(): Promise<void> {
  authStore.logout()
  await router.push({ name: 'login' })
}
</script>

<style scoped>
.sidebar {
  width: 260px; background: var(--ink);
  display: flex; flex-direction: column;
  padding: 32px 0;
  position: fixed; top: 0; left: 0; bottom: 0;
  z-index: 100; overflow-y: auto;
}
.sidebar-logo {
  font-family: 'DM Serif Display', serif;
  font-size: 1.5rem; color: var(--gold);
  padding: 0 28px; margin-bottom: 40px;
}
.nav-group-label {
  font-size: .7rem; font-weight: 700;
  letter-spacing: 1.2px; text-transform: uppercase;
  color: rgba(255,255,255,.3);
  padding: 0 28px; margin-bottom: 10px; margin-top: 24px;
}
.nav-item {
  display: flex; align-items: center; gap: 12px;
  padding: 12px 28px; color: rgba(255,255,255,.55);
  font-size: .93rem; font-weight: 500;
  cursor: pointer; border: none; background: none; width: 100%;
  text-align: left; border-left: 3px solid transparent;
  text-decoration: none; transition: all .18s;
}
.nav-item:hover { color: #fff; background: rgba(255,255,255,.05); }
.nav-item.active {
  color: var(--gold); background: rgba(201,168,76,.1);
  border-left-color: var(--gold);
}
.nav-icon { font-size: 1.1rem; width: 22px; text-align: center; }

.sidebar-bottom {
  margin-top: auto; padding: 0 28px;
}
.sidebar-user {
  display: flex; align-items: center; gap: 12px;
  padding: 16px; background: rgba(255,255,255,.06);
  border-radius: 12px; margin-bottom: 12px;
}
.avatar {
  width: 38px; height: 38px; border-radius: 50%;
  background: var(--gold); color: var(--ink);
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: .95rem; flex-shrink: 0;
}
.sidebar-user-name { color: #fff; font-weight: 600; font-size: .9rem; }
.sidebar-user-role { color: rgba(255,255,255,.4); font-size: .78rem; }

@media (max-width: 900px) {
  .sidebar { width: 220px; }
}
@media (max-width: 640px) {
  .sidebar { display: none; }
}
</style>
