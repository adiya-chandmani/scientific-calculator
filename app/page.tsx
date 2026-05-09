import type { Metadata } from "next";
import { ScientificCalculatorTool } from "@/components/scientific-calculator-tool";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const features = [
  "Solve expressions with parentheses, powers, roots, and percentages",
  "Use sin, cos, tan, ln, log, π, and e directly in the browser",
  "Check formula-ready results instantly with keyboard-friendly controls",
];

export default function Home() {
  return (
    <div className="hero">
      <section className="hero-card">
        <p className="note">Free online advanced math tool</p>
        <h1>Use a scientific calculator online without installs.</h1>
        <p>
          This free scientific calculator handles everyday arithmetic, trigonometry,
          logarithms, exponents, roots, constants, and bracketed expressions in one clean interface.
        </p>
        <div className="badge-row" aria-label="Key benefits">
          {features.map((feature) => <div className="badge" key={feature}>{feature}</div>)}
        </div>
      </section>

      <ScientificCalculatorTool />

      <section className="panel">
        <h2 className="section-title">Who this scientific calculator is for</h2>
        <div className="feature-grid">
          <article className="copy-card">
            <h3>Students</h3>
            <p>Quickly check homework steps, trig values, powers, and logarithms without opening a bulky app.</p>
          </article>
          <article className="copy-card">
            <h3>Professionals</h3>
            <p>Handle formula-heavy calculations for finance, engineering, analytics, and operations right in the browser.</p>
          </article>
          <article className="copy-card">
            <h3>Publishers</h3>
            <p>Target a broad, durable, high-intent search topic with a fast microtool that answers the query immediately.</p>
          </article>
        </div>
      </section>

      <section className="panel page-copy">
        <h2 className="section-title">How to use it</h2>
        <p>
          Type directly into the expression field or tap the calculator buttons. Functions like <code>sin(</code>, <code>log(</code>, and <code>√(</code>
          insert automatically. Angles are evaluated in radians, and the result updates when you press calculate.
        </p>
      </section>
    </div>
  );
}
