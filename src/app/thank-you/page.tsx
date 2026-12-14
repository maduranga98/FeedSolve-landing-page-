import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Thank You | FeedSolve",
  description: "Your message has been sent to the FeedSolve team. We will reply to you within one business day.",
  // Conversion page: keep it out of search so only form submitters reach it.
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        padding: 24,
        textAlign: "center",
      }}
    >
      <CheckCircle size={48} color="var(--teal)" aria-hidden="true" />
      <h1 style={{ fontFamily: "var(--font-display)", color: "var(--navy)" }}>Message sent!</h1>
      <p style={{ maxWidth: 420, color: "var(--slate-text)" }}>
        Thanks for reaching out. We&apos;ll get back to you within one business day.
      </p>
      <Link href="/" className="btn-primary teal">
        Back to home
      </Link>
    </main>
  );
}
