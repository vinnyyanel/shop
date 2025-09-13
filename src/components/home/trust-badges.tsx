// src/components/home/trust-badges.tsx

import { Shield, Truck, RefreshCw, HeartHandshake } from 'lucide-react'

const badges = [
  {
    icon: Shield,
    title: 'Paiement sécurisé',
    description: 'Transactions protégées SSL'
  },
  {
    icon: Truck,
    title: 'Livraison rapide',
    description: 'Gratuite dès 50€ d\'achat'
  },
  {
    icon: RefreshCw,
    title: 'Retour gratuit',
    description: '30 jours pour changer d\'avis'
  },
  {
    icon: HeartHandshake,
    title: 'Service client',
    description: 'Support 7j/7 par chat'
  }
]

export function TrustBadges() {
  return (
    <section className="py-12 border-b">
      <div className="container">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {badges.map((badge) => {
            const Icon = badge.icon
            return (
              <div key={badge.title} className="flex items-center space-x-3">
                <div className="flex-shrink-0">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <div className="min-w-0">
                  <h3 className="font-medium text-sm">
                    {badge.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {badge.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}