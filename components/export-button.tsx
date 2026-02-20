"use client"

import { useState } from "react"
import { Button } from "./ui/button"
import { Download, Loader2 } from "lucide-react"
import { toast } from "sonner"

interface ExportButtonProps {
  dataType: "users" | "purchases" | "my-data" | "my-purchases"
  filename?: string
  variant?: "default" | "outline" | "ghost" | "destructive"
  size?: "default" | "sm" | "lg" | "icon"
  className?: string
  adminOnly?: boolean
}

/**
 * Export Button Component
 *
 * Triggers a CSV export of the specified data type.
 * - "users" - All users (admin only)
 * - "purchases" - All purchases (admin only)
 * - "my-data" - Current user's profile data
 * - "my-purchases" - Current user's purchase history
 */
export function ExportButton({
  dataType,
  filename,
  variant = "outline",
  size = "default",
  className = "",
  adminOnly = false,
}: ExportButtonProps) {
  const [exporting, setExporting] = useState(false)

  const handleExport = async () => {
    setExporting(true)

    try {
      const response = await fetch(`/api/export?data=${dataType}`)

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || "Export failed")
      }

      // Get the filename from Content-Disposition header or use default
      const contentDisposition = response.headers.get("Content-Disposition")
      let exportFilename = filename

      if (contentDisposition) {
        const match = contentDisposition.match(/filename="(.+)"/)
        if (match?.[1]) {
          exportFilename = match[1]
        }
      }

      // Download the CSV
      const blob = await response.blob()
      const url = URL.createObjectURL(blob)
      const link = document.createElement("a")
      link.href = url
      link.download = exportFilename || `export-${dataType}-${Date.now()}.csv`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)

      toast.success("Export completed successfully")
    } catch (error) {
      console.error("Export error:", error)
      toast.error(error instanceof Error ? error.message : "Export failed")
    } finally {
      setExporting(false)
    }
  }

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleExport}
      disabled={exporting}
      className={className}
    >
      {exporting ? (
        <>
          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          Exporting...
        </>
      ) : (
        <>
          <Download className="w-4 h-4 mr-2" />
          Export {dataType === "my-data" || dataType === "my-purchases" ? "My Data" : dataType}
        </>
      )}
    </Button>
  )
}
