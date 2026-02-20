"use client"

import { useState } from "react"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Loader2 } from "lucide-react"

interface FileUploadProps {
  onUpload: (url: string) => void
  type?: "image" | "document"
  className?: string
}

export function FileUpload({
  onUpload,
  type = "image",
  className = "",
}: FileUploadProps) {
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    setError(null)

    const formData = new FormData()
    formData.append("file", file)

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      })

      if (!res.ok) {
        const errorData = await res.json()
        throw new Error(errorData.error || "Upload failed")
      }

      const { url } = await res.json()
      onUpload(url)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed")
    } finally {
      setUploading(false)
    }
  }

  const accept = type === "image"
    ? "image/jpeg,image/jpg,image/png,image/gif,image/webp"
    : "*"

  return (
    <div className={className}>
      <Input
        type="file"
        accept={accept}
        onChange={handleUpload}
        disabled={uploading}
        className="cursor-pointer"
      />
      {error && (
        <p className="text-sm text-destructive mt-2">{error}</p>
      )}
      {uploading && (
        <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
          <Loader2 className="w-4 h-4 animate-spin" />
          Uploading...
        </div>
      )}
    </div>
  )
}
