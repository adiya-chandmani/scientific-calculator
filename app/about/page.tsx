import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Learn what this scientific calculator includes and who it helps.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <section className="panel page-copy">
      <h1 className="section-title">About Scientific Calculator</h1>
      <p>
        Scientific Calculator is a lightweight browser-based math tool built for one job: helping people solve advanced calculations quickly.
        It focuses on the features most searchers expect, including trigonometry, logarithms, roots, powers, constants, and expression support.
      </p>
      <p>
        The site is static-first, fast, and accessible, with no account required. It is designed for students, professionals, and anyone who needs a dependable online calculator from search.
      </p>
    </section>
  );
}
