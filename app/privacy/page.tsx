import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for Scientific Calculator.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <section className="panel page-copy">
      <h1 className="section-title">Privacy Policy</h1>
      <p>Scientific Calculator does not require sign-in and does not store the math expressions you enter on our servers.</p>
      <p>
        Basic hosting logs may collect standard technical data such as browser type, approximate region, and page requests for security and performance monitoring.
      </p>
      <p>
        If analytics or advertising are added later, this page will be updated before those services go live.
      </p>
    </section>
  );
}
