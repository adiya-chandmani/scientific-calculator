import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for Scientific Calculator.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <section className="panel page-copy">
      <h1 className="section-title">Terms of Use</h1>
      <p>Scientific Calculator is provided for general informational and educational use only.</p>
      <p>
        While we aim for accurate results, you should verify important calculations independently before relying on them for academic, financial, engineering, legal, or medical decisions.
      </p>
      <p>By using the site, you agree that the service is provided as-is without warranties of any kind.</p>
    </section>
  );
}
