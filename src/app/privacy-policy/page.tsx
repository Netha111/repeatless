import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Repeatless",
  description:
    "Read the Repeatless privacy policy to understand how we collect, use, and protect your information when you use our website and automation services.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="w-full max-w-[860px] mx-auto px-6 sm:px-12 py-12 text-white pt-40 pb-24 font-poppins">
      <h1 className="text-3xl sm:text-4xl font-medium tracking-tight mb-2">
        Privacy Policy
      </h1>
      <p className="text-white/60 text-sm mb-10">Last updated: July 19, 2026</p>

      <div className="space-y-8 text-white/80 leading-7">
        <p>
          Repeatless (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) operates the website
          www.repeatless.in (the &quot;Site&quot;) and provides AI automation consulting
          services. This Privacy Policy explains how we collect, use, and safeguard
          information when you visit our Site or interact with us, including via
          Facebook Login and related integrations.
        </p>

        <section>
          <h2 className="text-xl font-medium text-white mb-3">1. Information We Collect</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Contact details you submit, such as your name, email address, and phone number, when you book a call, fill out a form, or message us on WhatsApp.</li>
            <li>Information you provide when you log in via third-party services (such as Facebook), including your public profile and email address, where you grant permission.</li>
            <li>Usage data collected automatically, such as pages visited, browser type, and general location, via analytics tools like Google Analytics.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-medium text-white mb-3">2. How We Use Your Information</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>To respond to inquiries and schedule consultation calls.</li>
            <li>To deliver and improve our automation consulting services.</li>
            <li>To send updates related to services you&apos;ve requested.</li>
            <li>To analyze Site usage and improve user experience.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-medium text-white mb-3">3. Facebook Login &amp; Third-Party Services</h2>
          <p>
            If you choose to interact with us via Facebook or other third-party
            platforms, we may receive limited profile information (such as your name
            and email) as permitted by that platform&apos;s privacy settings. We do not
            request or store sensitive personal data through these integrations, and
            we only use this information to communicate with you about our services.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-medium text-white mb-3">4. Data Sharing</h2>
          <p>
            We do not sell your personal information. We may share limited data with
            trusted service providers (such as analytics or scheduling tools like
            Calendly) strictly to operate our Site and deliver our services, and only
            to the extent necessary for them to perform those functions.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-medium text-white mb-3">5. Data Retention &amp; Deletion</h2>
          <p>
            We retain personal information only as long as necessary to fulfill the
            purposes described in this policy. You may request deletion of your data
            at any time by emailing us at{" "}
            <a href="mailto:contact@repeatless.in" className="text-[#8A5CFF] hover:underline">
              contact@repeatless.in
            </a>{" "}
            with the subject line &quot;Data Deletion Request&quot;. We will process
            verified requests within a reasonable timeframe and confirm once your data
            has been removed from our active systems.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-medium text-white mb-3">6. Cookies &amp; Analytics</h2>
          <p>
            Our Site uses cookies and similar technologies, including Google
            Analytics, to understand how visitors use the Site. You can control or
            disable cookies through your browser settings.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-medium text-white mb-3">7. Data Security</h2>
          <p>
            We take reasonable technical and organizational measures to protect your
            information from unauthorized access, alteration, or disclosure. However,
            no method of transmission over the internet is completely secure.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-medium text-white mb-3">8. Your Rights</h2>
          <p>
            Depending on your location, you may have the right to access, correct, or
            delete your personal information, or to object to certain processing.
            Contact us using the details below to exercise these rights.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-medium text-white mb-3">9. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Changes will be
            posted on this page with an updated &quot;Last updated&quot; date.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-medium text-white mb-3">10. Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy or wish to request data
            deletion, contact us at{" "}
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
          <Link href="/terms-of-service" className="text-[#8A5CFF] hover:underline">
            Terms of Service
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
