// ── Auth ────────────────────────────────────────────────────────────
export interface LoginRequest {
  username: string
  password: string
}

export interface RegisterRequest {
  username: string
  email: string
  fullName: string
  password: string
}

export interface AuthResponse {
  token: string          // adjust to match your Spring Boot response field
  accessToken?: string
  jwt?: string
  user?: User
}

// ── User ────────────────────────────────────────────────────────────
export interface User {
  id?: number | string
  username: string
  email?: string
  fullName?: string
}

// ── Account ─────────────────────────────────────────────────────────
export type AccountType = 'SAVINGS' | 'CHECKING' | 'BUSINESS'

export interface Account {
  id: number | string
  accountNumber: string
  accountType: AccountType
  balance: number
  userId?: number | string
  createdAt?: string
}

export interface CreateAccountRequest {
  accountType: AccountType
  initialDeposit?: number
}

// ── Transactions ─────────────────────────────────────────────────────
export type TransactionType = 'DEPOSIT' | 'WITHDRAW' | 'WITHDRAWAL' | 'TRANSFER'

export interface Transaction {
  id: number | string
  type: TransactionType
  amount: number
  accountId?: number | string
  accountNumber?: string
  description?: string
  note?: string
  createdAt?: string
  date?: string
}

export interface DepositRequest {
  amount: number
  description?: string
}

export interface WithdrawRequest {
  amount: number
  description?: string
}

export interface TransferRequest {
  fromAccountId: number | string
  toAccountNumber: string
  amount: number
  description?: string
}

// ── UI helpers ───────────────────────────────────────────────────────
export type ModalType = 'deposit' | 'withdraw' | 'transfer' | 'createAccount' | null

export interface ActionForm {
  accountId: number | string | ''
  fromAccountId: number | string | ''
  toAccountNumber: string
  amount: number | null
  description: string
}

export interface ApiError {
  message?: string
  error?: string
  status?: number
}
