export type AdapterStatus = {
  available: boolean
  message?: string
}

export type AdapterResult<T> = {
  success: boolean
  data?: T
  status: AdapterStatus
  error?: string
}

export type PaginationFilter = {
  start?: number
  limit?: number
  search?: string
  filter?: number
}

export type CreateLineParams = {
  package: number
  trial: number
  username?: string
  password?: string
  reseller_notes?: string
}

export type EditLineParams = {
  package?: number
  username?: string
  password?: string
  reseller_notes?: string
}

export type CreateUserParams = {
  username?: string
  password?: string
  email?: string
  notes?: string
}

export interface IPTVPanelAdapter {
  userInfo(): Promise<AdapterResult<ResellerInfo>>
  packages(): Promise<AdapterResult<Package[]>>
  createLine(params: CreateLineParams): Promise<AdapterResult<Line>>
  editLine(id: number, params: EditLineParams): Promise<AdapterResult<Line>>
  getLine(id: number): Promise<AdapterResult<Line>>
  getLines(params?: PaginationFilter): Promise<AdapterResult<Line[]>>
  deleteLine(id: number): Promise<AdapterResult<void>>
  disableLine(id: number): Promise<AdapterResult<void>>
  enableLine(id: number): Promise<AdapterResult<void>>
  createUser(params: CreateUserParams): Promise<AdapterResult<SubReseller>>
  adjustCredits(id: number, credits: number, note?: string): Promise<AdapterResult<CreditAdjustment>>
  getUsers(params?: PaginationFilter): Promise<AdapterResult<SubReseller[]>>
  liveConnections(params?: Pagination): Promise<AdapterResult<Connection[]>>
  activityLogs(params?: Pagination): Promise<AdapterResult<LogEntry[]>>
}

export interface ResellerInfo {
  id: number
  username: string
  email: string
  credits: number
  status: number
}

export interface Package {
  id: number
  package_name: string
  credits: number
  duration_months: number
  is_trial: number
}

export interface Line {
  id: number
  username: string
  password: string
  package_id: number
  exp_date: number
  is_trial: number
  status: number
  reseller_notes?: string
  created_at?: string
}

export interface SubReseller {
  id: number
  username: string
  email?: string
  credits: number
  status: number
}

export interface CreditAdjustment {
  id: number
  credits_before: number
  credits_after: number
  adjusted: number
  note?: string
}

export interface Connection {
  id: number
  username: string
  ip: string
  device: string
  connected_at: string
}

export interface LogEntry {
  id: number
  action: string
  username?: string
  created_at: string
}

export interface Pagination {
  start?: number
  limit?: number
}
