import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service | Repeatless",
  description:
    "Read the Repeatless terms of service governing use of our website and AI automation consulting services.",
  alternates: { canonical: "/terms-of-service" },
};

export default function TermsOfServicePage() {
  return (
    <div className="w-full max-w-[860px] mx-auto px-6 sm:px-12 py-12 text-white pt-40 pb-24 font-poppins">
      <h1 className="text-3xl sm:text-4xl font-medium tracking-tight mb-2">
        Terms of Service
      </h1>
      <p className="text-white/60 text-sm mb-10">Last updated: July 19, 2026</p>

      <div className="space-y-8 text-white/80 leading-7">
        <p>
          These Terms of Service (&quot;Terms&quot;) govern your access to and use of the
          website www.repeatless.in (the &quot;Site&quot;) and the AI automation consulting
          services (the &quot;Services&quot;) offered by Repeatless (&quot;we&quot;, &quot;us&quot;, or
          &quot;our&quot;). By using the Site or engaging our Services, you agree to these
          Terms.
        </p>

        <section>
          <h2 className="text-xl font-medium text-white mb-3">1. Use of the Site</h2>
          <p>
            You agree to use the Site only for lawful purposes and in a way that does
            not infringe the rights of, restrict, or inhibit anyone else&apos;s use of the
            Site. You must not attempt to gain unauthorized access to any part of the
            Site or its underlying systems.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-medium text-white mb-3">2. Services</h2>
          <p>
            Repeatless provides AI automation consulting, including but not limited to
            custom n8n and Claude AI workflow design, implementation, and support. The
            specific scope, deliverables, timelines, and fees for any engagement are
            agreed separately with each client, typically following a consultation
            call booked through our Site.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-medium text-white mb-3">3. Booking &amp; Consultations</h2>
          <p>
            Consultation calls booked via Calendly or other scheduling tools linked on
            our Site are subject to availability. We reserve the right to reschedule
            or cancel a booking with reasonable notice.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-medium text-white mb-3">4. Third-Party Logins &amp; Integrations</h2>
          <p>
            If you choose to interact with us using Facebook Login or similar
            third-party services, you authorize the sharing of limited profile
            information as permitted by that platform. Your use of any third-party
            platform remains subject to that platform&apos;s own terms and privacy policy.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-medium text-white mb-3">5. Intellectual Property</h2>
          <p>
            All content on the Site, including text, graphics, logos, and case study
            materials, is the property of Repeatless unless otherwise noted, and may
            not be reproduced or distributed without our prior written consent.
            Deliverables created for a client under a paid engagement are governed by
            the terms of that specific agreement.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-medium text-white mb-3">6. Payments &amp; Refunds</h2>
          <p>
            Fees, payment schedules, and any refund terms for consulting engagements
            are set out in the individual proposal or agreement provided to each
            client prior to commencement of work.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-medium text-white mb-3">7. Limitation of Liability</h2>
          <p>
            To the fullest extent permitted by law, Repeatless shall not be liable for
            any indirect, incidental, or consequential damages arising from your use
            of the Site or Services. Our total liability for any claim arising from
            our Services shall not exceed the fees paid for the specific engagement
            giving rise to the claim.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-medium text-white mb-3">8. Third-Party Links</h2>
          <p>
            The Site may contain links to third-party websites (such as Calendly,
            WhatsApp, Instagram, LinkedIn, and YouTube). We are not responsible for
            the content or practices of these external sites.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-medium text-white mb-3">9. Changes to These Terms</h2>
          <p>
            We may update these Terms from time to time. Continued use of the Site
            after changes are posted constitutes acceptance of the revised Terms.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-medium text-white mb-3">10. Contact Us</h2>
          <p>
            If you have any questions about these Terms, contact us at{" "}
            <a href="mailto:contact@repeatless.in" className="text-[#8A5CFF] hover:underline">
              contact@repeatless.in
            </a>{" "}
            or via{" "}
            <a
              href="https://wa.me/919849884501"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8A5CFF] hover:underline"
            >
              WhatsApp
            </a>
            .
          </p>
        </section>

        <p className="pt-4">
          See also our{" "}
          <Link href="/privacy-policy" className="text-[#8A5CFF] hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
