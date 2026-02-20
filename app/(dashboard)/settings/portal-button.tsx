"use client"

import { Button } from "@/components/ui/button"
import { CreditCard } from "lucide-react"
import { useState } from "react"

interface PortalButtonProps {
  userEmail: string
}

export default function PortalButton({ userEmail }: PortalButtonProps) {
  const [isLoading, setIsLoading] = useState(false)

  const handlePortal = async () => {
    setIsLoading(true)
    try {
      const response = await fetch("/api/portal", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-user-email": userEmail,
        },
      })

      const data = await response.json()

      if (data.url) {
        window.location.href = data.url
      } else {
        console.error("No URL returned from portal API")
        setIsLoading(false)
      }
    } catch (error) {
      console.error("Failed to open portal:", error)
      setIsLoading(false)
    }
  }

  return (
    <Button
      variant="outline"
      onClick={handlePortal}
      disabled={isLoading}
      className="gap-2"
    >
      <CreditCard className="w-4 h-4" />
      {isLoading ? "Opening..." : "Manage Subscription"}
    </Button>
  )
}
