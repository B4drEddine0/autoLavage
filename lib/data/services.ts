import { Service } from '@/lib/types'

export const services: Service[] = [
  {
    id: '1',
    slug: 'lavage-simple',
    name: 'Lavage Simple',
    description: 'Nettoyage extérieur rapide et efficace pour garder votre voiture propre au quotidien. Idéal pour un entretien régulier sans perdre de temps. Notre équipe se déplace chez vous avec tout l\'équipement nécessaire.',
    shortDescription: 'Nettoyage extérieur rapide et efficace pour garder votre voiture propre au quotidien.',
    price: 40,
    duration: 20,
    category: 'lavage',
    features: [
      'Lavage extérieur complet',
      'Shampoing carrosserie',
      'Nettoyage des jantes',
      'Nettoyage des vitres extérieures',
      'Séchage manuel'
    ],
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop',
    popular: true
  },
  {
    id: '2',
    slug: 'lavage-complet',
    name: 'Lavage Complet',
    description: 'Nettoyage intérieur + extérieur avec finition professionnelle. Le service idéal pour redonner à votre véhicule son éclat d\'origine. Nous traitons chaque détail avec soin directement à votre domicile.',
    shortDescription: 'Nettoyage intérieur + extérieur avec finition professionnelle.',
    price: 80,
    duration: 45,
    category: 'lavage',
    features: [
      'Lavage extérieur complet',
      'Aspiration intérieur',
      'Nettoyage du tableau de bord',
      'Nettoyage des vitres intérieures et extérieures',
      'Nettoyage des plastiques',
      'Parfum d\'ambiance'
    ],
    image: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=800&h=600&fit=crop',
    popular: true
  },
  {
    id: '3',
    slug: 'formule-regulier',
    name: 'Formule Régulier',
    description: 'Abonnement mensuel pour les particuliers qui souhaitent garder leur véhicule propre en permanence. Idéal pour un entretien régulier avec un tarif avantageux.',
    shortDescription: 'Formule mensuelle pour un entretien régulier à prix avantageux.',
    price: 150,
    duration: 45,
    category: 'formules',
    features: [
      '4 lavages complets par mois',
      'Réservation prioritaire',
      'Rappels automatiques',
      'Tarif préférentiel',
      'Service flexible'
    ],
    image: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=800&h=600&fit=crop'
  },
  {
    id: '4',
    slug: 'formule-premium',
    name: 'Formule Premium',
    description: 'Abonnement premium pour les clients exigeants. Inclut des lavages complets plus fréquents avec des services additionnels pour garder votre véhicule impeccable.',
    shortDescription: 'Formule premium avec services additionnels inclus.',
    price: 250,
    duration: 60,
    category: 'formules',
    features: [
      '6 lavages complets par mois',
      'Traitement cuir/tissu',
      'Nettoyage moteur (1x/mois)',
      'Réservation prioritaire',
      'Service 7j/7'
    ],
    image: 'https://images.unsplash.com/photo-1507136566006-cfc505b114fc?w=800&h=600&fit=crop'
  },
  {
    id: '5',
    slug: 'formule-entreprise',
    name: 'Formule Entreprise',
    description: 'Solution sur mesure pour les flottes d\'entreprise. Tarifs dégressifs et planification flexible pour l\'entretien de vos véhicules professionnels.',
    shortDescription: 'Solution sur mesure pour les flottes d\'entreprise.',
    price: 0,
    duration: 45,
    category: 'formules',
    features: [
      'Tarifs dégressifs',
      'Facturation mensuelle',
      'Planification flexible',
      'Gestionnaire dédié',
      'Rapports mensuels'
    ],
    image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=800&h=600&fit=crop',
    popular: true
  }
]

export const serviceCategories = [
  { id: 'all', name: 'Tous les services' },
  { id: 'lavage', name: 'Lavage' },
  { id: 'formules', name: 'Formules' }
]

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find(s => s.slug === slug)
}

export function getServiceById(id: string): Service | undefined {
  return services.find(s => s.id === id)
}

export function getServicesByCategory(category: string): Service[] {
  if (category === 'all') return services
  return services.filter(s => s.category === category)
}
