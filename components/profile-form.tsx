"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { FileUpload } from "@/components/file-upload"
import { Loader2 } from "lucide-react"

interface ProfileFormProps {
  initialName: string
  initialEmail: string
  initialAvatarUrl?: string | null
  initialBio?: string | null
}

export function ProfileForm({
  initialName,
  initialEmail,
  initialAvatarUrl,
  initialBio,
}: ProfileFormProps) {
  const [name, setName] = useState(initialName)
  const [avatarUrl, setAvatarUrl] = useState(initialAvatarUrl || "")
  const [bio, setBio] = useState(initialBio || "")
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setMessage(null)

    try {
      const res = await fetch("/api/user/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, avatarUrl, bio }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || "Failed to update profile")
      }

      setMessage({ type: "success", text: "Profile updated successfully!" })
    } catch (err) {
      setMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to update profile",
      })
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Avatar Upload */}
      <div>
        <label className="text-sm text-muted-foreground block mb-2">Avatar</label>
        <div className="flex items-center gap-4">
          {avatarUrl && (
            <img
              src={avatarUrl}
              alt="Avatar"
              className="w-16 h-16 rounded-full object-cover border"
            />
          )}
          <div className="flex-1">
            <FileUpload
              onUpload={(url) => setAvatarUrl(url)}
              type="image"
            />
          </div>
        </div>
      </div>

      {/* Name */}
      <div>
        <label className="text-sm text-muted-foreground block mb-2">Display Name</label>
        <Input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
        />
      </div>

      {/* Email (read-only, managed by Clerk) */}
      <div>
        <label className="text-sm text-muted-foreground block mb-2">Email</label>
        <Input
          type="email"
          value={initialEmail}
          disabled
          className="bg-muted/50"
        />
        <p className="text-xs text-muted-foreground mt-1">
          Managed by Clerk. Visit Clerk to change your email.
        </p>
      </div>

      {/* Bio */}
      <div>
        <label className="text-sm text-muted-foreground block mb-2">Bio</label>
        <textarea
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          placeholder="Tell us about yourself..."
          className="w-full min-h-[80px] px-3 py-2 border rounded-md bg-background resize-y"
        />
      </div>

      {/* Message */}
      {message && (
        <p
          className={`text-sm ${
            message.type === "success" ? "text-green-600" : "text-destructive"
          }`}
        >
          {message.text}
        </p>
      )}

      <Button type="submit" disabled={saving} variant="default">
        {saving ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Saving...
          </>
        ) : (
          "Save Changes"
        )}
      </Button>
    </form>
  )
}
