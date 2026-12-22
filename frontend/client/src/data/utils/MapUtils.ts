/**
 * Мапперы: проводной контракт (../api_types) → view-модели (../objects).
 * Дефолты закрывают поля, которых у бэка пока нет (status/views/location/oldPrice/продавец).
 */
import type { AdDto, AdMiniatureDto, UserContactsDto, UserDto } from '../api_types'
import type { Contacts } from '../objects/Contacts'
import type { Listing } from '../objects/Listing'
import type { Seller } from '../objects/Seller'
import type { UserProfile } from '../objects/UserProfile'

export class MapUtils {
  public static mapContacts(c: UserContactsDto): Contacts {
    return { email: c.email ?? '', vk: c.vk ?? undefined, tg: c.telegram ?? undefined }
  }

  public static mapUserProfile(u: UserDto): UserProfile {
    return {
      name: u.username,
      about: u.about ?? '',
      email: u.contacts.email ?? '',
      avatar: u.avatarUrl ?? '',
      rating: u.rating ?? 0,
      reviews: u.reviewsCount ?? 0,
      vk: u.contacts.vk ?? '',
      tg: u.contacts.telegram ?? '',
    }
  }

  public static mapSeller(u: UserDto): Seller {
    return {
      id: String(u.id),
      name: u.username,
      avatar: u.avatarUrl ?? undefined,
      rating: u.rating ?? 0,
      deals: u.dealsCount ?? 0,
      contacts: MapUtils.mapContacts(u.contacts),
    }
  }

  private static sellerFallback(ownerId: number, name?: string): Seller {
    return { id: String(ownerId), name: name ?? 'Студент НГУ', rating: 0, deals: 0, contacts: { email: '' } }
  }

  public static mapListing(a: AdDto): Listing {
    return {
      id: String(a.id),
      title: a.title,
      price: a.price,
      oldPrice: a.oldPrice ?? undefined,
      description: a.description ?? '',
      photos: a.imagesUrl ?? [],
      location: a.location ?? '',
      createdAt: Date.parse(a.createdAt),
      soldAt: a.soldAt ? Date.parse(a.soldAt) : undefined,
      views: a.views ?? 0,
      status: a.status ?? 'active',
      sellerId: String(a.owner),
      seller: a.ownerProfile ? MapUtils.mapSeller(a.ownerProfile) : MapUtils.sellerFallback(a.owner, a.ownerName),
    }
  }

  public static mapMiniature(a: AdMiniatureDto): Listing {
    return {
      id: String(a.id),
      title: a.title,
      price: a.price,
      oldPrice: a.oldPrice ?? undefined,
      description: '',
      photos: a.imageUrl ? [a.imageUrl] : [],
      location: a.location ?? '',
      createdAt: Date.parse(a.createdAt),
      views: a.views ?? 0,
      status: a.status ?? 'active',
      sellerId: String(a.owner),
      seller: MapUtils.sellerFallback(a.owner, a.ownerName),
    }
  }
}