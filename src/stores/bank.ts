import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { bankService } from '@/services/bank.service'
import type {
  Account,
  Transaction,
  CreateAccountRequest,
  DepositRequest,
  WithdrawRequest,
  TransferRequest
} from '@/types'

export const useBankStore = defineStore('bank', () => {
  const accounts = ref<Account[]>([])
  const transactions = ref<Transaction[]>([])
  const accountsLoading = ref(false)
  const txLoading = ref(false)

  const totalBalance = computed<number>(() =>
    accounts.value.reduce((sum, a) => sum + (a.balance ?? 0), 0)
  )

  async function fetchAccounts(): Promise<void> {
    accountsLoading.value = true
    try {
      accounts.value = await bankService.getAccounts()
    } finally {
      accountsLoading.value = false
    }
  }

  async function fetchTransactions(): Promise<void> {
    txLoading.value = true
    try {
      transactions.value = await bankService.getTransactions()
    } finally {
      txLoading.value = false
    }
  }

  async function createAccount(payload: CreateAccountRequest): Promise<void> {
    await bankService.createAccount(payload)
    await fetchAccounts()
  }

  async function deposit(accountId: number | string, payload: DepositRequest): Promise<void> {
    await bankService.deposit(accountId, payload)
    await Promise.all([fetchAccounts(), fetchTransactions()])
  }

  async function withdraw(accountId: number | string, payload: WithdrawRequest): Promise<void> {
    await bankService.withdraw(accountId, payload)
    await Promise.all([fetchAccounts(), fetchTransactions()])
  }

  async function transfer(payload: TransferRequest): Promise<void> {
    await bankService.transfer(payload)
    await Promise.all([fetchAccounts(), fetchTransactions()])
  }

  return {
    accounts,
    transactions,
    accountsLoading,
    txLoading,
    totalBalance,
    fetchAccounts,
    fetchTransactions,
    createAccount,
    deposit,
    withdraw,
    transfer
  }
})
