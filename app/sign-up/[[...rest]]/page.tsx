import { SignUp } from "@clerk/nextjs"

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <SignUp forceRedirectUrl={process.env.NEXT_PUBLIC_AFTER_SIGN_UP_URL || "/dashboard"} />
    </div>
  )
}
