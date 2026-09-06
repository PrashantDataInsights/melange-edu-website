import type { Metadata } from "next";
import { JsonLd } from "@/src/components/ui/JsonLd";
import { siteConfig } from "@/src/config/site";
import { breadcrumbSchema } from "@/src/lib/schema";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Starter privacy policy for MELANGE EDU covering enquiries, WhatsApp communication, uploaded requirement files, analytics and data handling.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.siteUrl },
          { name: "Privacy Policy", url: `${siteConfig.siteUrl}/privacy-policy` },
        ])}
      />
      <section className="page-hero">
        <div className="site-container narrow-container">
          <p className="eyebrow">Privacy policy</p>
          <h1>Starter Privacy Policy For MELANGE EDU</h1>
          <p>
            This page is a practical starter policy for the website and should be reviewed
            by legal counsel before public launch.
          </p>
        </div>
      </section>
      <section className="section section-light">
        <div className="site-container policy-content">
          <h2>Information We May Receive</h2>
          <p>
            When you contact MELANGE EDU, you may share your name, WhatsApp number, email,
            country, academic level, subject, service requirement, deadline, message and
            related files through WhatsApp or future website integrations.
          </p>
          <h2>WhatsApp Communication</h2>
          <p>
            The enquiry form creates a WhatsApp message on your device. The initial website
            version does not store enquiry files through a backend. WhatsApp communication is
            governed by WhatsApp&apos;s own platform terms and privacy practices.
          </p>
          <h2>Analytics And Cookies</h2>
          <p>
            Analytics or cookie tools may be added later to understand website performance.
            If added, the implementation and disclosures should be updated to match the tools
            actually used.
          </p>
          <h2>Data Retention And Security</h2>
          <p>
            MELANGE EDU should keep enquiry details only as long as needed for service
            communication, support history, legal compliance or business records. Access to
            shared materials should be limited to people involved in reviewing or supporting
            the requirement.
          </p>
          <h2>Updates</h2>
          <p>
            This policy should be updated when email submission, payments, analytics,
            accounts, uploads or a client portal are added.
          </p>
        </div>
      </section>
    </>
  );
}
