'use client'

import { useState } from 'react'
import { SectionHeader } from '@/components/section-header'
import { ServiceCard } from '@/components/service-card'
import { CTASection } from '@/components/cta-section'
import { services, serviceCategories, getServicesByCategory } from '@/lib/data/services'
import { cn } from '@/lib/utils'

export function ServicesContent() {
  const [activeCategory, setActiveCategory] = useState('all')
  const filteredServices = getServicesByCategory(activeCategory)

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-20">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Nos Services"
            title="Lavage simple, complet ou formules sur mesure"
            description="Choisissez l'offre qui correspond à vos besoins. Notre équipe se déplace chez vous avec tout l'équipement nécessaire."
          />

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {serviceCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={cn(
                  'px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300',
                  activeCategory === category.id
                    ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/25'
                    : 'bg-card text-muted-foreground hover:text-foreground border border-border hover:border-primary/50'
                )}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="pb-20 lg:pb-28">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>

          {filteredServices.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Aucun service trouvé dans cette catégorie.</p>
            </div>
          )}
        </div>
      </section>

      <CTASection
        title="Besoin d'un conseil personnalisé ?"
        description="Contactez-nous pour discuter de vos besoins spécifiques ou pour une formule entreprise sur mesure."
        primaryCTA={{ label: 'Nous contacter', href: '/contact' }}
        secondaryCTA={{ label: 'Réserver maintenant', href: '/reservation' }}
      />
    </>
  )
}
