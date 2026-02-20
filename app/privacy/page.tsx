import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | ShipDeck",
  description: "Privacy Policy for ShipDeck SaaS boilerplate.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="py-6 border-b">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold">ShipDeck</Link>
          <Link href="/sign-in" className="px-4 py-2 hover:bg-muted rounded-lg transition-colors">
            Sign In
          </Link>
        </div>
      </header>

      {/* Content */}
      <article className="container mx-auto px-4 py-16 max-w-3xl">
        <h1 className="text-4xl font-bold mb-2">Privacy Policy</h1>
        <p className="text-muted-foreground mb-12">Last updated: February 10, 2026</p>

        <div className="prose prose-invert max-w-none space-y-8">
          {/* Introduction */}
          <section>
            <p className="text-muted-foreground leading-relaxed">
              [Your Company Name] (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) operates ShipDeck (the &quot;Service&quot;).
              This Privacy Policy explains how we collect, use, disclose, and safeguard your
              information when you use our Service. Please read this policy carefully. By using the
              Service, you consent to the practices described in this Privacy Policy.
            </p>
          </section>

          {/* 1. Information We Collect */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">1. Information We Collect</h2>

            <h3 className="text-lg font-medium mb-3 mt-6">Personal Information</h3>
            <p className="text-muted-foreground leading-relaxed mb-3">
              When you create an account or make a purchase, we may collect the following:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Name and email address (provided during authentication)</li>
              <li>Profile picture (if provided through your authentication provider)</li>
              <li>Billing information (processed securely by Stripe; we do not store card details)</li>
              <li>Account preferences and settings</li>
            </ul>

            <h3 className="text-lg font-medium mb-3 mt-6">Automatically Collected Information</h3>
            <p className="text-muted-foreground leading-relaxed mb-3">
              When you access the Service, we may automatically collect:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Device information (browser type, operating system)</li>
              <li>IP address and approximate geolocation</li>
              <li>Pages visited and actions taken within the Service</li>
              <li>Referring URLs and navigation paths</li>
              <li>Timestamps and session duration</li>
            </ul>

            <h3 className="text-lg font-medium mb-3 mt-6">Information from Third-Party Services</h3>
            <p className="text-muted-foreground leading-relaxed">
              If you authenticate using a third-party provider (such as Google or GitHub via Clerk),
              we may receive basic profile information from that provider, including your name, email
              address, and profile image.
            </p>
          </section>

          {/* 2. How We Use Your Information */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">2. How We Use Your Information</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We use the information we collect for the following purposes:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>To create and manage your account</li>
              <li>To process payments and deliver purchased products</li>
              <li>To provide customer support and respond to inquiries</li>
              <li>To send transactional emails (purchase confirmations, account notifications)</li>
              <li>To analyze usage patterns and improve the Service</li>
              <li>To detect and prevent fraud, abuse, or security incidents</li>
              <li>To comply with legal obligations</li>
            </ul>
          </section>

          {/* 3. Third-Party Services */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">3. Third-Party Services</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We use the following third-party services to operate ShipDeck. Each service has its own
              privacy policy governing how it handles your data:
            </p>

            <div className="space-y-4">
              <div className="p-4 bg-muted/30 rounded-lg">
                <h4 className="font-medium text-foreground mb-1">Clerk (Authentication)</h4>
                <p className="text-sm text-muted-foreground">
                  Handles user authentication, session management, and social login integrations.
                  Clerk processes your email, name, and profile picture.
                  <br />
                  <a href="https://clerk.com/privacy" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">
                    Clerk Privacy Policy
                  </a>
                </p>
              </div>

              <div className="p-4 bg-muted/30 rounded-lg">
                <h4 className="font-medium text-foreground mb-1">Stripe (Payments)</h4>
                <p className="text-sm text-muted-foreground">
                  Processes all payment transactions securely. Stripe handles your payment card
                  details, billing address, and transaction history. We never store your card
                  information directly.
                  <br />
                  <a href="https://stripe.com/privacy" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">
                    Stripe Privacy Policy
                  </a>
                </p>
              </div>

              <div className="p-4 bg-muted/30 rounded-lg">
                <h4 className="font-medium text-foreground mb-1">PostHog (Analytics)</h4>
                <p className="text-sm text-muted-foreground">
                  Provides product analytics, event tracking, and feature flags. PostHog collects
                  usage data such as pages visited, actions taken, device type, and session
                  information.
                  <br />
                  <a href="https://posthog.com/privacy" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">
                    PostHog Privacy Policy
                  </a>
                </p>
              </div>

              <div className="p-4 bg-muted/30 rounded-lg">
                <h4 className="font-medium text-foreground mb-1">Neon (Database)</h4>
                <p className="text-sm text-muted-foreground">
                  Hosts our PostgreSQL database, which stores your account information, preferences,
                  and purchase history.
                  <br />
                  <a href="https://neon.tech/privacy-policy" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">
                    Neon Privacy Policy
                  </a>
                </p>
              </div>

              <div className="p-4 bg-muted/30 rounded-lg">
                <h4 className="font-medium text-foreground mb-1">Vercel (Hosting)</h4>
                <p className="text-sm text-muted-foreground">
                  Hosts the Service and may collect server logs including IP addresses, request
                  timestamps, and user-agent strings.
                  <br />
                  <a href="https://vercel.com/legal/privacy-policy" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">
                    Vercel Privacy Policy
                  </a>
                </p>
              </div>

              <div className="p-4 bg-muted/30 rounded-lg">
                <h4 className="font-medium text-foreground mb-1">Resend (Email)</h4>
                <p className="text-sm text-muted-foreground">
                  Sends transactional emails on our behalf, such as purchase confirmations and
                  account notifications. Resend processes your email address and name.
                  <br />
                  <a href="https://resend.com/legal/privacy-policy" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">
                    Resend Privacy Policy
                  </a>
                </p>
              </div>
            </div>
          </section>

          {/* 4. Cookies and Tracking */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">4. Cookies and Tracking Technologies</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We use cookies and similar tracking technologies to enhance your experience:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>
                <span className="font-medium text-foreground">Essential Cookies:</span> Required for authentication and
                core functionality (e.g., session management via Clerk).
              </li>
              <li>
                <span className="font-medium text-foreground">Analytics Cookies:</span> Used by PostHog to understand how
                users interact with the Service. These help us improve the product.
              </li>
              <li>
                <span className="font-medium text-foreground">Preference Cookies:</span> Store your settings and
                preferences for a better experience.
              </li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-4">
              You can control cookies through your browser settings. Note that disabling certain
              cookies may affect the functionality of the Service.
            </p>
          </section>

          {/* 5. Data Retention */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">5. Data Retention</h2>
            <p className="text-muted-foreground leading-relaxed">
              We retain your personal information for as long as your account is active or as needed
              to provide the Service. If you close your account, we will delete or anonymize your
              personal data within 30 days, except where we are required to retain it for legal,
              tax, or audit purposes. Payment transaction records may be retained for up to 7 years
              as required by financial regulations.
            </p>
          </section>

          {/* 6. Data Security */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">6. Data Security</h2>
            <p className="text-muted-foreground leading-relaxed">
              We take reasonable measures to protect your personal information, including:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground mt-4">
              <li>Encryption of data in transit (TLS/SSL) and at rest</li>
              <li>Regular security audits and vulnerability assessments</li>
              <li>Access controls limiting who can view personal data</li>
              <li>Secure authentication through Clerk with support for multi-factor authentication</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-4">
              However, no method of transmission over the Internet or electronic storage is 100%
              secure. We cannot guarantee absolute security of your data.
            </p>
          </section>

          {/* 7. Your Rights */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">7. Your Rights</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Depending on your jurisdiction, you may have the following rights regarding your
              personal data:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>
                <span className="font-medium text-foreground">Right of Access:</span> Request a copy of the personal data we
                hold about you.
              </li>
              <li>
                <span className="font-medium text-foreground">Right of Correction:</span> Request correction of inaccurate or
                incomplete data.
              </li>
              <li>
                <span className="font-medium text-foreground">Right of Deletion:</span> Request deletion of your personal data,
                subject to legal retention requirements.
              </li>
              <li>
                <span className="font-medium text-foreground">Right to Data Portability:</span> Request your data in a
                structured, machine-readable format.
              </li>
              <li>
                <span className="font-medium text-foreground">Right to Object:</span> Object to processing of your data for
                certain purposes, such as marketing.
              </li>
              <li>
                <span className="font-medium text-foreground">Right to Restrict Processing:</span> Request that we limit how we
                use your data in certain circumstances.
              </li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-4">
              To exercise any of these rights, please contact us at{" "}
              <a href="mailto:your-email@example.com" className="text-primary hover:underline">[your-email@example.com]</a>.
              We will respond to your request within 30 days.
            </p>
          </section>

          {/* 8. Children's Privacy */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">8. Children&apos;s Privacy</h2>
            <p className="text-muted-foreground leading-relaxed">
              The Service is not directed to individuals under the age of 18. We do not knowingly
              collect personal information from children. If we become aware that we have collected
              personal data from a child without parental consent, we will take steps to delete that
              information promptly. If you believe a child has provided us with personal data, please
              contact us immediately.
            </p>
          </section>

          {/* 9. International Data Transfers */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">9. International Data Transfers</h2>
            <p className="text-muted-foreground leading-relaxed">
              Your information may be transferred to and processed in countries other than your
              country of residence. These countries may have different data protection laws. By using
              the Service, you consent to the transfer of your information to these countries. We
              take appropriate safeguards to ensure your data remains protected in accordance with
              this Privacy Policy.
            </p>
          </section>

          {/* 10. Changes to This Policy */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">10. Changes to This Privacy Policy</h2>
            <p className="text-muted-foreground leading-relaxed">
              We may update this Privacy Policy from time to time. When we do, we will revise the
              &quot;Last updated&quot; date at the top of this page. We encourage you to review this Privacy
              Policy periodically to stay informed about how we protect your information. Your
              continued use of the Service after any changes constitutes your acceptance of the
              updated policy.
            </p>
          </section>

          {/* 11. Contact Information */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">11. Contact Information</h2>
            <p className="text-muted-foreground leading-relaxed">
              If you have any questions about this Privacy Policy or our data practices, please
              contact us at:
            </p>
            <div className="mt-4 p-4 bg-muted/30 rounded-lg text-muted-foreground">
              <p className="font-medium text-foreground">[Your Company Name]</p>
              <p>Email: <a href="mailto:your-email@example.com" className="text-primary hover:underline">[your-email@example.com]</a></p>
            </div>
          </section>
        </div>
      </article>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <div className="flex justify-center gap-4 mb-4">
            <Link href="/terms" className="hover:text-foreground">Terms of Service</Link>
            <span>|</span>
            <Link href="/privacy" className="hover:text-foreground">Privacy Policy</Link>
          </div>
          <p>MIT License -- Built with Next.js 15 + Clerk + Neon + Stripe</p>
        </div>
      </footer>
    </main>
  );
}
