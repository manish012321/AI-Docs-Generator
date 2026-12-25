import { useState, useMemo } from "react";
import {
  FileText,
  Sparkles,
  Download,
  Search,
  Lightbulb,
  Copy,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios.js";
import Header from "../components/Header.jsx";
import DocBody from "../components/DocBody.jsx";
import {
  DOCUMENT_TYPES,
  CATEGORIES,
} from "../constants/documentTypes.js";

const Dashboard = () => {
  const navigate = useNavigate();

  const [rawText, setRawText] = useState("");
  const [selectedType, setSelectedType] = useState("sop"); // id, not title
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [doc, setDoc] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showTips, setShowTips] = useState(false);

  // selected document meta
  const selectedDoc = useMemo(
    () => DOCUMENT_TYPES.find((d) => d.id === selectedType) || DOCUMENT_TYPES[0],
    [selectedType]
  );

  // filtered list
  const filteredTypes = useMemo(() => {
    return DOCUMENT_TYPES.filter((d) => {
      const matchesCategory =
        activeCategory === "All" || d.category === activeCategory;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        d.title.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q) ||
        d.tags.some((t) => t.includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  // ───────────────────────── GENERATE ─────────────────────────
  const handleGenerate = async () => {
    if (!rawText.trim()) {
      setError("Please describe what you want to create.");
      return;
    }

    setLoading(true);
    setError("");
    setDoc(null);

    try {
      const res = await api.post("/generate-docs", {
        documentType: selectedDoc.title, // backend expects full title
        rawText,
      });

      setDoc(res.data.document);
    } catch (err) {
      console.error(err);
      setError(
        err?.response?.data?.message ||
          "Something went wrong while generating your document."
      );
    } finally {
      setLoading(false);
    }
  };

  // ──────────────────── PICK A DOCUMENT TYPE ──────────────────
  const handleDocumentType = (typeId, example) => {
    setSelectedType(typeId);
    setRawText(example || "");
    setError("");
    setShowTips(false);

    setTimeout(() => {
      document
        .getElementById("document-input")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  };

  // ───────────────────────── DOWNLOAD ─────────────────────────
  const handleDownload = async () => {
    if (!doc?._id) return;

    try {
      const response = await api.get(`/generate-docs/${doc._id}/pdf`, {
        responseType: "blob",
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `${doc.title || "document"}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
      setError("Unable to download the document.");
    }
  };

  // ───────────────────────── COPY ─────────────────────────
  const handleCopy = async () => {
    if (!doc) return;
    const text = doc.structuredSteps?.length
      ? `${doc.title}\n\n${doc.structuredSteps
          .map(
            (s) =>
              `Step ${s.step}: ${s.title}\n${s.description}\nRole: ${s.role} | Duration: ${s.duration}${
                s.warning ? `\n⚠ ${s.warning}` : ""
              }`
          )
          .join("\n\n")}`
      : `${doc.title}\n\n${doc.content}`;
    await navigator.clipboard.writeText(text);
    // tiny inline feedback — replace with a toast if you have one
    setError("Copied to clipboard ✓");
    setTimeout(() => setError(""), 1500);
  };

  const examples = [
    { id: "resume", label: "Frontend developer resume", text: "Create a modern ATS-friendly resume for a frontend developer skilled in React and JavaScript." },
    { id: "study-material", label: "Operating system notes", text: "Create easy-to-understand B.Sc. IT notes about operating systems and process management." },
    { id: "sop", label: "Employee onboarding SOP", text: "Create a step-by-step SOP for onboarding a new employee in a software company." },
  ];

  // ─────────────────────── RENDER ─────────────────────────────
  return (
    <div className="min-h-screen">
      <Header />

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="page-title">What are you writing?</h1>
            <p className="mt-2 text-muted">Pick a type, add your notes, then generate.</p>
          </div>
          <div className="relative md:w-64">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search types"
              aria-label="Search document types"
              className="field !py-2.5 !pl-9 text-sm"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button key={cat} className="chip" aria-pressed={activeCategory === cat} onClick={() => setActiveCategory(cat)}>
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {filteredTypes.map((type) => {
            const Icon = type.icon;
            const isActive = selectedType === type.id;
            return (
              <button
                key={type.id}
                onClick={() => handleDocumentType(type.id, type.example)}
                aria-pressed={isActive}
                title={type.description}
                className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                  isActive ? "border-brand bg-brand-soft" : "border-line bg-paper hover:border-brand"
                }`}
              >
                <Icon size={20} className="shrink-0 text-brand" />
                <span className="min-w-0 text-sm font-semibold leading-tight">{type.shortTitle}</span>
              </button>
            );
          })}
          {filteredTypes.length === 0 && (
            <p className="col-span-full py-6 text-muted">No types match "{search}". Try another word.</p>
          )}
        </div>

        <section id="document-input" className="mt-8 grid items-start gap-6 lg:grid-cols-2">
          <div className="panel p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold">{selectedDoc.title}</h2>
                <p className="mt-1 text-sm text-muted">
                  {selectedDoc.description}. Takes {selectedDoc.estimatedTime?.replace("~", "about ")}.
                </p>
              </div>
              <button onClick={() => setShowTips((v) => !v)} aria-expanded={showTips} className="btn btn-quiet !px-2.5 !py-1.5">
                <Lightbulb size={15} /> Tips
              </button>
            </div>

            {showTips && (
              <ul className="mt-4 list-disc space-y-1 rounded-lg bg-brand-soft py-3 pl-8 pr-4 text-sm">
                {selectedDoc.tips.map((tip, i) => <li key={i}>{tip}</li>)}
              </ul>
            )}

            <textarea
              value={rawText}
              onChange={(e) => {
                setRawText(e.target.value);
                setError("");
              }}
              rows={14}
              aria-label="Your notes"
              placeholder={selectedDoc.placeholder}
              className="field mt-4 resize-y text-sm leading-7"
            />

            <div className="mt-2 flex justify-between text-xs text-muted">
              <span>{rawText.length} characters</span>
              {rawText && <button onClick={() => setRawText("")} className="hover:text-danger">Clear</button>}
            </div>

            {error && (
              <p role="status" className={`mt-3 text-sm ${error.includes("Copied") ? "text-brand" : "text-danger"}`}>
                {error}
              </p>
            )}

            <button onClick={handleGenerate} disabled={loading} className="btn btn-primary btn-lg mt-4 w-full">
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles size={18} /> Generate {selectedDoc.shortTitle}
                </>
              )}
            </button>

            <div className="mt-5 border-t border-line pt-4">
              <p className="text-sm text-muted">Or start from an example:</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {examples.map((item) => (
                  <button key={item.id} className="chip" onClick={() => handleDocumentType(item.id, item.text)}>
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="panel flex min-h-[34rem] flex-col shadow-sheet lg:sticky lg:top-24">
            {!doc ? (
              <div className="flex min-h-[34rem] flex-col items-center justify-center p-8 text-center">
                <FileText size={32} className="text-brand" />
                <h2 className="mt-4 text-lg font-bold">Your page is blank</h2>
                <p className="mt-2 max-w-xs text-sm text-muted">
                  {loading ? "Writing your document..." : "Add your notes and press Generate. The document appears here."}
                </p>
              </div>
            ) : (
              <>
                <div className="flex justify-end gap-2 border-b border-line p-3">
                  <button onClick={handleCopy} className="btn btn-quiet"><Copy size={16} /> Copy</button>
                  <button onClick={handleDownload} className="btn btn-secondary"><Download size={16} /> Download PDF</button>
                </div>
                <article className="max-h-[36rem] overflow-y-auto p-6 sm:p-9">
                  <h2 className="border-b-2 border-ink pb-3 text-2xl font-bold">{doc.title || "Generated document"}</h2>
                  <p className="mb-5 mt-2 text-sm text-muted">{doc.type}</p>
                  <DocBody doc={doc} />
                </article>
              </>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
