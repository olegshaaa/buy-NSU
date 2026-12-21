// HTTP-клиент поверх BuyNsuApi. Пути — предложение REST; когда ребята покажут
// реальные роуты/NetworkAgregator, правится ТОЛЬКО этот файл (BASE + пути).
import type {
  AdDto, AdListQuery, AdStatus, ApiErrorBody, BuyNsuApi, LoginRequest, UserDto,
} from '../data/api_types'

// Одна константа на весь клиент: адрес их сервера подставим, когда он поднимется
const BASE = 'http://localhost:3000/api'

export class ApiError extends Error {
  code: string
  fields?: Record<string, string>

  constructor(code: string, message: string, fields?: Record<string, string>) {
    super(message)
    this.code = code
    this.fields = fields
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(BASE + path, { headers: { 'Content-Type': 'application/json' }, ...init })
  if (!res.ok) {
    let body: ApiErrorBody | null = null
    try { body = (await res.json()) as ApiErrorBody } catch { /* тело не JSON */ }
    throw new ApiError(body?.code ?? 'INTERNAL', body?.message ?? `HTTP ${res.status}`, body?.fields)
  }
  if (res.status === 204) return undefined as T
  return (await res.json()) as T
}

function qs(q?: AdListQuery): string {
  if (!q) return ''
  const p = new URLSearchParams()
  if (q.search) p.set('search', q.search)
  if (q.priceMin !== undefined) p.set('priceMin', String(q.priceMin))
  if (q.priceMax !== undefined) p.set('priceMax', String(q.priceMax))
  if (q.freeOnly) p.set('freeOnly', '1')
  if (q.nearby) p.set('nearby', '1')
  if (q.sort) p.set('sort', q.sort)
  if (q.owner !== undefined) p.set('owner', String(q.owner))
  if (q.status?.length) p.set('status', q.status.join(','))
  const s = p.toString()
  return s ? `?${s}` : ''
}

export const api: BuyNsuApi = {
  listAds: (q) => request<AdDto[]>(`/ads${qs(q)}`),
  getAd: (id) => request<AdDto>(`/ads/${id}`),
  createAd: (req) => request<AdDto>('/ads', { method: 'POST', body: JSON.stringify(req) }),
  updateAd: (id, req) => request<AdDto>(`/ads/${id}`, { method: 'PATCH', body: JSON.stringify(req) }),
  setAdStatus: (id, status) => request<AdDto>(`/ads/${id}/status`, { method: 'POST', body: JSON.stringify({ status }) }),
  deleteAd: (id) => request<void>(`/ads/${id}`, { method: 'DELETE' }),
  listMyAds: (status?: AdStatus[]) => request<AdDto[]>(`/me/ads${status?.length ? `?status=${status.join(',')}` : ''}`),
  getMe: () => request<UserDto>('/me'),
  updateMe: (req) => request<UserDto>('/me', { method: 'PATCH', body: JSON.stringify(req) }),
  login: (req: LoginRequest) => request<UserDto>('/auth/login', { method: 'POST', body: JSON.stringify(req) }),
}