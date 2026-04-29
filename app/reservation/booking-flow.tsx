'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { BookingFormData } from '@/lib/types'
import { StepIndicator } from './step-indicator'
import { StepCenter } from './steps/step-center'
import { StepService } from './steps/step-service'
import { StepDateTime } from './steps/step-datetime'
import { StepInfo } from './steps/step-info'
import { StepConfirmation } from './steps/step-confirmation'
import { BookingSummary } from './booking-summary'

const steps = [
  { id: 1, name: 'Centre', description: 'Choisir un centre' },
  { id: 2, name: 'Service', description: 'Choisir un service' },
  { id: 3, name: 'Date', description: 'Choisir un créneau' },
  { id: 4, name: 'Informations', description: 'Vos coordonnées' },
  { id: 5, name: 'Confirmation', description: 'Valider' }
]

export function BookingFlow() {
  const searchParams = useSearchParams()
  const [currentStep, setCurrentStep] = useState(1)
  const [isComplete, setIsComplete] = useState(false)
  const [formData, setFormData] = useState<BookingFormData>({
    centerId: '',
    serviceId: '',
    date: '',
    time: '',
    fullName: '',
    phone: '',
    email: '',
    carType: '',
    notes: ''
  })

  // Pre-fill from URL params
  useEffect(() => {
    const centerId = searchParams.get('center')
    const serviceId = searchParams.get('service')
    
    if (centerId || serviceId) {
      setFormData(prev => ({
        ...prev,
        centerId: centerId || prev.centerId,
        serviceId: serviceId || prev.serviceId
      }))
      
      if (centerId && serviceId) {
        setCurrentStep(3)
      } else if (centerId) {
        setCurrentStep(2)
      } else if (serviceId) {
        setCurrentStep(1)
      }
    }
  }, [searchParams])

  const updateFormData = (data: Partial<BookingFormData>) => {
    setFormData(prev => ({ ...prev, ...data }))
  }

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleComplete = () => {
    setIsComplete(true)
    setCurrentStep(5)
  }

  const handleReset = () => {
    setFormData({
      centerId: '',
      serviceId: '',
      date: '',
      time: '',
      fullName: '',
      phone: '',
      email: '',
      carType: '',
      notes: ''
    })
    setCurrentStep(1)
    setIsComplete(false)
  }

  const renderStep = () => {
    if (isComplete) {
      return <StepConfirmation formData={formData} onReset={handleReset} />
    }

    switch (currentStep) {
      case 1:
        return (
          <StepCenter
            selectedCenterId={formData.centerId}
            onSelect={(centerId) => updateFormData({ centerId })}
            onNext={nextStep}
          />
        )
      case 2:
        return (
          <StepService
            selectedServiceId={formData.serviceId}
            centerId={formData.centerId}
            onSelect={(serviceId) => updateFormData({ serviceId })}
            onNext={nextStep}
            onBack={prevStep}
          />
        )
      case 3:
        return (
          <StepDateTime
            selectedDate={formData.date}
            selectedTime={formData.time}
            onSelect={(date, time) => updateFormData({ date, time })}
            onNext={nextStep}
            onBack={prevStep}
          />
        )
      case 4:
        return (
          <StepInfo
            formData={formData}
            onUpdate={updateFormData}
            onComplete={handleComplete}
            onBack={prevStep}
          />
        )
      case 5:
        return <StepConfirmation formData={formData} onReset={handleReset} />
      default:
        return null
    }
  }

  return (
    <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 min-h-screen">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Réserver un service
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Suivez les étapes pour réserver votre créneau dans l&apos;un de nos centres AutoSpa.
          </p>
        </div>

        {/* Progress Indicator */}
        {!isComplete && (
          <StepIndicator steps={steps} currentStep={currentStep} />
        )}

        {/* Main Content */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Step Content */}
            <div className={isComplete ? 'lg:col-span-3' : 'lg:col-span-2'}>
              {renderStep()}
            </div>

            {/* Summary Sidebar (hidden on confirmation) */}
            {!isComplete && (
              <div className="lg:col-span-1">
                <BookingSummary formData={formData} currentStep={currentStep} />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
