"use client"

import { Button } from "@/components/ui/button"
import { useState } from "react"
import { ArrowRight } from "lucide-react"

interface CheckoutButtonProps {
  className?: string
  children?: React.ReactNode
  size?: "default" | "sm" | "lg" | "icon"
  variant?: "default" | "outline" | "ghost" | "link" | "cta"
}

export function CheckoutButton({
  className,
  children,
  size = "lg",
  variant = "default",
}: CheckoutButtonProps) {
  const [isLoading, setIsLoading] = useState(false)

  const handleCheckout = async () => {
    setIsLoading(true)
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      })
      const data = await response.json()
      if (data.url) {
        window.location.href = data.url
      } else {
        console.error("Checkout error:", data.error)
        setIsLoading(false)
      }
    } catch (error) {
      console.error("Checkout error:", error)
      setIsLoading(false)
    }
  }

  return (
    <Button
      className={className}
      size={size}
      variant={variant}
      onClick={handleCheckout}
      disabled={isLoading}
    >
      {isLoading ? (
        "Redirecting to checkout..."
      ) : (
        children || (
          <>
            Get ShipDeck — $99
            <ArrowRight className="w-4 h-4 ml-2" />
          </>
        )
      )}
    </Button>
  )
}
