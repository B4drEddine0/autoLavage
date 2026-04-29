import { Center } from '@/lib/types'

export const centers: Center[] = [
  {
    id: '1',
    slug: 'casablanca-maarif',
    name: 'AutoSpa Casablanca Maarif',
    city: 'Casablanca',
    address: '123 Boulevard Zerktouni, Maarif, Casablanca',
    phone: '+212 522 123 456',
    email: 'maarif@autospa.ma',
    openingHours: {
      weekdays: '08:00 - 20:00',
      saturday: '08:00 - 18:00',
      sunday: '09:00 - 14:00'
    },
    coordinates: {
      lat: 33.5731,
      lng: -7.6298
    },
    image: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=800&h=600&fit=crop',
    services: ['1', '2', '3', '4', '5', '6', '7', '8', '9']
  },
  {
    id: '2',
    slug: 'casablanca-ain-diab',
    name: 'AutoSpa Casablanca Ain Diab',
    city: 'Casablanca',
    address: '45 Boulevard de la Corniche, Ain Diab, Casablanca',
    phone: '+212 522 234 567',
    email: 'aindiab@autospa.ma',
    openingHours: {
      weekdays: '08:00 - 21:00',
      saturday: '08:00 - 19:00',
      sunday: '09:00 - 15:00'
    },
    coordinates: {
      lat: 33.5881,
      lng: -7.6667
    },
    image: 'https://images.unsplash.com/photo-1605164599901-57b3be0c8aa1?w=800&h=600&fit=crop',
    services: ['1', '2', '3', '4', '5', '6', '7', '8', '9']
  },
  {
    id: '3',
    slug: 'rabat-agdal',
    name: 'AutoSpa Rabat Agdal',
    city: 'Rabat',
    address: '78 Avenue Fal Ould Oumeir, Agdal, Rabat',
    phone: '+212 537 345 678',
    email: 'rabat@autospa.ma',
    openingHours: {
      weekdays: '08:00 - 20:00',
      saturday: '08:00 - 18:00',
      sunday: 'Fermé'
    },
    coordinates: {
      lat: 33.9911,
      lng: -6.8498
    },
    image: 'https://images.unsplash.com/photo-1507136566006-cfc505b114fc?w=800&h=600&fit=crop',
    services: ['1', '2', '3', '4', '5', '6', '7']
  },
  {
    id: '4',
    slug: 'marrakech-gueliz',
    name: 'AutoSpa Marrakech Guéliz',
    city: 'Marrakech',
    address: '156 Avenue Mohammed V, Guéliz, Marrakech',
    phone: '+212 524 456 789',
    email: 'marrakech@autospa.ma',
    openingHours: {
      weekdays: '08:00 - 20:00',
      saturday: '08:00 - 19:00',
      sunday: '09:00 - 14:00'
    },
    coordinates: {
      lat: 31.6340,
      lng: -8.0095
    },
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop',
    services: ['1', '2', '3', '4', '5', '6', '7', '8', '9']
  },
  {
    id: '5',
    slug: 'tanger-malabata',
    name: 'AutoSpa Tanger Malabata',
    city: 'Tanger',
    address: '23 Route de Malabata, Tanger',
    phone: '+212 539 567 890',
    email: 'tanger@autospa.ma',
    openingHours: {
      weekdays: '08:00 - 19:00',
      saturday: '08:00 - 17:00',
      sunday: 'Fermé'
    },
    coordinates: {
      lat: 35.7872,
      lng: -5.8130
    },
    image: 'https://images.unsplash.com/photo-1486006920555-c77dcf18193c?w=800&h=600&fit=crop',
    services: ['1', '2', '3', '4', '5', '7']
  }
]

export function getCenterBySlug(slug: string): Center | undefined {
  return centers.find(c => c.slug === slug)
}

export function getCenterById(id: string): Center | undefined {
  return centers.find(c => c.id === id)
}

export function getCentersByCity(city: string): Center[] {
  return centers.filter(c => c.city.toLowerCase() === city.toLowerCase())
}

export function getAllCities(): string[] {
  return [...new Set(centers.map(c => c.city))]
}
