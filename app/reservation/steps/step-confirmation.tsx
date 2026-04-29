import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { CheckCircle, MapPin, Sparkles, Calendar, Clock, User, Phone, Mail, Car, ArrowRight, Home } from 'lucide-react'
import { BookingFormData } from '@/lib/types'
import { getCenterById } from '@/lib/data/centers'
import { getServiceById } from '@/lib/data/services'
import { formatDate, formatPrice, formatDuration } from '@/lib/data/booking'

interface StepConfirmationProps {
  formData: BookingFormData
  onReset: () => void
}

export function StepConfirmation({ formData, onReset }: StepConfirmationProps) {
  const center = getCenterById(formData.centerId)
  const service = getServiceById(formData.serviceId)

  // Generate a mock confirmation number
  const confirmationNumber = `ASP-${Date.now().toString(36).toUpperCase()}`

  return (
    <div className="max-w-2xl mx-auto text-center">
      {/* Success Icon */}
      <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
        <CheckCircle className="h-10 w-10 text-green-500" />
      </div>

      <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
        Réservation confirmée !
      </h2>
      <p className="text-muted-foreground mb-8">
        Merci pour votre réservation. Vous recevrez une confirmation par email et SMS.
      </p>

      {/* Confirmation Number */}
      <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-6 py-3 mb-8">
        <span className="text-sm text-muted-foreground">N° de confirmation:</span>
        <span className="font-bold text-primary">{confirmationNumber}</span>
      </div>

      {/* Booking Details */}
      <div className="bg-card rounded-2xl border border-border p-6 text-left mb-8">
        <h3 className="font-semibold text-foreground mb-6 text-center">
          Récapitulatif de votre réservation
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-4">
            {/* Center */}
            {center && (
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Centre</p>
                  <p className="font-medium text-foreground">{center.name}</p>
                  <p className="text-sm text-muted-foreground">{center.address}</p>
                </div>
              </div>
            )}

            {/* Service */}
            {service && (
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Sparkles className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Service</p>
                  <p className="font-medium text-foreground">{service.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {formatPrice(service.price)} · {formatDuration(service.duration)}
                  </p>
                </div>
              </div>
            )}

            {/* Date & Time */}
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Calendar className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Date & Heure</p>
                <p className="font-medium text-foreground capitalize">{formatDate(formData.date)}</p>
                <p className="text-sm text-muted-foreground">{formData.time}</p>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            {/* Client Name */}
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <User className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Client</p>
                <p className="font-medium text-foreground">{formData.fullName}</p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Phone className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Téléphone</p>
                <p className="font-medium text-foreground">{formData.phone}</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Mail className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Email</p>
                <p className="font-medium text-foreground">{formData.email}</p>
              </div>
            </div>

            {/* Car Type */}
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Car className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Véhicule</p>
                <p className="font-medium text-foreground">{formData.carType}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Notes */}
        {formData.notes && (
          <div className="mt-6 pt-6 border-t border-border">
            <p className="text-xs text-muted-foreground mb-1">Notes</p>
            <p className="text-sm text-foreground">{formData.notes}</p>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="bg-secondary/50 rounded-xl p-4 mb-8 text-sm text-muted-foreground">
        <p>
          Présentez-vous au centre 5 minutes avant l&apos;heure de votre rendez-vous.
          Le paiement s&apos;effectue sur place après la prestation.
        </p>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Button asChild size="lg" className="rounded-full px-8">
          <Link href="/">
            <Home className="mr-2 h-4 w-4" />
            Retour à l&apos;accueil
          </Link>
        </Button>
        <Button
          variant="outline"
          onClick={onReset}
          size="lg"
          className="rounded-full px-8"
        >
          Nouvelle réservation
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
