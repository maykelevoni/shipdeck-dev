"use client"

import dynamic from "next/dynamic"
import { Suspense } from "react"

const UserButton = dynamic(
  () => import("@clerk/nextjs").then((mod) => mod.UserButton),
  {
    ssr: false,
    loading: () => <div className="w-8 h-8 rounded-full bg-muted animate-pulse" />,
  }
)

export default function UserButtonClient() {
  return (
    <Suspense fallback={<div className="w-8 h-8 rounded-full bg-muted animate-pulse" />}>
      <UserButton afterSignOutUrl="/" />
    </Suspense>
  )
}
