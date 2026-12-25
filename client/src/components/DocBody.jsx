// Renders a generated document: numbered steps when present, plain text otherwise.
const DocBody = ({ doc }) => {
  if (!doc.structuredSteps?.length) {
    return (
      <div className="whitespace-pre-wrap text-sm leading-7">
        {doc.content || "This document has no content."}
      </div>
    );
  }

  return (
    <ol className="space-y-5">
      {doc.structuredSteps.map((step, i) => (
        <li key={i} className="text-sm">
          <h3 className="font-bold text-brand">
            {step.step}. {step.title || step.description}
          </h3>
          {step.title && step.description && <p className="mt-1 leading-6">{step.description}</p>}
          <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
            {step.role && <span><b>Role:</b> {step.role}</span>}
            {step.duration && <span><b>Duration:</b> {step.duration}</span>}
          </div>
          {step.warning && (
            <p className="mt-2 rounded bg-mark px-2 py-1 text-xs">⚠ {step.warning}</p>
          )}
        </li>
      ))}
    </ol>
  );
};

export default DocBody;
