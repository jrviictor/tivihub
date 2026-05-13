import { IPTVPanelAdapter, AdapterResult, ResellerInfo, Package, Line, CreateLineParams, EditLineParams, PaginationFilter, SubReseller, CreditAdjustment, CreateUserParams, Connection, LogEntry, Pagination } from './types'

export class MockAdapter implements IPTVPanelAdapter {
  private lines: Map<number, Line> = new Map()
  private users: Map<number, SubReseller> = new Map()
  private nextLineId = 1
  private nextUserId = 1

  async userInfo(): Promise<AdapterResult<ResellerInfo>> {
    return {
      success: true,
      data: {
        id: 1,
        username: 'mock_reseller',
        email: 'reseller@example.com',
        credits: 485,
        status: 1,
      },
      status: { available: true },
    }
  }

  async packages(): Promise<AdapterResult<Package[]>> {
    return {
      success: true,
      data: [
        { id: 1, package_name: '1 Month', credits: 5, duration_months: 1, is_trial: 0 },
        { id: 2, package_name: '3 Months', credits: 12, duration_months: 3, is_trial: 0 },
        { id: 3, package_name: '24h Trial', credits: 0, duration_months: 0, is_trial: 1 },
      ],
      status: { available: true },
    }
  }

  async createLine(params: CreateLineParams): Promise<AdapterResult<Line>> {
    const id = this.nextLineId++
    const line: Line = {
      id,
      username: params.username || `user_${id}`,
      password: params.password || Math.random().toString(36).slice(-8),
      package_id: params.package,
      exp_date: Math.floor(Date.now() / 1000) + 30 * 86400,
      is_trial: params.trial,
      status: 1,
      reseller_notes: params.reseller_notes,
      created_at: new Date().toISOString(),
    }
    this.lines.set(id, line)
    return { success: true, data: line, status: { available: true } }
  }

  async editLine(id: number, params: EditLineParams): Promise<AdapterResult<Line>> {
    const line = this.lines.get(id)
    if (!line) return { success: false, status: { available: true }, error: 'Line not found' }
    if (params.username) line.username = params.username
    if (params.password) line.password = params.password
    if (params.reseller_notes !== undefined) line.reseller_notes = params.reseller_notes
    return { success: true, data: line, status: { available: true } }
  }

  async getLine(id: number): Promise<AdapterResult<Line>> {
    const line = this.lines.get(id)
    if (!line) return { success: false, status: { available: true }, error: 'Line not found' }
    return { success: true, data: line, status: { available: true } }
  }

  async getLines(params?: PaginationFilter): Promise<AdapterResult<Line[]>> {
    const all = Array.from(this.lines.values())
    return { success: true, data: all, status: { available: true } }
  }

  async deleteLine(id: number): Promise<AdapterResult<void>> {
    this.lines.delete(id)
    return { success: true, status: { available: true } }
  }

  async disableLine(id: number): Promise<AdapterResult<void>> {
    const line = this.lines.get(id)
    if (line) line.status = 0
    return { success: true, status: { available: true } }
  }

  async enableLine(id: number): Promise<AdapterResult<void>> {
    const line = this.lines.get(id)
    if (line) line.status = 1
    return { success: true, status: { available: true } }
  }

  async createUser(params: CreateUserParams): Promise<AdapterResult<SubReseller>> {
    const id = this.nextUserId++
    const user: SubReseller = {
      id,
      username: params.username || `sub_${id}`,
      email: params.email,
      credits: 0,
      status: 1,
    }
    this.users.set(id, user)
    return { success: true, data: user, status: { available: true } }
  }

  async adjustCredits(id: number, credits: number, note?: string): Promise<AdapterResult<CreditAdjustment>> {
    const user = this.users.get(id)
    if (!user) return { success: false, status: { available: true }, error: 'User not found' }
    const before = user.credits
    user.credits += credits
    return {
      success: true,
      data: { id, credits_before: before, credits_after: user.credits, adjusted: credits, note },
      status: { available: true },
    }
  }

  async getUsers(params?: PaginationFilter): Promise<AdapterResult<SubReseller[]>> {
    return { success: true, data: Array.from(this.users.values()), status: { available: true } }
  }

  async liveConnections(params?: Pagination): Promise<AdapterResult<Connection[]>> {
    return { success: true, data: [], status: { available: true } }
  }

  async activityLogs(params?: Pagination): Promise<AdapterResult<LogEntry[]>> {
    return { success: true, data: [], status: { available: true } }
  }
}
