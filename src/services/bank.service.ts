import api from './api'
import type {
  Account,
  Transaction,
  CreateAccountRequest,
  DepositRequest,
  WithdrawRequest,
  TransferRequest
} from '@/types'

export const bankService = {
  // ── Accounts ───────────────────────────────────────────────────────
  async getAccounts(): Promise<Account[]> {
    // ⚙ Adjust endpoint to match your Spring Boot route
    const { data } = await api.get<Account[] | { accounts?: Account[]; content?: Account[] }>('/accounts')
    return Array.isArray(data) ? data : (data.accounts ?? data.content ?? [])
  },

  async createAccount(payload: CreateAccountRequest): Promise<Account> {
    // ⚙ Adjust endpoint to match your Spring Boot route
    const { data } = await api.post<Account>('/accounts', payload)
    return data
  },

  // ── Transactions ───────────────────────────────────────────────────
  async getTransactions(): Promise<Transaction[]> {
    // ⚙ Adjust endpoint to match your Spring Boot route
    const { data } = await api.get<Transaction[] | { transactions?: Transaction[]; content?: Transaction[] }>('/transactions')
    return Array.isArray(data) ? data : (data.transactions ?? data.content ?? [])
  },

  async deposit(accountId: number | string, payload: DepositRequest): Promise<Transaction> {
    // ⚙ Adjust endpoint to match your Spring Boot route
    const { data } = await api.post<Transaction>(`/accounts/${accountId}/deposit`, payload)
    return data
  },

  async withdraw(accountId: number | string, payload: WithdrawRequest): Promise<Transaction> {
    // ⚙ Adjust endpoint to match your Spring Boot route
    const { data } = await api.post<Transaction>(`/accounts/${accountId}/withdraw`, payload)
    return data
  },

  async transfer(payload: TransferRequest): Promise<Transaction> {
    // ⚙ Adjust endpoint to match your Spring Boot route
    const { data } = await api.post<Transaction>('/transactions/transfer', payload)
    return data
  }
}
