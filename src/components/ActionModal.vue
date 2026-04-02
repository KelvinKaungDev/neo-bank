<template>
  <div class="modal-overlay" @click.self="emit('close')">
    <div class="modal">
      <div class="modal-header">
        <div class="modal-title">{{ modalTitle }}</div>
        <button class="modal-close" @click="emit('close')">✕</button>
      </div>

      <div class="modal-body">
        <div v-if="error"   class="alert alert-error">⚠ {{ error }}</div>
        <div v-if="success" class="alert alert-success">✓ {{ success }}</div>

        <!-- ── DEPOSIT ──────────────────────────────────────────── -->
        <template v-if="type === 'deposit'">
          <div class="field">
            <label>Account</label>
            <select v-model="form.accountId">
              <option value="" disabled>Select account</option>
              <option v-for="acc in bankStore.accounts" :key="acc.id" :value="acc.id">
                #{{ acc.accountNumber }} — {{ formatCurrency(acc.balance) }}
              </option>
            </select>
          </div>
          <div class="field">
            <label>Amount</label>
            <input v-model.number="form.amount" type="number" min="1" placeholder="0.00" />
          </div>
          <div class="field">
            <label>Description (optional)</label>
            <input v-model="form.description" type="text" placeholder="e.g. Salary" />
          </div>
          <button class="btn btn-gold btn-full" :disabled="loading" @click="handleDeposit">
            <span v-if="loading" class="spinner spinner-dark" />
            <span v-else>Deposit</span>
          </button>
        </template>

        <!-- ── WITHDRAW ─────────────────────────────────────────── -->
        <template v-if="type === 'withdraw'">
          <div class="field">
            <label>Account</label>
            <select v-model="form.accountId">
              <option value="" disabled>Select account</option>
              <option v-for="acc in bankStore.accounts" :key="acc.id" :value="acc.id">
                #{{ acc.accountNumber }} — {{ formatCurrency(acc.balance) }}
              </option>
            </select>
          </div>
          <div class="field">
            <label>Amount</label>
            <input v-model.number="form.amount" type="number" min="1" placeholder="0.00" />
          </div>
          <div class="field">
            <label>Description (optional)</label>
            <input v-model="form.description" type="text" placeholder="e.g. Rent payment" />
          </div>
          <button class="btn btn-primary btn-full" :disabled="loading" @click="handleWithdraw">
            <span v-if="loading" class="spinner" />
            <span v-else>Withdraw</span>
          </button>
        </template>

        <!-- ── TRANSFER ─────────────────────────────────────────── -->
        <template v-if="type === 'transfer'">
          <div class="field">
            <label>From Account</label>
            <select v-model="form.fromAccountId">
              <option value="" disabled>Select source account</option>
              <option v-for="acc in bankStore.accounts" :key="acc.id" :value="acc.id">
                #{{ acc.accountNumber }} — {{ formatCurrency(acc.balance) }}
              </option>
            </select>
          </div>
          <div class="field">
            <label>To Account Number</label>
            <input v-model="form.toAccountNumber" type="text" placeholder="Recipient account number" />
          </div>
          <div class="field">
            <label>Amount</label>
            <input v-model.number="form.amount" type="number" min="1" placeholder="0.00" />
          </div>
          <div class="field">
            <label>Description (optional)</label>
            <input v-model="form.description" type="text" placeholder="e.g. Rent split" />
          </div>
          <button class="btn btn-primary btn-full" :disabled="loading" @click="handleTransfer">
            <span v-if="loading" class="spinner" />
            <span v-else>Transfer</span>
          </button>
        </template>

        <!-- ── CREATE ACCOUNT ───────────────────────────────────── -->
        <template v-if="type === 'createAccount'">
          <div class="field">
            <label>Account Type</label>
            <select v-model="newAccountForm.accountType">
              <option value="SAVINGS">Savings</option>
              <option value="CHECKING">Checking</option>
              <option value="BUSINESS">Business</option>
            </select>
          </div>
          <div class="field">
            <label>Initial Deposit (optional)</label>
            <input v-model.number="newAccountForm.initialDeposit" type="number" min="0" placeholder="0.00" />
          </div>
          <button class="btn btn-gold btn-full" :disabled="loading" @click="handleCreateAccount">
            <span v-if="loading" class="spinner spinner-dark" />
            <span v-else>Create Account</span>
          </button>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useBankStore } from '@/stores/bank'
import { useFormatters } from '@/composables/useFormatters'
import type { ModalType, ActionForm, CreateAccountRequest } from '@/types'

const props = defineProps<{ type: NonNullable<ModalType> }>()
const emit  = defineEmits<{ (e: 'close'): void }>()

const bankStore = useBankStore()
const { formatCurrency } = useFormatters()

const loading = ref(false)
const error   = ref('')
const success = ref('')

const form = reactive<ActionForm>({
  accountId:       '',
  fromAccountId:   '',
  toAccountNumber: '',
  amount:          null,
  description:     ''
})

const newAccountForm = reactive<CreateAccountRequest>({
  accountType:    'SAVINGS',
  initialDeposit: 0
})

const modalTitle = computed<string>(() => {
  const map: Record<NonNullable<ModalType>, string> = {
    deposit:       '⬇ Deposit Funds',
    withdraw:      '⬆ Withdraw Funds',
    transfer:      '⇄ Transfer Funds',
    createAccount: '🏦 New Account'
  }
  return map[props.type]
})

function reset(): void {
  error.value   = ''
  success.value = ''
}

async function handleDeposit(): Promise<void> {
  reset()
  if (!form.accountId || !form.amount) { error.value = 'Select an account and enter an amount.'; return }
  loading.value = true
  try {
    await bankStore.deposit(form.accountId, { amount: form.amount, description: form.description })
    success.value = `Successfully deposited ${formatCurrency(form.amount)}!`
  } catch (e) { error.value = (e as Error).message }
  finally { loading.value = false }
}

async function handleWithdraw(): Promise<void> {
  reset()
  if (!form.accountId || !form.amount) { error.value = 'Select an account and enter an amount.'; return }
  loading.value = true
  try {
    await bankStore.withdraw(form.accountId, { amount: form.amount, description: form.description })
    success.value = `Successfully withdrew ${formatCurrency(form.amount)}!`
  } catch (e) { error.value = (e as Error).message }
  finally { loading.value = false }
}

async function handleTransfer(): Promise<void> {
  reset()
  if (!form.fromAccountId || !form.toAccountNumber || !form.amount) {
    error.value = 'Please fill in all transfer fields.'
    return
  }
  loading.value = true
  try {
    await bankStore.transfer({
      fromAccountId:   form.fromAccountId,
      toAccountNumber: form.toAccountNumber,
      amount:          form.amount,
      description:     form.description
    })
    success.value = `Transfer of ${formatCurrency(form.amount)} sent!`
  } catch (e) { error.value = (e as Error).message }
  finally { loading.value = false }
}

async function handleCreateAccount(): Promise<void> {
  reset()
  loading.value = true
  try {
    await bankStore.createAccount(newAccountForm)
    success.value = 'Account created successfully!'
    setTimeout(() => emit('close'), 1500)
  } catch (e) { error.value = (e as Error).message }
  finally { loading.value = false }
}
</script>
