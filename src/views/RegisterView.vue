<template>
  <div class="auth-shell">
    <div class="auth-brand">
      <div class="brand-logo">◆ NeoBank</div>
      <h1 class="brand-headline">Join the <em>smarter</em> way to bank.</h1>
      <p class="brand-sub">
        Create your account in seconds and start managing your finances
        with clarity and confidence.
      </p>
    </div>

    <div class="auth-form-wrap fade-up">
      <h2 class="form-title">Create account</h2>
      <p class="form-sub">
        Already have one?
        <RouterLink to="/login">Sign in →</RouterLink>
      </p>

      <div v-if="error"   class="alert alert-error">⚠ {{ error }}</div>
      <div v-if="success" class="alert alert-success">✓ {{ success }}</div>

      <div class="field">
        <label for="reg-username">Username</label>
        <input id="reg-username" v-model="form.username" type="text" placeholder="choose a username" />
      </div>
      <div class="field">
        <label for="reg-email">Email</label>
        <input id="reg-email" v-model="form.email" type="email" placeholder="you@example.com" />
      </div>
      <div class="field">
        <label for="reg-name">Full Name</label>
        <input id="reg-name" v-model="form.fullName" type="text" placeholder="Your full name" />
      </div>
      <div class="field">
        <label for="reg-password">Password</label>
        <input id="reg-password" v-model="form.password" type="password" placeholder="min 8 characters" />
      </div>

      <button class="btn btn-primary btn-full" :disabled="loading" @click="handleRegister">
        <span v-if="loading" class="spinner" />
        <span v-else>Create Account</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import type { RegisterRequest } from '@/types'

const router = useRouter()
const authStore = useAuthStore()

const loading = ref(false)
const error   = ref('')
const success = ref('')

const form = reactive<RegisterRequest>({
  username: '',
  email: '',
  fullName: '',
  password: ''
})

async function handleRegister(): Promise<void> {
  error.value = ''
  success.value = ''
  if (!form.username || !form.email || !form.password) {
    error.value = 'Please fill in all required fields.'
    return
  }
  loading.value = true
  try {
    await authStore.register(form)
    success.value = 'Account created! Redirecting to sign in…'
    setTimeout(() => router.push({ name: 'login' }), 1800)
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
  flex: 1; background: var(--ink);
  display: flex; flex-direction: column; justify-content: center;
  padding: 64px; position: relative; overflow: hidden;
}
.auth-brand::before {
  content: ''; position: absolute;
  width: 500px; height: 500px; border-radius: 50%;
  background: radial-gradient(circle, rgba(201,168,76,.18) 0%, transparent 70%);
  top: -100px; left: -100px;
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
  line-height: 1.65; max-width: 380px; position: relative; z-index: 1;
}
.auth-form-wrap {
  width: 480px; display: flex; flex-direction: column;
  justify-content: center; padding: 64px 56px; background: var(--white);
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
