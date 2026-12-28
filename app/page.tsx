import type { Metadata } from "next";
import Image from "next/image";
import styles from "./coming-soon.module.css";

export const metadata: Metadata = {
  title: "Coming Soon — Marketing VisionX",
  description:
    "Marketing VisionX is crafting something new. Brand strategy, identity design, and high-converting web experiences — launching soon.",
  openGraph: {
    title: "Coming Soon — Marketing VisionX",
    description:
      "Brand strategy, identity design, and high-converting web experiences — launching soon.",
    url: "https://marketingvisionx.com",
    siteName: "Marketing VisionX",
    type: "website",
  },
};

const SERVICES = [
  "Logo Design",
  "Brand Identity",
  "Social Media",
  "WordPress",
  "E-commerce",
];

export default function ComingSoonPage() {
  const year = new Date().getFullYear();

  return (
    <div className={styles.page}>
      <div className={styles.gridBg} aria-hidden="true" />
      <div className={styles.glow} aria-hidden="true" />

      <header className={styles.header}>
        <div className={styles.logo} aria-label="Marketing VisionX">
          <Image
            src="/logo-light.png"
            alt="Marketing VisionX"
            width={140}
            height={34}
            className={styles.logoImg}
            priority
          />
        </div>

        <div className={styles.status}>
          <span className={styles.statusDot} aria-hidden="true" />
          <span>Launching Soon</span>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.frame} aria-labelledby="coming-soon-title">
          <span className={`${styles.brkt} ${styles.brktTl}`} aria-hidden="true" />
          <span className={`${styles.brkt} ${styles.brktTr}`} aria-hidden="true" />
          <span className={`${styles.brkt} ${styles.brktBl}`} aria-hidden="true" />
          <span className={`${styles.brkt} ${styles.brktBr}`} aria-hidden="true" />

          <div className={styles.eyebrow}>
            <span className={styles.eyebrowLine} aria-hidden="true" />
            <span>Marketing VisionX</span>
            <span className={styles.eyebrowLine} aria-hidden="true" />
          </div>

          <h1 id="coming-soon-title" className={styles.title}>
            Coming <em>Soon</em>
          </h1>

          <p className={styles.subtitle}>
            Our new digital experience is under construction.{" "}
            <strong>Branding, design &amp; web solutions</strong> — launching
            shortly. In the meantime, feel free to get in touch.
          </p>

          <div className={styles.actions}>
            <a
              href="mailto:marketingvisionx@gmail.com"
              className={styles.btnPrimary}
            >
              Email Us
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                aria-hidden="true"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a href="tel:+918980809394" className={styles.btnSecondary}>
              +91 89808 09394
            </a>
          </div>

          <div className={styles.tags} aria-label="Services">
            {SERVICES.map((service) => (
              <span key={service} className={styles.tag}>
                {service}
              </span>
            ))}
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <span>© {year} Marketing VisionX</span>
        <span>Anand, Gujarat, India</span>
      </footer>
    </div>
  );
}
