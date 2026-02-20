"use client"

import { useEffect, useState } from "react"
import { toast } from "sonner"

interface Preferences {
  emailNotifications: boolean
  productUpdates: boolean
  marketingEmails: boolean
}

const defaultPrefs: Preferences = {
  emailNotifications: true,
  productUpdates: true,
  marketingEmails: false,
}

function Toggle({ checked, onChange, disabled }: { checked: boolean; onChange: () => void; disabled?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-muted-foreground">{checked ? "On" : "Off"}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={onChange}
        className={`w-11 h-6 rounded-full relative cursor-pointer transition-colors disabled:opacity-50 ${
          checked ? "bg-primary" : "bg-muted"
        }`}
      >
        <div
          className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
            checked ? "right-1" : "left-1"
          }`}
        />
      </button>
    </div>
  )
}

export function SettingsToggles() {
  const [prefs, setPrefs] = useState<Preferences>(defaultPrefs)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetch("/api/user/preferences")
      .then((res) => res.json())
      .then((data) => {
        setPrefs({
          emailNotifications: data.emailNotifications ?? true,
          productUpdates: data.productUpdates ?? true,
          marketingEmails: data.marketingEmails ?? false,
        })
      })
      .catch(() => {
        // Use defaults on error
      })
      .finally(() => setLoading(false))
  }, [])

  const updatePref = async (key: keyof Preferences) => {
    const newPrefs = { ...prefs, [key]: !prefs[key] }
    setPrefs(newPrefs)
    setSaving(true)

    try {
      const res = await fetch("/api/user/preferences", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newPrefs),
      })

      if (!res.ok) throw new Error("Failed to save")
      toast.success("Preferences saved")
    } catch {
      setPrefs(prefs) // Revert on error
      toast.error("Failed to save preferences")
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center justify-between p-3 border rounded-lg">
            <div className="space-y-2">
              <div className="h-4 w-32 bg-muted animate-pulse rounded" />
              <div className="h-3 w-48 bg-muted animate-pulse rounded" />
            </div>
            <div className="h-6 w-11 bg-muted animate-pulse rounded-full" />
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between p-3 border rounded-lg">
        <div>
          <p className="font-medium">Email Notifications</p>
          <p className="text-sm text-muted-foreground">Receive important updates via email</p>
        </div>
        <Toggle checked={prefs.emailNotifications} onChange={() => updatePref("emailNotifications")} disabled={saving} />
      </div>
      <div className="flex items-center justify-between p-3 border rounded-lg">
        <div>
          <p className="font-medium">Product Updates</p>
          <p className="text-sm text-muted-foreground">New features and improvements</p>
        </div>
        <Toggle checked={prefs.productUpdates} onChange={() => updatePref("productUpdates")} disabled={saving} />
      </div>
      <div className="flex items-center justify-between p-3 border rounded-lg">
        <div>
          <p className="font-medium">Marketing Emails</p>
          <p className="text-sm text-muted-foreground">Special offers and promotions</p>
        </div>
        <Toggle checked={prefs.marketingEmails} onChange={() => updatePref("marketingEmails")} disabled={saving} />
      </div>
    </div>
  )
}
