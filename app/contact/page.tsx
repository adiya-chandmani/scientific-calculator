import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact page for Scientific Calculator.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="panel page-copy">
      <h1 className="section-title">Contact</h1>
      <p>Questions, bug reports, or partnership ideas? Reach out to the site operator after deployment through the contact method listed in the repository README or site footer.</p>
      <p>
        A dedicated production contact email can be added once the domain and support workflow are finalized.
      </p>
    </section>
  );
}
