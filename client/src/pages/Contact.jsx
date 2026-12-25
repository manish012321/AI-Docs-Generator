import  { useState } from 'react'
import Header from '../components/Header'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "", email: "", subject: "", message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  const inputs = [
    { name: "name", label: "Your name", type: "text" },
    { name: "email", label: "Your email", type: "email" },
    { name: "subject", label: "Subject", type: "text" },
  ];

  return (
    <div className="min-h-screen">
      <Header />

      <main className="mx-auto grid max-w-5xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <h1 className="page-title">Contact us</h1>
          <p className="mt-3 text-lg text-muted">
            Questions about AI Docs Generator? Send a message and we'll reply as soon as we can.
          </p>
          <dl className="mt-8 space-y-4">
            <div>
              <dt className="text-sm text-muted">Email</dt>
              <dd><a className="font-semibold hover:text-brand" href="mailto:manishsuriyal21@gmail.com">manishsuriyal21@gmail.com</a></dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Phone</dt>
              <dd><a className="font-semibold hover:text-brand" href="tel:+919411393411">+91 9411393411</a></dd>
            </div>
          </dl>
        </div>

        <form onSubmit={handleSubmit} className="panel space-y-4 p-6 shadow-sheet sm:p-8">
          {inputs.map(({ name, label, type }) => (
            <label key={name} className="block text-sm font-semibold">
              {label}
              <input type={type} name={name} value={formData[name]} onChange={handleChange} required className="field mt-1.5 font-normal" />
            </label>
          ))}
          <label className="block text-sm font-semibold">
            Message
            <textarea name="message" rows="5" value={formData.message} onChange={handleChange} required className="field mt-1.5 font-normal" />
          </label>
          <button type="submit" disabled={status === "sending"} className="btn btn-primary btn-lg w-full">
            {status === "sending" ? "Sending..." : "Send message"}
          </button>
          {status === "success" && <p role="status" className="text-center font-medium text-brand">Message sent.</p>}
          {status === "error" && <p role="alert" className="text-center font-medium text-danger">Message not sent. Please try again.</p>}
        </form>
      </main>
    </div>
  );
};

export default Contact;
