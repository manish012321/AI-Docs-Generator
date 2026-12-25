import { useState } from 'react'
import Header from '../components/Header'
import { Link } from 'react-router-dom'
import {
  WandSparkles,
  FileText,
  Zap,
  ShieldCheck,
  Clock,
  ChevronDown,
  BarChart3,
} from "lucide-react";

// Rough input next to the page it becomes.
const SAMPLES = [
  {
    id: "SOP",
    note: "new hire starts monday. get them a laptop, make email + slack accounts, assign a buddy, check in friday",
    title: "Employee onboarding procedure",
    sections: [
      ["1. Prepare equipment", "IT issues a configured laptop before the start date."],
      ["2. Create accounts", "Set up email and Slack, then share sign-in steps."],
      ["3. Assign a buddy", "A teammate guides the first week."],
      ["4. Friday check-in", "The manager reviews progress and open questions."],
    ],
  },
  {
    id: "Resume",
    note: "3 yrs react and node, built a billing dashboard, cut page load in half, want frontend role",
    title: "Frontend developer",
    sections: [
      ["Summary", "Developer with three years of React and Node.js experience."],
      ["Experience", "Built a billing dashboard."],
      ["Impact", "Cut page load time by 50%."],
      ["Skills", "React, Node.js, JavaScript"],
    ],
  },
  {
    id: "Meeting notes",
    note: "launch moved to 12th. priya owns testing, arjun doing landing page, review again thursday",
    title: "Launch planning meeting",
    sections: [
      ["Decision", "The launch moves to the 12th."],
      ["Owners", "Priya leads testing. Arjun builds the landing page."],
      ["Next step", "The team reviews progress on Thursday."],
    ],
  },
];

const Home = () => {
  const [sampleId, setSampleId] = useState(SAMPLES[0].id);
  const sample = SAMPLES.find((s) => s.id === sampleId);

  const features = [
    {
      icon: <Zap size={20} />,
      title: "AI-Powered Document Generation",
      description:
        "Describe what you need in plain language and our AI instantly creates a professional, structured document.",
    },
    {
      icon: <FileText size={20} />,
      title: "Multiple Document Types",
      description:
        "Create proposals, reports, contracts, policies, business documents, and many other professional documents.",
    },
    {
      icon: <WandSparkles size={20} />,
      title: "Smart AI Assistance",
      description:
        "Let AI organize your ideas, improve content, and turn simple instructions into polished documents.",
    },
    {
      icon: <ShieldCheck size={20} />,
      title: "Professional Formatting",
      description:
        "Generate clean and well-structured documents that are ready to review, edit, share, or download.",
    },
    {
      icon: <Clock size={20} />,
      title: "Save Time",
      description:
        "Create professional documents in minutes instead of spending hours writing everything manually.",
    },
    {
      icon: <BarChart3 size={20} />,
      title: "Document Management",
      description:
        "Store, search, organize, and manage all your AI-generated documents from one workspace.",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Operations Manager",
      company: "TechCorp",
      text:
        "AI Docs Generator has made our documentation process much faster. What used to take days now takes minutes.",
      rating: 5,
    },
    {
      name: "Rahul Sharma",
      role: "Startup Founder",
      company: "GrowthLabs",
      text:
        "I can describe what I need and get a professional document almost instantly. It saves me a huge amount of time.",
      rating: 5,
    },
    {
      name: "Emily Chen",
      role: "HR Director",
      company: "ScaleUp Inc",
      text:
        "Our team uses it for reports, policies, internal documents, and other business content. The workflow is incredibly simple.",
      rating: 5,
    },
  ];

  const faqs = [
    {
      q: "How does AI Docs Generator work?",
      a:
        "Describe the document you need in plain text. Our AI analyzes your instructions and creates a structured professional document that you can review and edit.",
    },
    {
      q: "What types of documents can I create?",
      a:
        "You can create business proposals, reports, contracts, policies, project documents, letters, plans, and many other types of professional documents.",
    },
    {
      q: "Can I edit the generated document?",
      a:
        "Yes. After generation, you can review, edit, and refine the content before downloading or sharing it.",
    },
    {
      q: "Can I download my documents?",
      a:
        "Yes. Generated documents can be exported and downloaded so you can use or share them outside the platform.",
    },
  ];

  return (
    <div className="min-h-screen">
      <Header />

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:py-24">
        <div>
          <h1 className="text-5xl font-extrabold leading-[1.02] sm:text-6xl">
            Rough notes in. Finished documents out.
          </h1>
          <p className="mt-6 max-w-md text-lg text-muted">
            Type what you know in plain words. AI Docs turns it into a structured
            resume, SOP, report or set of notes that you can download as a PDF.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/register" className="btn btn-primary btn-lg">Start for free</Link>
            <Link to="/how-it-works" className="btn btn-secondary btn-lg">See how it works</Link>
          </div>
        </div>

        <div>
          <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Example documents">
            {SAMPLES.map((s) => (
              <button key={s.id} className="chip" aria-pressed={s.id === sampleId} onClick={() => setSampleId(s.id)}>
                {s.id}
              </button>
            ))}
          </div>
          <div className="relative z-10 mr-8 -rotate-1 rounded-xl bg-mark p-4 text-sm font-medium shadow-sheet sm:mr-20">
            {sample.note}
          </div>
          <article className="panel -mt-3 ml-4 min-h-[23rem] px-6 pb-7 pt-9 shadow-sheet sm:ml-12 sm:px-9">
            <h2 className="border-b-2 border-ink pb-3 text-2xl font-bold">{sample.title}</h2>
            {sample.sections.map(([heading, text]) => (
              <div key={heading} className="mt-4">
                <h3 className="text-sm font-bold text-brand">{heading}</h3>
                <p className="text-sm text-muted">{text}</p>
              </div>
            ))}
          </article>
        </div>
      </section>

      <section className="border-y border-line bg-paper">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 md:grid-cols-4">
          {[
            ["10K+", "documents generated"],
            ["98%", "user satisfaction"],
            ["60%", "time saved"],
            ["Free", "to get started"],
          ].map(([value, label]) => (
            <div key={label} className="flex flex-col">
              <dt className="order-2 text-sm text-muted">{label}</dt>
              <dd className="font-display text-3xl font-bold">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="section-title">Three steps to a document</h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {[
            ["Describe it", "Say what you need in everyday language. No formatting required."],
            ["Let AI draft it", "Your notes are organised into a structured, professional document."],
            ["Check and download", "Read it through, copy the text or save it as a PDF."],
          ].map(([title, desc], i) => (
            <li key={title} className="border-t-2 border-ink pt-5">
              <span className="font-display text-2xl font-bold text-brand">{i + 1}</span>
              <h3 className="mt-2 text-xl font-bold">{title}</h3>
              <p className="mt-2 text-muted">{desc}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <h2 className="section-title">What you get</h2>
        <div className="panel mt-10 grid gap-x-12 gap-y-9 p-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon, title, description }) => (
            <div key={title}>
              <span className="text-brand">{icon}</span>
              <h3 className="mt-3 text-lg font-bold">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <h2 className="section-title">What people say</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {testimonials.map(({ name, role, company, text }) => (
            <figure key={name} className="flex flex-col justify-between border-l-2 border-brand pl-5">
              <blockquote className="text-lg leading-relaxed">“{text}”</blockquote>
              <figcaption className="mt-4 text-sm text-muted">
                <span className="font-semibold text-ink">{name}</span>, {role} at {company}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-20 sm:px-6">
        <h2 className="section-title">Questions</h2>
        <div className="panel mt-8 divide-y divide-line">
          {faqs.map(({ q, a }) => (
            <details key={q} className="group px-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold">
                {q}
                <ChevronDown size={18} className="shrink-0 text-muted transition-transform group-open:rotate-180" />
              </summary>
              <p className="pb-5 text-muted">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="bg-ink text-paper">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center">
          <h2 className="section-title">Your next document is a few notes away.</h2>
          <Link to="/register" className="btn btn-primary btn-lg shrink-0">Start for free</Link>
        </div>
      </section>

      <footer className="bg-paper">
        <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-muted sm:px-6">
          <nav className="flex flex-wrap gap-x-6 gap-y-2 font-medium">
            {[
              ["/dashboard", "Create"],
              ["/sops", "My documents"],
              ["/how-it-works", "How it works"],
              ["/contact", "Contact"],
              ["/register", "Register"],
              ["/login", "Log in"],
            ].map(([to, label]) => (
              <Link key={to} to={to} className="hover:text-brand">{label}</Link>
            ))}
          </nav>
          <div className="mt-6 flex flex-wrap justify-between gap-3 border-t border-line pt-6">
            <p>© 2026 AI Docs Generator. Built by Manish in Dehradun, India.</p>
            <p className="flex gap-4">
              <a className="hover:text-brand" target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/in/manish-suriyal-8aaba82b0/">LinkedIn</a>
              <a className="hover:text-brand" target="_blank" rel="noopener noreferrer" href="https://mail.google.com/mail/?view=cm&fs=1&to=manishsuriyal21@gmail.com">Gmail</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
