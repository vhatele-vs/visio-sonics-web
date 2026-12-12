import type { Metadata } from "next";
import Link from "next/link";
import { Container, Heading, Section } from "@/components/layout";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Notice",
  description:
    "How Visio Sonics handles personal information shared through our website and project enquiry form.",
  path: "/privacy",
});

const updated = "1 December 2026";

export default function PrivacyPage() {
  return (
    <>
      <Section spacing="editorial">
        <Container size="narrow">
          <Heading as="h1" eyebrow="YOUR INFORMATION" title="Privacy, handled with care." description="This notice explains how Visio Sonics uses information you choose to share with us." align="left" />
          <p className="mt-8 text-xs uppercase tracking-[0.2em] text-muted">Last updated {updated}</p>
        </Container>
      </Section>

      <Section spacing="compact">
        <Container size="narrow">
          <div className="space-y-12 border-t border-white/10 pt-10 text-base leading-8 text-muted">
            <section>
              <h2 className="font-display text-2xl text-white">Who is responsible</h2>
              <p className="mt-4">Visio Sonics is responsible for personal information collected through this website. For privacy enquiries, contact <a className="text-white underline underline-offset-4" href="mailto:hello@visiosonics.co.za">hello@visiosonics.co.za</a> or call <a className="text-white underline underline-offset-4" href="tel:+27870853448">+27 87 085 3448</a>.</p>
            </section>
            <section>
              <h2 className="font-display text-2xl text-white">Information we collect</h2>
              <p className="mt-4">When you submit a project enquiry, we collect the details you provide, such as your name, email address, optional telephone number, project type, location, anticipated timeline, and project description. Please do not include sensitive personal information unless it is necessary for us to respond.</p>
            </section>
            <section>
              <h2 className="font-display text-2xl text-white">Why and how we use it</h2>
              <p className="mt-4">We use enquiry information to understand your brief, contact you about the project, and keep a record of the conversation. Enquiry submissions are processed through our secure client management platform. Information is shared with service providers only as needed to operate our enquiry process, subject to appropriate safeguards and applicable law. We do not use the enquiry form as consent to unrelated marketing.</p>
            </section>
            <section>
              <h2 className="font-display text-2xl text-white">Retention and safeguards</h2>
              <p className="mt-4">We retain enquiry information only for as long as reasonably required for the purpose it was collected, our relationship with you, and applicable legal obligations. We use reasonable technical and organisational safeguards, but no internet transmission or storage system can be guaranteed completely secure.</p>
            </section>
            <section>
              <h2 className="font-display text-2xl text-white">Your choices and rights</h2>
              <p className="mt-4">Subject to applicable law, you may ask to access or correct your personal information, object to or request limitation of certain processing, or raise a complaint with the Information Regulator of South Africa. Contact us using the details above and we will respond in accordance with applicable requirements. Where processing is based on consent, you may withdraw that consent; withdrawal does not affect processing already carried out lawfully.</p>
            </section>
            <section>
              <h2 className="font-display text-2xl text-white">Cookies and third parties</h2>
              <p className="mt-4">We use essential technologies required to operate the site. With your consent, we also use our secure analytics cookies to understand which pages are visited, how long visitors spend, and - when an enquiry is submitted - to connect that activity to the contact record in our secure client management platform. This helps us understand client interest and improve the site; it is not used to build advertising profiles.</p>
              <p className="mt-4">When configured, we use Sentry for operational error monitoring to diagnose site failures. It receives technical error details; session replay and performance tracing are not enabled.</p>
              <p className="mt-4">You can accept or decline analytics in the cookie banner and change your choice at any time through <strong className="font-medium text-white">Cookie preferences</strong> in the footer. Declining does not affect the enquiry form. Our analytics, error-monitoring, and client-management providers process data under their own terms and privacy documentation. Social links open external platforms such as LinkedIn, Instagram or Facebook; any interaction there is handled by that platform under its own terms.</p>
            </section>
            <p className="text-sm"><Link href="/contact" className="text-white underline underline-offset-4">Return to the project enquiry</Link></p>
          </div>
        </Container>
      </Section>
    </>
  );
}
