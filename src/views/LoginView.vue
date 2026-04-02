<template>
  <div class="auth-shell">
    <!-- Brand panel -->
    <div class="auth-brand">
      <div class="brand-logo">◆ NeoBank</div>
      <h1 class="brand-headline">Banking that <em>works</em> for you.</h1>
      <p class="brand-sub">
        Manage accounts, transfer funds, and track every transaction —
        all from one elegant dashboard.
      </p>
      <div class="brand-badges">
        <span class="badge">🔒 256-bit SSL</span>
        <span class="badge">⚡ Real-time</span>
        <span class="badge">🌐 Multi-account</span>
      </div>
    </div>

    <!-- Form panel -->
    <div class="auth-form-wrap fade-up">
      <h2 class="form-title">Welcome back</h2>
      <p class="form-sub">
        New here?
        <RouterLink to="/register">Create an account →</RouterLink>
      </p>

      <div v-if="error" class="alert alert-error">⚠ {{ error }}</div>

      <div class="field">
        <label for="username">Username</label>
        <input
          id="username"
          v-model="form.username"
          type="text"
          placeholder="your username"
          :class="{ err: !!error }"
          @keyup.enter="handleLogin"
        />
      </div>

      <div class="field">
        <label for="password">Password</label>
        <input
          id="password"
          v-model="form.password"
          type="password"
          placeholder="••••••••"
          :class="{ err: !!error }"
          @keyup.enter="handleLogin"
        />
      </div>

      <button class="btn btn-primary btn-full" :disabled="loading" @click="handleLogin">
        <span v-if="loading" class="spinner" />
        <span v-else>Sign In</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import type { LoginRequest } from '@/types'

const router = useRouter()
const authStore = useAuthStore()

const loading = ref(false)
const error = ref('')

const form = reactive<LoginRequest>({
  username: '',
  password: ''
})

async function handleLogin(): Promise<void> {
  error.value = ''
  if (!form.username || !form.password) {
    error.value = 'Please fill in all fields.'
    return
  }
  loading.value = true
  try {
    await authStore.login(form)
    await router.push({ name: 'overview' })
  } catch (e) {
    error.value = (e as Error).message
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.auth-shell {
  display: flex;
  min-height: 100vh;
}

.auth-brand {
  flex: 1;
  background: var(--ink);
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 64px;
  position: relative;
  overflow: hidden;
}
.auth-brand::before {
  content: '';
  position: absolute;
  width: 500px; height: 500px; border-radius: 50%;
  background: radial-gradient(circle, rgba(201,168,76,.18) 0%, transparent 70%);
  top: -100px; left: -100px;
}
.auth-brand::after {
  content: '';
  position: absolute;
  width: 300px; height: 300px; border-radius: 50%;
  background: radial-gradient(circle, rgba(201,168,76,.12) 0%, transparent 70%);
  bottom: 40px; right: 40px;
}
.brand-logo {
  font-family: 'DM Serif Display', serif;
  font-size: 2rem; color: var(--gold);
  margin-bottom: 48px; position: relative; z-index: 1;
}
.brand-headline {
  font-family: 'DM Serif Display', serif;
  font-size: clamp(2.2rem, 4vw, 3.4rem);
  color: #fff; line-height: 1.15;
  margin-bottom: 24px; position: relative; z-index: 1;
}
.brand-headline em { color: var(--gold); font-style: italic; }
.brand-sub {
  color: rgba(255,255,255,.55); font-size: 1.05rem;
  line-height: 1.65; max-width: 380px;
  position: relative; z-index: 1;
}
.brand-badges {
  display: flex; gap: 16px; margin-top: 48px;
  position: relative; z-index: 1;
}
.badge {
  background: rgba(255,255,255,.07);
  border: 1px solid rgba(255,255,255,.12);
  border-radius: 40px; padding: 8px 18px;
  font-size: .82rem; color: rgba(255,255,255,.7);
}

.auth-form-wrap {
  width: 480px; display: flex; flex-direction: column;
  justify-content: center; padding: 64px 56px;
  background: var(--white);
}
.form-title {
  font-family: 'DM Serif Display', serif;
  font-size: 2rem; margin-bottom: 8px; color: var(--ink);
}
.form-sub { color: var(--ink-soft); font-size: .93rem; margin-bottom: 36px; }
.form-sub a { color: var(--gold-dark); text-decoration: none; font-weight: 600; }

@media (max-width: 900px) {
  .auth-brand { display: none; }
  .auth-form-wrap { width: 100%; padding: 48px 32px; }
}
</style>
