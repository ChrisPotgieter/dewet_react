import { useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";
import "./ContactForm.css";

const FIELDS = [
  { name: "firstName", type: "text", placeholder: "First Name *" },
  { name: "lastName", type: "text", placeholder: "Last Name *" },
  { name: "email", type: "email", placeholder: "Email *" },
  { name: "phone", type: "tel", placeholder: "Phone Number *" },
] as const;

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    e.currentTarget.reset();
  };

  return (
    <div className="contact-form-wrap">
      <div className="contact-eyebrow">
        <span className="contact-eyebrow-text">Let&apos;s Chat</span>
        <span className="contact-eyebrow-line" />
      </div>

      <h2 className="contact-title">
        <span className="contact-title-line">Start the</span>
        <span className="contact-title-line contact-title-red">Conversation</span>
      </h2>

      <p className="contact-subtitle">
        Have a story to tell or a project in mind? Share the details below and let&apos;s bring your vision to screen.
      </p>

      <form className="contact-form" onSubmit={handleSubmit} onChange={() => submitted && setSubmitted(false)}>
        <div className="form-grid">
          {FIELDS.map((field) => (
            <input
              key={field.name}
              name={field.name}
              type={field.type}
              placeholder={field.placeholder}
              required
              className="contact-input"
            />
          ))}
          <textarea
            name="message"
            rows={4}
            placeholder="Message *"
            required
            className="contact-input contact-textarea"
          />
        </div>

        <div className="contact-actions">
          <button type="submit" className="contact-submit">
            Let&apos;s Connect <ArrowRight size={16} />
          </button>

          {submitted && (
            <span className="contact-sent" role="status">
              <Check size={16} /> Message received — we&apos;ll be in touch soon.
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
