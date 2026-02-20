import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// Define public routes (no authentication required)
const isPublicRoute = createRouteMatcher([
  "/sign-in(.*)",
  "/sign-up(.*)",
  "/api/webhooks(.*)",
]);

// Define protected routes (require authentication)
const isProtectedRoute = createRouteMatcher([
  "/dashboard(.*)",
  "/settings(.*)",
  "/billing(.*)",
]);

// Define admin routes (require authentication + admin role)
const isAdminRoute = createRouteMatcher([
  "/admin(.*)",
]);

export default clerkMiddleware(async (auth, request) => {
  // Skip protection for public routes
  if (isPublicRoute(request)) {
    return NextResponse.next();
  }

  // Protect routes - redirect to sign-in if not authenticated
  if (isProtectedRoute(request)) {
    await auth.protect();
  }

  // Admin routes - check role after authentication
  if (isAdminRoute(request)) {
    await auth.protect();

    // Check if user is admin
    const { userId } = await auth();
    if (userId) {
      const { isAdminByClerkId } = await import("@/lib/auth");
      const hasAdminRole = await isAdminByClerkId(userId);

      if (!hasAdminRole) {
        return NextResponse.redirect(new URL("/dashboard", request.url));
      }
    }
  }
});

export const config = {
  matcher: [
    // Skip _next/static, _next/image, favicon.ico, and static files
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
