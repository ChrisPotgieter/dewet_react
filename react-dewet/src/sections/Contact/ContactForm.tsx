import { useState, type ChangeEvent, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";
import "./ContactForm.css";

type FieldName = "firstName" | "lastName" | "email" | "phone" | "message";
type FormValues = Record<FieldName, string>;
type FormErrors = Partial<Record<FieldName, string>>;

const FIELDS = [
  { name: "firstName", type: "text", placeholder: "First Name *", autoComplete: "given-name" },
  { name: "lastName", type: "text", placeholder: "Last Name *", autoComplete: "family-name" },
  { name: "email", type: "email", placeholder: "Email *", autoComplete: "email" },
  { name: "phone", type: "tel", placeholder: "Phone Number *", autoComplete: "tel" },
] as const;

const EMPTY_FORM: FormValues = { firstName: "", lastName: "", email: "", phone: "", message: "" };

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.firstName.trim()) errors.firstName = "First name is required.";
  if (!values.lastName.trim()) errors.lastName = "Last name is required.";

  if (!values.email.trim()) errors.email = "Email is required.";
  else if (!/\S+@\S+\.\S+/.test(values.email)) errors.email = "Enter a valid email address.";

  if (!values.phone.trim()) errors.phone = "Phone number is required.";
  else if (!/^[0-9+\-\s()]+$/.test(values.phone)) errors.phone = "Enter a valid phone number.";

  if (!values.message.trim()) errors.message = "Please enter a message.";

  return errors;
}

export default function ContactForm() {
  const [values, setValues] = useState<FormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const name = e.target.name as FieldName;
    const { value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    // Clear a field's error as soon as the user edits it.
    setErrors((prev) => (prev[name] ? { ...prev, [name]: undefined } : prev));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted(true);
    setValues(EMPTY_FORM);
  };

  const fieldProps = (name: FieldName) => ({
    name,
    value: values[name],
    onChange: handleChange,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
    className: `contact-input${errors[name] ? " contact-input-invalid" : ""}`,
  });

  const renderError = (name: FieldName) =>
    errors[name] ? (
      <p className="contact-error" id={`contact-${name}-error`} role="alert">
        {errors[name]}
      </p>
    ) : null;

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

      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          {FIELDS.map((field) => (
            <div className="contact-field" key={field.name}>
              <input
                {...fieldProps(field.name)}
                type={field.type}
                placeholder={field.placeholder}
                autoComplete={field.autoComplete}
              />
              {renderError(field.name)}
            </div>
          ))}

          <div className="contact-field contact-field-wide">
            <textarea
              {...fieldProps("message")}
              rows={4}
              placeholder="Message *"
              className={`contact-input contact-textarea${errors.message ? " contact-input-invalid" : ""}`}
            />
            {renderError("message")}
          </div>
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
