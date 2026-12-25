import {
  FileText,
  Sparkles,
  Eye,
  Download,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import Header from "../components/Header";

const HowItWorks = () => {
  const navigate = useNavigate();

  const steps = [
    {
      icon: FileText,
      title: "Choose Your Document",
      description:
        "Create a Resume, SOP, Notes, Report, Study Material, Article, Meeting Notes, or Project Documentation.",
    },
    {
      icon: Sparkles,
      title: "Describe What You Need",
      description:
        "Enter your topic, requirements, workflow, ideas, or content in simple language.",
    },
    {
      icon: Eye,
      title: "AI Generates Your Document",
      description:
        "Our AI organizes your information and creates a clear, professional document instantly.",
    },
    {
      icon: Download,
      title: "Review, Download & Share",
      description:
        "Review the generated document, make changes, download it as a PDF, and share it when needed.",
    },
  ];

  return (
    <div className="min-h-screen">
      <Header />

      <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <h1 className="page-title">How it works</h1>
        <p className="mt-3 max-w-xl text-lg text-muted">
          Choose what you need, describe it, and AI handles the writing and structure.
        </p>

        <ol className="mt-12">
          {steps.map(({ icon: Icon, title, description }, i) => (
            <li key={title} className="relative flex gap-5 pb-8 last:pb-0">
              {i < steps.length - 1 && <span className="absolute bottom-0 left-6 top-12 w-px bg-line" />}
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand text-on-brand">
                <Icon size={20} />
              </span>
              <div className="panel flex-1 p-6">
                <h2 className="text-xl font-bold">{i + 1}. {title}</h2>
                <p className="mt-2 text-muted">{description}</p>
              </div>
            </li>
          ))}
        </ol>

        <button onClick={() => navigate("/dashboard")} className="btn btn-primary btn-lg mt-12">
          Create a document
        </button>
      </main>
    </div>
  );
};

export default HowItWorks;
