import { generatePageMetadata } from "@/lib/seo/metadata";
import { clusterAlternates } from "@/lib/seo/hreflang";
import {
  Inbox,
  QrCode,
  Hash,
  UserCheck,
  BarChart3,
  Globe,
} from "lucide-react";
import Link from "next/link";
import VerticalPage from "@/components/VerticalPage";
import VerticalProseSection from "@/components/VerticalProseSection";

const URL = "https://feedsolve.com/complaint-management-software/";

export const metadata = generatePageMetadata({
  title: "Complaint Management Software - Free Trial",
  description:
    "Complaint management software to collect, assign, track and resolve every complaint. QR or link intake, no login, tracking codes. Free 7-day trial.",
  path: "/complaint-management-software/",
  alternates: clusterAlternates("complaintManagement", "/complaint-management-software/"),
});

const faqs = [
  {
    q: "What is complaint management software?",
    a: "Complaint management software is a tool for collecting, organising, assigning, and resolving customer or staff complaints in one place. Instead of complaints scattered across email, WhatsApp, and spreadsheets, every submission gets logged, owned, tracked to resolution, and measured - so nothing falls through the cracks.",
  },
  {
    q: "What is the best complaint management software for a small business?",
    a: "The best complaint management software for an SMB is one you can set up in minutes without a consultant - with no-login intake, assignment and workflow, a tracking code per complaint, and a visible resolution rate. FeedSolve starts with a free 7-day trial and is built specifically for small and mid-sized teams rather than enterprises.",
  },
  {
    q: "Is there free complaint management software?",
    a: "Yes. FeedSolve offers a free 7-day trial with full access. You can create a complaint board, generate a QR code or link, and begin collecting and resolving complaints in minutes, then upgrade only when you need more.",
  },
  {
    q: "How is complaint management software different from a help desk like Zendesk?",
    a: "Enterprise help desks are built around email ticketing and require setup, seats, and training. FeedSolve focuses on the SMB complaint loop: frictionless QR or link intake with no login for the submitter, a simple Kanban workflow, and a resolution rate metric - without the cost or complexity.",
  },
  {
    q: "Do customers need an account to submit a complaint?",
    a: "No. Customers, suppliers, and staff submit by scanning a QR code or opening a link - no login, no app. Each submission produces a unique tracking code so the submitter can follow progress while your team manages everything from one dashboard.",
  },
  {
    q: "What is complaints management software?",
    a: "Complaints management software is the plural form of the same tool: one system that handles all of a business's complaints rather than a single case. Every complaint is received, given an owner, tracked by status and measured, so you can see how many were resolved. FeedSolve is complaints management software built for small and mid-sized teams, with a free 7-day trial.",
  },
  {
    q: "What is the difference between complaint tracking software and complaint management software?",
    a: "Complaint tracking software keeps the record: each complaint has a status and a tracking code, so you can see what is open. Complaints management software adds the rest of the process on top of that record: assigning an owner, replying to the submitter, and reporting how many complaints were actually resolved. FeedSolve does both in one board.",
  },
  {
    q: "What should complaint handling software include?",
    a: "At minimum: an easy way for people to submit without an account, a named owner for every complaint, a visible status, a way to reply to the submitter, and a resolution rate so you can see whether the process works. FeedSolve includes all of these, plus internal notes, priority levels and multi-language forms.",
  },
  {
    q: "What are complaint management solutions for a small business?",
    a: "Complaint management solutions range from a shared inbox or spreadsheet, to helpdesks priced per agent, to enterprise suites sold through a sales process. For a small team, a complaint management system that is self-serve, flat-priced and built around one complaint board is usually the better fit. FeedSolve is designed for that case.",
  },
  {
    q: "Can I track whether complaints actually get resolved?",
    a: "Yes. Every complaint moves through a Kanban workflow from received to resolved, and your dashboard shows a live resolution rate - the percentage of complaints your team has closed. It is the clearest measure of whether your complaint process is actually working.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Complaint Management Software for Small Business",
  description:
    "FeedSolve is complaint management software for SMBs: QR or link intake, no-login submission, tracking codes, assignment, resolution workflow, and a resolution rate dashboard.",
  url: URL,
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function ComplaintManagementSoftware() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <VerticalPage
        badge="Complaint Management Software"
        breadcrumbLabel="Complaint Management Software"
        breadcrumbUrl={URL}
        h1="Complaint Management Software That Actually Closes the Loop"
        quickSummary="FeedSolve is complaint management software that lets customers and suppliers submit complaints via QR code or link with no login, then tracks every one to resolution."
        subheading="Collect, assign, track, and resolve every complaint from one dashboard - without the cost or complexity of enterprise help desks."
        quickAnswer="FeedSolve is complaint management software for small and mid-sized businesses. Customers, suppliers, and staff submit complaints by scanning a QR code or opening a link - no login, no app, in any language. Each complaint gets a unique tracking code, then your team assigns it, moves it through a Kanban workflow, and resolves it with a full audit trail. A live resolution rate shows whether your process is actually working. Free 7-day trial."
        stats={[
          { value: "0", label: "Logins needed to submit a complaint" },
          { value: "100%", label: "Of complaints tracked to resolution" },
          { value: "2 min", label: "To set up your first complaint board" },
          { value: "80%+", label: "Resolution rate we recommend teams aim for" },
        ]}
        problemHeading="Why complaints slip through the cracks in most SMBs"
        problemPoints={[
          "Complaints arrive across WhatsApp, email, paper forms, and verbal reports - with no single owner",
          "Without assignment, complaints fall between team members and quietly go unresolved",
          "Submitters have no way to check progress, so they assume nothing happened and churn or leave a bad review",
          "Nobody can answer 'how many complaints did we actually resolve?' because it's never measured",
          "Enterprise complaint systems are too expensive and complex for a team that just needs the basics done well",
        ]}
        collectLabel="Share a branded QR code or link on receipts, tables, delivery notes, or your website. Anyone submits a complaint in under 60 seconds - no login, no account, in any language."
        trackLabel="Every complaint gets a unique #FSV-XXXX tracking code, so submitters can check progress anytime without calling or emailing your team."
        assignLabel="Route each complaint to the right owner with a priority level and internal notes the customer never sees. One owner, one deadline."
        resolveLabel="Move it to Resolved, send a public reply, and close the loop. Your resolution rate updates automatically on the dashboard."
        featuresHeading="Complaint tracking and handling features - without the enterprise extras"
        features={[
          {
            icon: <QrCode size={24} />,
            title: "No-login QR & link intake",
            body: "Collect complaints via a branded QR code or shareable link. Customers, suppliers, and staff submit in seconds with no account or app.",
          },
          {
            icon: <Inbox size={24} />,
            title: "One dashboard for every complaint",
            body: "Stop chasing WhatsApp threads and shared inboxes. Every complaint lands in one place, organised on a Kanban board from received to resolved.",
          },
          {
            icon: <UserCheck size={24} />,
            title: "Assignment & workflow",
            body: "Assign each complaint to an owner, set a priority, add internal notes, and move it through clear stages so nothing stalls.",
          },
          {
            icon: <Hash size={24} />,
            title: "Tracking code per complaint",
            body: "Each submission gets a unique tracking code so submitters can follow progress - without logging in or contacting your team.",
          },
          {
            icon: <BarChart3 size={24} />,
            title: "Resolution rate dashboard",
            body: "See how many complaints you receive and how many get closed. Your resolution rate is the real health metric of the whole process.",
          },
          {
            icon: <Globe size={24} />,
            title: "Multi-language forms",
            body: "Let customers and suppliers submit in their own language while your team manages everything in yours - ideal for diverse markets.",
          },
        ]}
        exampleHeading="A customer reports a problem - here's what happens"
        exampleScenario={[
          {
            step: "Customer scans the QR code on their receipt",
            detail:
              "Submits: 'My order was missing two items.' Takes 40 seconds. No account needed.",
          },
          {
            step: "Tracking code #FSV-1184 generated",
            detail:
              "They screenshot the code and know the complaint is logged - not lost in an inbox.",
          },
          {
            step: "Manager is notified instantly",
            detail:
              "Sees it on the dashboard, assigns it to the store lead, sets priority High.",
          },
          {
            step: "Status moves to In Progress",
            detail:
              "The customer checks their code and sees it's being handled - no follow-up call needed.",
          },
          {
            step: "Resolved with a public reply",
            detail:
              "'Missing items refunded and dispatched. Sorry for the mix-up.' Resolution rate updates automatically.",
          },
        ]}
        extraSections={
          <>
            <VerticalProseSection
              label="Complaint management system software"
              heading="Complaint management software, complaint tracking software and complaint handling: what each covers"
              background="var(--bg)"
              paragraphs={[
                "People look for this category under several names: complaint management software, complaints management software, complaint tracking software, complaint handling software, complaint management solutions and complaint management system software. The names overlap, but they point at the same job: one system where every complaint is received, owned, worked and closed.",
                "Complaint tracking software is the record. Every complaint has a status and a tracking code, so you can see what is open and what is not. Complaint handling is the work: assigning an owner, replying to the person who complained, and fixing the cause. Complaints management software joins the two with reporting, so you can see how many complaints were resolved and where they stall.",
                "Many small businesses meet this need with a spreadsheet or a shared inbox first. Those hold the record, but they do not assign, remind or measure anything. A complaint management system adds that structure without the long rollout and quote-only pricing of an enterprise suite.",
              ]}
            />
            <VerticalProseSection
              label="Choosing complaint management solutions"
              heading="What to look for in complaint management solutions for a small business"
              paragraphs={[
                "Start with intake. If people have to create an account to complain, many will not. Look for submission by QR code or link with no login, in the submitter's own language. Then look for ownership: every complaint needs a named person, a priority and a status, not just a row in a sheet.",
                "Next, check what the submitter sees. A tracking code that lets them follow progress cuts the follow-up calls and emails. Finally, look at measurement and price. A resolution rate tells you whether complaints are actually being fixed, and published pricing means you can decide without a sales call.",
              ]}
              contrast={[
                {
                  title: "A shared inbox or spreadsheet",
                  tone: "plain",
                  points: [
                    "Complaints arrive in several places",
                    "No owner or status unless someone adds one",
                    "The submitter cannot check progress",
                    "Resolution rate is never measured",
                  ],
                },
                {
                  title: "A complaint management system like FeedSolve",
                  tone: "feedsolve",
                  points: [
                    "One intake point by QR code or link, no login",
                    "Owner, priority and Kanban status on every complaint",
                    "A tracking code for every submission",
                    "Resolution rate on the dashboard",
                  ],
                },
              ]}
            />
            <VerticalProseSection
              label="By market and use case"
              heading="Complaint tracking software for your market and your team"
              background="var(--bg)"
              paragraphs={[
                <>
                  Teams in different markets use the same workflow. See how it applies to{" "}
                  <Link href="/us/complaint-management-software/">complaint management software for US small businesses</Link>{" "}
                  (a complaint management system with plans in US dollars),{" "}
                  <Link href="/uk/complaint-management-software/">complaints management software in the UK</Link>{" "}
                  and <Link href="/au/complaint-management-software/">complaint management software in Australia</Link>.
                  In Asia, see <Link href="/sg/complaint-management-software/">Singapore</Link>,{" "}
                  <Link href="/my/complaint-management-software/">Malaysia</Link> and{" "}
                  <Link href="/ph/complaint-management-software/">the Philippines</Link>; in Africa,{" "}
                  <Link href="/za/complaint-management-software/">South Africa</Link>,{" "}
                  <Link href="/ke/complaint-management-software/">Kenya</Link> and{" "}
                  <Link href="/ng/complaint-management-software/">Nigeria</Link>; and{" "}
                  <Link href="/ca/complaint-management-software/">Canada</Link>. Arabic pages cover the{" "}
                  <Link href="/ar-ae/complaint-management-software/" hrefLang="ar-AE">UAE</Link> and{" "}
                  <Link href="/ar-sa/complaint-management-software/" hrefLang="ar-SA">Saudi Arabia</Link>.
                </>,
                <>
                  If your focus is protecting reviews and front-line response, see{" "}
                  <Link href="/customer-complaint-software/">customer complaint software</Link>. If you are leaving a help desk, see the{" "}
                  <Link href="/alternatives/zendesk/">Zendesk alternative for complaint management</Link>. To compare options, read the{" "}
                  <Link href="/blog/complaint-management-solutions/">guide to complaint management solutions</Link> or the{" "}
                  <Link href="/blog/complaint-management-software-smb/">small business buyer&apos;s guide</Link>.
                </>,
                <>
                  Choosing between tools? See how FeedSolve compares as complaint management software with{" "}
                  <Link href="/compare/feedsolve-vs-google-forms/">Google Forms</Link>,{" "}
                  <Link href="/compare/feedsolve-vs-typeform/">Typeform</Link>,{" "}
                  <Link href="/compare/feedsolve-vs-zonka/">Zonka Feedback</Link> and{" "}
                  <Link href="/compare/feedsolve-vs-jotform/">Jotform</Link>, or read the{" "}
                  <Link href="/alternatives/medallia/">Medallia alternative for small teams</Link>.
                </>,
              ]}
            />
          </>
        }
        faqs={faqs}
        ctaHeading="Start managing complaints the right way today"
        ctaSub="Create a complaint board, generate a QR code, and start resolving in minutes. Free 7-day trial."
        relatedLinks={[
          {
            href: "/blog/bank-branch-feedback-software/",
            label: "Bank branch feedback",
            sub: "Complaint tracking for branches",
          },
          {
            href: "/blog/telecom-subscriber-complaint-software/",
            label: "Telecom subscriber complaints",
            sub: "Handling high-volume complaints",
          },
          {
            href: "/templates/complaint-log/",
            label: "Complaint log template",
            sub: "Fields and CSV download",
          },
          {
            href: "/blog/complaint-management-software-smb/",
            label: "Buyer's guide",
            sub: "What to look for before you buy",
          },
          {
            href: "/blog/complaint-resolution-workflow-smb/",
            label: "Resolution workflow",
            sub: "The 5-stage Kanban model",
          },
          {
            href: "/blog/feedback-resolution-rate/",
            label: "Resolution rate",
            sub: "The metric most SMBs miss",
          },
          {
            href: "/uk/complaint-management-software/",
            label: "UK & regulated teams",
            sub: "Complaint handling in the UK",
          },
          {
            href: "/us/complaint-management-software/",
            label: "US small businesses",
            sub: "Complaint tracking software in USD",
          },
          {
            href: "/au/complaint-management-software/",
            label: "Australian teams",
            sub: "Complaint management in Australia",
          },
          {
            href: "/customer-complaint-software/",
            label: "Customer complaint software",
            sub: "Protect reviews and respond faster",
          },
          {
            href: "/blog/complaint-management-solutions/",
            label: "Complaint management solutions",
            sub: "How the options compare",
          },
          {
            href: "/compare/feedsolve-vs-google-forms/",
            label: "FeedSolve vs Google Forms",
            sub: "Why a form is not a complaint system",
          },
          {
            href: "/compare/feedsolve-vs-zonka/",
            label: "FeedSolve vs Zonka",
            sub: "Resolution workflow compared",
          },
          {
            href: "/alternatives/medallia/",
            label: "Medallia alternative",
            sub: "Enterprise CX without the contract",
          },
          {
            href: "/blog/ecommerce-buyer-complaint-tracking/",
            label: "Online stores & marketplaces",
            sub: "Buyer complaint tracking for ecommerce",
          },
        ]}
      />
    </>
  );
}
