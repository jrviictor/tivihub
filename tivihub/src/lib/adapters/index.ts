import { IPTVPanelAdapter } from './types'
import { MockAdapter } from './mock'

let adapter: IPTVPanelAdapter | null = null

export function getAdapter(): IPTVPanelAdapter {
  if (adapter) return adapter

  const type = process.env.IPTV_ADAPTER || 'mock'

  switch (type) {
    case 'mock':
    default:
      adapter = new MockAdapter()
      break
  }

  return adapter
}
