import type { Metadata } from "next";
import Link from "next/link";

const description =
  "How White Pine Construction Ottawa Inc. collects, uses, and protects your personal information when you use our website or request an estimate.";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description,
  alternates: {
    canonical: "/privacy-policy",
  },
};

const lastUpdated = "November 2026";

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-slate-50 text-slate-900 font-sans">
      <section className="bg-slate-900 text-white py-16 px-6">
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <h1 className="text-4xl font-extrabold tracking-tight">Privacy Policy</h1>
          <p className="text-slate-300">Last updated: {lastUpdated}</p>
        </div>
      </section>

      <article className="max-w-3xl mx-auto px-6 py-14 space-y-10 text-slate-700 leading-relaxed">
        <p>
          White Pine Construction Ottawa Inc. (&quot;White Pine Construction&quot;, &quot;we&quot;,
          &quot;us&quot;) respects your privacy. This policy explains what personal information we
          collect through{" "}
          <Link href="/" className="text-[#15933a] font-medium hover:underline">
            whitepineconstruction.ca
          </Link>
          , how we use it, and the choices you have. We handle personal information in line with
          Canada&apos;s Personal Information Protection and Electronic Documents Act (PIPEDA).
        </p>

        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">Information we collect</h2>
          <p>
            <strong>Information you give us.</strong> When you fill out our estimate request form,
            we collect your name, email address, phone number (optional), the type of project, and
            the details you write in your message. If you call or email us, we also receive the
            information you share with us.
          </p>
          <p>
            <strong>Information collected automatically.</strong> When you visit our website, we
            and our service providers may collect technical information such as your browser type,
            device, approximate location, the pages you view, how long you stay, and the website or
            ad that brought you to us. If you arrive from an advertisement, we also keep the
            campaign details from the link (for example, the campaign name) so we know which ads are
            working.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">How we use your information</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>To respond to your estimate request or question and to provide quotes and services.</li>
            <li>To contact you about your project.</li>
            <li>To understand how our website is used and improve it.</li>
            <li>To measure how well our advertising works.</li>
            <li>To keep our website secure and prevent spam and abuse.</li>
          </ul>
          <p>We do not sell your personal information.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">Cookies and analytics</h2>
          <p>
            We use Google Analytics and Google Ads to understand website traffic and the results of
            our advertising. These tools use cookies and similar technologies to collect
            information such as pages visited, links clicked (including phone and email links), and
            whether a visit led to an estimate request. This information is collected by Google and
            is subject to{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#15933a] font-medium hover:underline"
            >
              Google&apos;s Privacy Policy
            </a>
            .
          </p>
          <p>
            You can block or delete cookies in your browser settings, or opt out of Google
            Analytics with the{" "}
            <a
              href="https://tools.google.com/dlpage/gaoptout"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#15933a] font-medium hover:underline"
            >
              Google Analytics opt-out browser add-on
            </a>
            . You can manage how Google personalizes ads in your{" "}
            <a
              href="https://adssettings.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#15933a] font-medium hover:underline"
            >
              Google Ad Settings
            </a>
            . Our website still works if you do this.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">Who we share information with</h2>
          <p>
            We share information only with service providers who help us run our business and
            website, and only as needed for those services. These include our email delivery
            provider (Resend), our website hosting provider, and Google (analytics and
            advertising). These providers may store or process information outside Canada, including
            in the United States, where it may be subject to the laws of those countries.
          </p>
          <p>
            We may also disclose information if required by law or to protect our rights, safety, or
            property.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">How long we keep information</h2>
          <p>
            We keep estimate requests and related correspondence for as long as needed to respond to
            you, carry out any project, and meet our legal and business record-keeping obligations.
            After that, we delete or anonymize it.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">How we protect your information</h2>
          <p>
            Our website uses encrypted (HTTPS) connections, and we limit access to personal
            information to those who need it. No method of transmission over the internet is
            completely secure, so we cannot guarantee absolute security.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">Your choices and rights</h2>
          <p>
            You can ask to see the personal information we hold about you, ask us to correct it, ask
            us to delete it, or withdraw your consent to how we use it, subject to legal
            requirements. To make a request, contact us using the details below. You can also
            unsubscribe from any follow-up messages at any time.
          </p>
          <p>
            If you are not satisfied with how we handle your information, you may contact the Office
            of the Privacy Commissioner of Canada at{" "}
            <a
              href="https://www.priv.gc.ca"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#15933a] font-medium hover:underline"
            >
              priv.gc.ca
            </a>
            .
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">Children</h2>
          <p>
            Our website is not directed at children, and we do not knowingly collect personal
            information from anyone under 16.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">Changes to this policy</h2>
          <p>
            We may update this policy from time to time. The &quot;last updated&quot; date at the
            top shows when it was last changed.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">Contact us</h2>
          <p>Questions about this policy or your personal information? Contact us:</p>
          <p>
            White Pine Construction Ottawa Inc.
            <br />
            Ottawa, Ontario
            <br />
            Email:{" "}
            <a
              href="mailto:info@whitepineconstruction.ca"
              className="text-[#15933a] font-medium hover:underline"
            >
              info@whitepineconstruction.ca
            </a>
            <br />
            Phone:{" "}
            <a href="tel:+16138676044" className="text-[#15933a] font-medium hover:underline">
              (613) 867-6044
            </a>
          </p>
        </section>
      </article>
    </main>
  );
}
