import { useState, useEffect, useMemo } from "react";
import api from "../api/axios.js";
import Header from "../components/Header.jsx";
import { toast } from "react-toastify"
import { File, Plus, Search, Trash, Download, X } from "lucide-react";

import DocBody from "../components/DocBody.jsx";
import { Link } from "react-router-dom";

const DocsList = () => {
  const [docs, setDocs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeType, setActiveType] = useState("All");
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [deletingId, setDeletingId] = useState(null);


  useEffect(() => {
    const fetchDocs = async () => {
      try {
        const res = await api.get("/generate-docs");
        setDocs(res.data.documents || []);
      } catch (err) {
        console.error("Failed to load documents:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDocs();
  }, []);

  
const handleDelete = async (id) => {
   setDeletingId(id);

  try {
    await api.delete(`/generate-docs/${id}`);
    setDocs((prev) => prev.filter((d) => d._id !== id));
    if (selectedDoc?._id === id) setSelectedDoc(null);
    toast.success("Document deleted");
  } catch (err) {
    console.error(err);
    toast.error(
      err?.response?.data?.message || err.message || "Delete failed"
    );
  } finally {
    setDeletingId(null);
  }
};

 
  const handleDownload = async (doc) => {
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
      alert("Failed to download PDF.");
    }
  };

  
  const thisWeekCount = useMemo(() => {
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return docs.filter((d) => new Date(d.createdAt) > weekAgo).length;
  }, [docs]);

  
  const DOC_TYPES = [
    "All",
    "Resume / CV",
    "SOP",
    "Notes",
    "Reports",
    "Study Material",
    "Articles",
    "Meeting Notes",
    "Project Documentation",
  ];

  const filteredDocs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return docs.filter((d) => {
      const matchesType = activeType === "All" || d.type === activeType;
      const matchesSearch =
        !q ||
        d.title?.toLowerCase().includes(q) ||
        d.rawTranscript?.toLowerCase().includes(q);
      return matchesType && matchesSearch;
    });
  }, [docs, search, activeType]);

  return (
    <div className="min-h-screen">
      <Header />

      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="page-title">My documents</h1>
            <p className="mt-2 text-muted">
              {loading ? "Loading..." : `${docs.length} saved, ${thisWeekCount} created this week`}
            </p>
          </div>
          <Link to="/dashboard" className="btn btn-primary"><Plus size={16} /> New document</Link>
        </div>

        <div className="relative mt-8">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title or notes"
            aria-label="Search documents"
            className="field !px-11"
          />
          {search && (
            <button onClick={() => setSearch("")} aria-label="Clear search" className="absolute right-4 top-1/2 -translate-y-1/2 text-muted">
              <X size={16} />
            </button>
          )}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {DOC_TYPES.map((type) => {
            const count = type === "All" ? docs.length : docs.filter((d) => d.type === type).length;
            return (
              <button key={type} className="chip" aria-pressed={activeType === type} onClick={() => setActiveType(type)}>
                {type}
                {count > 0 && <span className="ml-1.5 opacity-60">{count}</span>}
              </button>
            );
          })}
        </div>

        {!loading && filteredDocs.length === 0 && (
          <div className="panel mt-6 p-10 text-center">
            <File size={32} className="mx-auto text-brand" />
            <h2 className="mt-3 text-lg font-bold">
              {docs.length === 0 ? "No documents yet" : "No matching documents"}
            </h2>
            <p className="mt-1 text-sm text-muted">
              {docs.length === 0 ? "Documents you generate are saved here." : "Try a different search or filter."}
            </p>
            {docs.length === 0 && (
              <Link to="/dashboard" className="btn btn-primary mt-5">Create your first document</Link>
            )}
          </div>
        )}

        {filteredDocs.length > 0 && (
          <ul className="panel mt-6 divide-y divide-line overflow-hidden">
            {filteredDocs.map((doc) => (
              <li key={doc._id} className="flex items-center gap-2 pr-3 hover:bg-brand-soft/50">
                <button onClick={() => setSelectedDoc(doc)} className="flex min-w-0 flex-1 items-center gap-4 p-4 text-left">
                  <File size={20} className="shrink-0 text-brand" />
                  <span className="min-w-0">
                    <span className="block truncate font-semibold">{doc.title}</span>
                    <span className="block text-sm text-muted">
                      {doc.type}, {new Date(doc.createdAt).toLocaleDateString()}
                      {doc.structuredSteps?.length > 0 && `, ${doc.structuredSteps.length} steps`}
                    </span>
                  </span>
                </button>
                <button onClick={() => handleDownload(doc)} aria-label={`Download ${doc.title}`} title="Download PDF" className="btn btn-quiet !px-2.5">
                  <Download size={17} />
                </button>
                <button
                  onClick={() => handleDelete(doc._id)}
                  disabled={deletingId === doc._id}
                  aria-label={`Delete ${doc.title}`}
                  title="Delete"
                  className="btn !px-2.5 text-muted hover:text-danger"
                >
                  <Trash size={17} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </main>

      {selectedDoc && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4" onClick={() => setSelectedDoc(null)}>
          <div className="panel flex max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-end gap-2 border-b border-line p-3">
              <button onClick={() => handleDownload(selectedDoc)} className="btn btn-primary">
                <Download size={16} /> Download PDF
              </button>
              <button onClick={() => setSelectedDoc(null)} aria-label="Close" className="btn btn-quiet !px-2.5">
                <X size={18} />
              </button>
            </div>
            <article className="overflow-y-auto p-6 sm:p-10">
              <h2 className="border-b-2 border-ink pb-3 text-2xl font-bold">{selectedDoc.title}</h2>
              <p className="mb-5 mt-2 text-sm text-muted">{selectedDoc.type}</p>
              <DocBody doc={selectedDoc} />
            </article>
          </div>
        </div>
      )}
    </div>
  );
};

export default DocsList;
