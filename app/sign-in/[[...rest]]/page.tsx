import { SignIn } from "@clerk/nextjs"

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <SignIn forceRedirectUrl={process.env.NEXT_PUBLIC_AFTER_SIGN_IN_URL || "/dashboard"} />
    </div>
  )
}
