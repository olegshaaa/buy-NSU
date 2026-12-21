/**
 * Проводной контракт. Ядро повторяет backend/src/objects/Ad и User:
 * id, owner, title, price, description|null, imagesUrl, createdAt.
 * Поля, которых у бэка пока нет, — опциональны; дефолты подставляет MapUtils.
 */
export type AdId = number
export type UserId = number
export type AdTitle = string
export type AdDescription = string
export type Price = number
export type ImageUrl = string
export type Email = string
export type VkId = string
export type TelegramId = string
export type PhoneNumber = string
export type Username = string

export type AdStatus = 'active' | 'sold' | 'draft' | 'archived'

export interface UserContactsDto {
  email: Email | null
  vk: VkId | null
  telegram: TelegramId | null
  phone: PhoneNumber | null
}

export interface UserDto {
  id: UserId
  username: Username
  about?: string | null
  avatarUrl?: ImageUrl | null
  rating?: number
  reviewsCount?: number
  dealsCount?: number
  contacts: UserContactsDto
}

/** Проекция для списков (их AdMiniature); extras опциональны */
export interface AdMiniatureDto {
  id: AdId
  owner: UserId
  title: AdTitle
  price: Price
  imageUrl?: ImageUrl | null
  createdAt: string // ISO 8601 (бэк отдаёт Date)
  ownerName?: Username
  status?: AdStatus
  location?: string | null
  views?: number
  oldPrice?: Price | null
}

/** Полное объявление = ядро Ad + опциональные расширения фронта */
export interface AdDto extends AdMiniatureDto {
  description: AdDescription | null
  imagesUrl: ImageUrl[] // сериализованный LimitedArray<Image>, лимит 10
  ownerProfile?: UserDto | null
  soldAt?: string | null
}

export interface CreateAdRequest {
  title: AdTitle
  price: Price
  description: AdDescription | null
  imagesUrl: ImageUrl[]
  location?: string | null
  status?: 'active' | 'draft'
}
export type UpdateAdRequest = Partial<CreateAdRequest>

export interface AdListQuery {
  search?: string
  priceMin?: Price
  priceMax?: Price
  freeOnly?: boolean
  nearby?: boolean
  sort?: 'new' | 'cheap' | 'expensive' | 'popular'
  owner?: UserId
  status?: AdStatus[]
}

export interface LoginRequest { email: Email }
export interface UpdateProfileRequest {
  username?: Username
  about?: string
  avatarUrl?: ImageUrl
  contacts?: Partial<UserContactsDto>
}

export type ApiErrorCode = 'NOT_FOUND' | 'VALIDATION' | 'UNAUTHORIZED' | 'FORBIDDEN' | 'CONFLICT' | 'INTERNAL'
export interface ApiErrorBody { code: ApiErrorCode; message: string; fields?: Record<string, string> }

export interface BuyNsuApi {
  listAds(query?: AdListQuery): Promise<AdDto[]>
  getAd(id: AdId): Promise<AdDto>
  createAd(req: CreateAdRequest): Promise<AdDto>
  updateAd(id: AdId, req: UpdateAdRequest): Promise<AdDto>
  setAdStatus(id: AdId, status: AdStatus): Promise<AdDto>
  deleteAd(id: AdId): Promise<void>
  listMyAds(status?: AdStatus[]): Promise<AdDto[]>
  getMe(): Promise<UserDto>
  updateMe(req: UpdateProfileRequest): Promise<UserDto>
  login(req: LoginRequest): Promise<UserDto>
}