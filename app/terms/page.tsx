import Link from "next/link";

export const metadata = {
  title: "Terms of Service | ShipDeck",
  description: "Terms of Service for ShipDeck SaaS boilerplate.",
};

export default function TermsPage() {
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
        <h1 className="text-4xl font-bold mb-2">Terms of Service</h1>
        <p className="text-muted-foreground mb-12">Last updated: February 10, 2026</p>

        <div className="prose prose-invert max-w-none space-y-8">
          {/* 1. Acceptance of Terms */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">1. Acceptance of Terms</h2>
            <p className="text-muted-foreground leading-relaxed">
              By accessing or using ShipDeck (the &quot;Service&quot;), operated by [Your Company Name]
              (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;), you agree to be bound by these Terms of Service
              (&quot;Terms&quot;). If you do not agree to these Terms, you may not access or use the Service.
              Your continued use of the Service following the posting of any changes constitutes
              acceptance of those changes.
            </p>
          </section>

          {/* 2. Account Terms */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">2. Account Terms</h2>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>You must be at least 18 years old or the age of majority in your jurisdiction to use this Service.</li>
              <li>You must provide accurate, complete, and current information during registration.</li>
              <li>You are responsible for maintaining the security of your account credentials.</li>
              <li>You are responsible for all activity that occurs under your account.</li>
              <li>You must notify us immediately of any unauthorized use of your account.</li>
              <li>One person or legal entity may not maintain more than one free account.</li>
            </ul>
          </section>

          {/* 3. Payment Terms */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">3. Payment Terms</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Certain features of the Service require a one-time payment. By purchasing a license,
              you agree to the following:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>All payments are processed securely through Stripe. We do not store your payment card details.</li>
              <li>Prices are listed in USD and are subject to change with prior notice.</li>
              <li>All sales are final unless otherwise stated in our refund policy.</li>
              <li>We offer a 30-day money-back guarantee for purchases made directly through the Service.</li>
              <li>You are responsible for any applicable taxes associated with your purchase.</li>
            </ul>
          </section>

          {/* 4. Intellectual Property */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">4. Intellectual Property</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Upon purchasing a valid license, you are granted a non-exclusive, non-transferable
              right to use the ShipDeck source code for your own projects, subject to the following:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>You may use the code in unlimited personal and commercial projects (Pro and Enterprise plans).</li>
              <li>You may not redistribute, resell, or sublicense the original source code or any substantially similar derivative.</li>
              <li>You may not share your license credentials with others outside your organization.</li>
              <li>All trademarks, logos, and brand elements of ShipDeck remain our exclusive property.</li>
              <li>Open-source components included in the Service retain their respective licenses.</li>
            </ul>
          </section>

          {/* 5. Prohibited Use */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">5. Prohibited Use</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              You agree not to use the Service for any of the following purposes:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Violating any applicable local, state, national, or international law or regulation.</li>
              <li>Distributing malware, viruses, or any other harmful software.</li>
              <li>Attempting to gain unauthorized access to other systems or networks.</li>
              <li>Reselling, redistributing, or sublicensing the source code as a competing boilerplate or template product.</li>
              <li>Scraping, data mining, or using automated means to access the Service beyond normal use.</li>
              <li>Harassing, threatening, or intimidating other users of the Service.</li>
              <li>Impersonating any person or entity, or misrepresenting your affiliation.</li>
            </ul>
          </section>

          {/* 6. Termination */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">6. Termination</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We reserve the right to suspend or terminate your account and access to the Service at
              our sole discretion, without notice, for conduct that we determine violates these Terms
              or is harmful to other users, us, or third parties, or for any other reason.
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>You may terminate your account at any time by contacting us.</li>
              <li>Upon termination, your right to access the Service ceases immediately.</li>
              <li>Sections relating to intellectual property, limitation of liability, and governing law survive termination.</li>
              <li>We are not liable to you or any third party for any termination of your access to the Service.</li>
            </ul>
          </section>

          {/* 7. Limitation of Liability */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">7. Limitation of Liability</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              To the maximum extent permitted by applicable law:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>
                The Service is provided &quot;as is&quot; and &quot;as available&quot; without warranties of any kind,
                whether express or implied, including but not limited to implied warranties of
                merchantability, fitness for a particular purpose, and non-infringement.
              </li>
              <li>
                In no event shall [Your Company Name] be liable for any indirect, incidental,
                special, consequential, or punitive damages, including but not limited to loss of
                profits, data, or goodwill, arising out of or in connection with your use of the Service.
              </li>
              <li>
                Our total liability for any claim arising out of or related to these Terms or the
                Service shall not exceed the amount you paid us in the twelve (12) months preceding
                the claim.
              </li>
            </ul>
          </section>

          {/* 8. Disclaimer of Warranties */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">8. Disclaimer of Warranties</h2>
            <p className="text-muted-foreground leading-relaxed">
              We do not guarantee that the Service will be uninterrupted, secure, or error-free.
              You acknowledge that you use the Service at your own risk. We do not warrant that the
              results obtained from the use of the Service will be accurate or reliable. No advice or
              information, whether oral or written, obtained from us or through the Service shall
              create any warranty not expressly stated in these Terms.
            </p>
          </section>

          {/* 9. Governing Law */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">9. Governing Law</h2>
            <p className="text-muted-foreground leading-relaxed">
              These Terms shall be governed by and construed in accordance with the laws of the
              jurisdiction in which [Your Company Name] is established, without regard to its
              conflict of law provisions. Any disputes arising from these Terms or the Service shall
              be resolved exclusively in the courts of that jurisdiction. You consent to the personal
              jurisdiction of such courts and waive any objections based on venue or inconvenient forum.
            </p>
          </section>

          {/* 10. Changes to Terms */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">10. Changes to Terms</h2>
            <p className="text-muted-foreground leading-relaxed">
              We reserve the right to modify these Terms at any time. When we do, we will update the
              &quot;Last updated&quot; date at the top of this page. We encourage you to review these Terms
              periodically. Your continued use of the Service after any changes constitutes your
              acceptance of the new Terms. If you do not agree with the modified Terms, you should
              discontinue use of the Service.
            </p>
          </section>

          {/* 11. Contact Information */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">11. Contact Information</h2>
            <p className="text-muted-foreground leading-relaxed">
              If you have any questions about these Terms of Service, please contact us at:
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
