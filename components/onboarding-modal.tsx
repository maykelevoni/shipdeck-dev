"use client"

import { useState, useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Check, Shield, Database, CreditCard, ChevronRight } from "lucide-react"
import { Avatar } from "@/components/avatar"

interface OnboardingModalProps {
  isOpen: boolean
  onClose: () => void
}

const steps = [
  {
    title: "Welcome to Your SaaS Foundation",
    description: "You're 5 minutes away from having a production-ready SaaS application.",
    icon: Shield,
    items: [
      "Authentication configured (Clerk)",
      "Database connected (Neon PostgreSQL)",
      "Payments ready (Stripe)",
      "Email system active (Resend)",
      "Analytics tracking (PostHog)",
    ],
  },
  {
    title: "Everything is Connected",
    description: "All integrations are working together. Your data syncs automatically.",
    icon: Database,
    items: [
      "Users sync from Clerk to your database",
      "Webhooks handle Stripe payment confirmations",
      "Welcome emails send automatically on signup",
      "Page views and events tracked in PostHog",
    ],
  },
  {
    title: "Start Building Your Unique Features",
    description: "The foundation is complete. Now build what makes your SaaS different.",
    icon: CreditCard,
    items: [
      "Use Claude Code Skills to add features quickly",
      "Type /stripe, /clerk, /neon for AI-assisted setup",
      "All UI components from shadcn/ui are ready",
      "Deploy to Vercel with one git push",
    ],
  },
]

export function OnboardingModal({ isOpen, onClose }: OnboardingModalProps) {
  const [currentStep, setCurrentStep] = useState(0)

  // Reset to first step when modal opens
  useEffect(() => {
    if (isOpen) {
      setCurrentStep(0)
    }
  }, [isOpen])

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      handleComplete()
    }
  }

  const handleComplete = () => {
    // Mark onboarding as complete
    localStorage.setItem("onboarding-complete", "true")
    onClose()
  }

  const handleSkip = () => {
    handleComplete()
  }

  const step = steps[currentStep]
  const Icon = step.icon
  const isLastStep = currentStep === steps.length - 1

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleSkip()}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex gap-1">
                {steps.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1.5 w-8 rounded-full transition-colors ${
                      i <= currentStep ? "bg-primary" : "bg-muted"
                    }`}
                  />
                ))}
              </div>
            </div>
            <button
              onClick={handleSkip}
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Skip
            </button>
          </div>
          <DialogTitle className="text-xl">{step.title}</DialogTitle>
          <DialogDescription className="text-base">
            {step.description}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <ul className="space-y-3">
            {step.items.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <div className="mt-0.5">
                  <Check className="w-4 h-4 text-green-500" />
                </div>
                <span className="text-sm">{item}</span>
              </li>
            ))}
          </ul>

          {/* Integration preview */}
          <div className="flex items-center justify-center gap-2 py-4">
            {[
              { name: "Clerk", color: "bg-purple-500/20 text-purple-600 border-purple-500/30" },
              { name: "Neon", color: "bg-green-500/20 text-green-600 border-green-500/30" },
              { name: "Stripe", color: "bg-blue-500/20 text-blue-600 border-blue-500/30" },
              { name: "Resend", color: "bg-orange-500/20 text-orange-600 border-orange-500/30" },
              { name: "PostHog", color: "bg-yellow-500/20 text-yellow-600 border-yellow-500/30" },
            ].map((item) => (
              <div
                key={item.name}
                className={`px-2 py-1 rounded-full text-xs border ${item.color}`}
              >
                {item.name}
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={handleSkip}
            className="flex-1"
          >
            Maybe later
          </Button>
          <Button
            onClick={handleNext}
            className="flex-1 gap-2"
          >
            {isLastStep ? (
              <>
                Get Started
                <Check className="w-4 h-4" />
              </>
            ) : (
              <>
                Next
                <ChevronRight className="w-4 h-4" />
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

/**
 * Hook to manage onboarding state
 */
export function useOnboarding() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    // Check if user has completed onboarding
    const completed = localStorage.getItem("onboarding-complete")
    if (!completed) {
      // Small delay to avoid showing onboarding immediately on page load
      const timer = setTimeout(() => setIsOpen(true), 1000)
      return () => clearTimeout(timer)
    }
  }, [])

  return {
    isOpen,
    closeOnboarding: () => setIsOpen(false),
    resetOnboarding: () => localStorage.removeItem("onboarding-complete"),
  }
}
