import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { BASE_URL, business } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy | Obsidian Shield",
  description:
    "Privacy Policy for Obsidian Shield — how we collect, use, and protect information submitted through our website.",
  alternates: { canonical: `${BASE_URL}/privacy` },
  openGraph: {
    title: "Privacy Policy | Obsidian Shield",
    description:
      "How Obsidian Shield collects, uses, and protects information submitted through our website.",
    url: `${BASE_URL}/privacy`,
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630 }],
  },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        title="Privacy Policy"
        subtitle="How we collect, use, and protect your information."
        crumbs={[
          { name: "Home", url: `${BASE_URL}/` },
          { name: "Privacy Policy", url: `${BASE_URL}/privacy` },
        ]}
      />

      <Section id="privacy" className="bg-obsidian-surface">
        <div className="max-w-3xl space-y-10 text-chrome-dim leading-relaxed text-base">

          <p className="text-sm text-chrome-dim/60">Last updated: June 20, 2026</p>

          {/* ── INTRODUCTION ──────────────────────────────────────── */}
          <div className="space-y-4">
            <h2 className="chrome-heading text-2xl md:text-3xl">Introduction</h2>
            <p>
              Obsidian Shield (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) operates{" "}
              <strong className="text-chrome">obsidianshield.com</strong> (the
              &ldquo;Site&rdquo;). This Privacy Policy explains what information we
              collect when you visit or use the Site, how we use that information, and
              the third-party services involved in operating the Site.
            </p>
            <p>
              By using the Site you agree to the practices described in this policy.
              If you do not agree, please do not use the Site.
            </p>
          </div>

          {/* ── INFORMATION WE COLLECT ────────────────────────────── */}
          <div className="space-y-4">
            <h2 className="chrome-heading text-2xl md:text-3xl">Information We Collect</h2>

            <h3 className="text-chrome font-display font-bold text-lg">
              Information you provide directly
            </h3>
            <p>
              When you submit a contact or inquiry form on the Site, we collect the
              following information:
            </p>
            <ul className="list-disc list-inside space-y-1 pl-2">
              <li>Full name</li>
              <li>Email address</li>
              <li>Company or shop name</li>
              <li>Phone number</li>
              <li>Message or inquiry text</li>
            </ul>
            <p>
              We collect this information solely to respond to your inquiry or process
              your request. We do not use it for any other purpose without your
              consent.
            </p>

            <h3 className="text-chrome font-display font-bold text-lg mt-6">
              Information collected automatically
            </h3>
            <p>
              When you visit the Site, our hosting infrastructure may automatically
              log standard technical data, including your IP address, browser type,
              operating system, referring URL, pages viewed, and timestamps. This
              information is used for server operation and security monitoring only.
            </p>
          </div>

          {/* ── THIRD-PARTY SERVICES ──────────────────────────────── */}
          <div className="space-y-4">
            <h2 className="chrome-heading text-2xl md:text-3xl">Third-Party Services</h2>
            <p>
              The Site uses the following third-party services. Each service may
              process data in accordance with its own privacy policy:
            </p>

            <div className="space-y-6">
              <div className="bg-obsidian-elevated rounded-lg p-6 border border-white/5">
                <h3 className="text-chrome font-display font-bold text-base mb-2">
                  Resend (email delivery)
                </h3>
                <p>
                  Form submissions are delivered to us via{" "}
                  <strong className="text-chrome">Resend</strong> (resend.com), a
                  transactional email service. When you submit a contact form, your
                  submission data is transmitted to Resend for delivery to our inbox.
                  Resend does not use your data for marketing or advertising.{" "}
                  <a
                    href="https://resend.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-violet hover:underline"
                  >
                    Resend Privacy Policy
                  </a>
                </p>
              </div>

              <div className="bg-obsidian-elevated rounded-lg p-6 border border-white/5">
                <h3 className="text-chrome font-display font-bold text-base mb-2">
                  Stripe (future payments)
                </h3>
                <p>
                  Future features of the Site — including dealer account onboarding,
                  Obsidian University course purchases, and product orders — will
                  process payments through{" "}
                  <strong className="text-chrome">Stripe</strong> (stripe.com). Stripe
                  handles all payment card data directly; Obsidian Shield does not
                  store card numbers or sensitive payment information on our servers.{" "}
                  <a
                    href="https://stripe.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-violet hover:underline"
                  >
                    Stripe Privacy Policy
                  </a>
                </p>
              </div>

              <div className="bg-obsidian-elevated rounded-lg p-6 border border-white/5">
                <h3 className="text-chrome font-display font-bold text-base mb-2">
                  Supabase (future dealer accounts)
                </h3>
                <p>
                  Future dealer portal functionality will be powered by{" "}
                  <strong className="text-chrome">Supabase</strong> (supabase.com), a
                  cloud database and authentication platform. Dealer account data
                  (name, email, business information) will be stored in Supabase
                  infrastructure when this feature is active.{" "}
                  <a
                    href="https://supabase.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-violet hover:underline"
                  >
                    Supabase Privacy Policy
                  </a>
                </p>
              </div>

              <div className="bg-obsidian-elevated rounded-lg p-6 border border-white/5">
                <h3 className="text-chrome font-display font-bold text-base mb-2">
                  Vercel (hosting)
                </h3>
                <p>
                  The Site is hosted on{" "}
                  <strong className="text-chrome">Vercel</strong> (vercel.com).
                  Vercel&apos;s infrastructure processes all web traffic and may log
                  request data for performance and security purposes.{" "}
                  <a
                    href="https://vercel.com/legal/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-violet hover:underline"
                  >
                    Vercel Privacy Policy
                  </a>
                </p>
              </div>

              <div className="bg-obsidian-elevated rounded-lg p-6 border border-white/5">
                <h3 className="text-chrome font-display font-bold text-base mb-2">
                  Google Fonts
                </h3>
                <p>
                  The Site loads fonts from{" "}
                  <strong className="text-chrome">Google Fonts</strong>. Google Fonts
                  requests may log your IP address when fonts are served. Obsidian
                  Shield has no control over this data. Where possible, fonts are
                  self-hosted at build time via Next.js font optimization to limit
                  these requests.{" "}
                  <a
                    href="https://policies.google.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-violet hover:underline"
                  >
                    Google Privacy Policy
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* ── COOKIES & TRACKING ────────────────────────────────── */}
          <div className="space-y-4">
            <h2 className="chrome-heading text-2xl md:text-3xl">Cookies and Tracking</h2>
            <p>
              The Site does not currently use first-party cookies for analytics or
              advertising. Our hosting provider (Vercel) may set technical cookies
              necessary for site delivery. We do not run third-party ad tracking,
              retargeting pixels, or behavioral analytics on this Site.
            </p>
            <p>
              If we introduce analytics or tracking tools in the future, this policy
              will be updated to reflect that change.
            </p>
          </div>

          {/* ── HOW WE USE YOUR INFORMATION ───────────────────────── */}
          <div className="space-y-4">
            <h2 className="chrome-heading text-2xl md:text-3xl">
              How We Use Your Information
            </h2>
            <p>We use the information we collect to:</p>
            <ul className="list-disc list-inside space-y-1 pl-2">
              <li>Respond to inquiries submitted through the contact form</li>
              <li>Process dealer account applications and onboarding</li>
              <li>Deliver products or services you have purchased or requested</li>
              <li>Maintain and improve Site performance and security</li>
            </ul>
            <p>
              We do not sell, rent, or share your personal information with third
              parties for marketing purposes. Information is shared with third-party
              service providers (listed above) only as necessary to deliver the
              services described in this policy.
            </p>
          </div>

          {/* ── DATA RETENTION ────────────────────────────────────── */}
          <div className="space-y-4">
            <h2 className="chrome-heading text-2xl md:text-3xl">Data Retention</h2>
            <p>
              Contact form submissions are retained in email for as long as necessary
              to respond to and track your inquiry. If you request deletion of your
              information, contact us at the address below and we will remove it from
              any systems under our direct control. Note that third-party providers
              (Resend, Vercel) maintain their own retention policies.
            </p>
          </div>

          {/* ── YOUR RIGHTS ───────────────────────────────────────── */}
          <div className="space-y-4">
            <h2 className="chrome-heading text-2xl md:text-3xl">Your Rights</h2>
            <p>
              You have the right to request access to, correction of, or deletion of
              personal information we hold about you. To exercise these rights, contact
              us using the information below. We will respond within a reasonable time.
            </p>
          </div>

          {/* ── CHANGES TO THIS POLICY ────────────────────────────── */}
          <div className="space-y-4">
            <h2 className="chrome-heading text-2xl md:text-3xl">Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. When we do, the
              &ldquo;Last updated&rdquo; date at the top of the page will reflect the
              revision date. Continued use of the Site after any update constitutes
              your acceptance of the revised policy.
            </p>
          </div>

          {/* ── CONTACT ───────────────────────────────────────────── */}
          <div className="space-y-4 bg-obsidian-elevated rounded-xl p-8 border border-violet/20">
            <h2 className="chrome-heading text-2xl md:text-3xl">Contact Us</h2>
            <p>
              For privacy questions, data requests, or concerns about this policy,
              contact us at:
            </p>
            <address className="not-italic space-y-1 text-chrome">
              <p>
                <strong>{business.name}</strong>
              </p>
              <p>{business.city}, {business.state}</p>
              <p>
                Phone:{" "}
                <a
                  href={`tel:${business.phoneRaw}`}
                  className="text-violet hover:underline"
                >
                  {business.phoneDisplay}
                </a>
              </p>
              <p>
                Email:{" "}
                <a
                  href={`mailto:${business.email}`}
                  className="text-violet hover:underline"
                >
                  {business.email}
                </a>
              </p>
            </address>
          </div>

          {/* ── BACK LINK ─────────────────────────────────────────── */}
          <div>
            <Link href="/" className="text-violet hover:underline text-sm">
              &larr; Back to Home
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
