// src/components/home/newsletter-section.tsx

"use client"

import { useState } from 'react'
import { Mail, Gift } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Toaster } from '@/components/ui/sonner'

export function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setIsLoading(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    Toaster({
      title: "Inscription réussie !",
      description: "Vous recevrez nos dernières nouveautés par email.",
    })
    
    setEmail('')
    setIsLoading(false)
  }

  return (
    <section className="section-padding bg-primary/5">
      <div className="container">
        <Card className="max-w-4xl mx-auto border-0 shadow-lg">
          <CardContent className="p-8 lg:p-12">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Gift className="h-6 w-6 text-primary" />
                  <span className="text-sm font-medium text-primary">
                    Offre spéciale newsletter
                  </span>
                </div>
                
                <h2 className="text-3xl font-bold">
                  -10% sur votre première commande
                </h2>
                
                <p className="text-muted-foreground">
                  Inscrivez-vous à notre newsletter et recevez nos dernières nouveautés, 
                  offres exclusives et conseils mode directement dans votre boîte mail.
                </p>
                
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>✨ Accès prioritaire aux ventes privées</li>
                  <li>🎁 Offres et réductions exclusives</li>
                  <li>👕 Conseils style et tendances</li>
                  <li>📦 Nouveautés en avant-première</li>
                </ul>
              </div>

              <div className="space-y-4">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="email"
                      placeholder="Votre adresse email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10 h-12"
                      required
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Inscription...' : 'Recevoir -10% de réduction'}
                  </Button>
                </form>
                
                <p className="text-xs text-muted-foreground text-center">
                  En vous inscrivant, vous acceptez de recevoir nos emails marketing. 
                  Vous pouvez vous désabonner à tout moment.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}