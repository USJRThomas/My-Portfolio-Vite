import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { SendIcon } from "@/components/common/icons";

const MESSAGE_LIMIT = 500;

const inputClasses =
  "w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] transition-colors focus:outline-none focus:border-[var(--color-text-secondary)]";

const initialFormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export function ContactFormSection() {
  const [form, setForm] = useState(initialFormState);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(field: keyof typeof initialFormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // No backend is wired up yet — this just confirms the form works end to end.
    setSubmitted(true);
    setForm(initialFormState);
  }

  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">

      
      <div className="mx-auto max-w-2xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-[var(--color-text-primary)] sm:text-4xl">
          Contact Me
        </h1>
        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
          Fill out the form below to send me a message.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-[var(--color-text-primary)]">
                Name
              </label>
              <input
                id="name"
                type="text"
                required
                placeholder="John Doe"
                value={form.name}
                onChange={(event) => handleChange("name", event.target.value)}
                className={inputClasses}
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-[var(--color-text-primary)]">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                placeholder="john@example.com"
                value={form.email}
                onChange={(event) => handleChange("email", event.target.value)}
                className={inputClasses}
              />
            </div>
          </div>

          <div>
            <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-[var(--color-text-primary)]">
              Subject
            </label>
            <input
              id="subject"
              type="text"
              required
              placeholder="Project Inquiry"
              value={form.subject}
              onChange={(event) => handleChange("subject", event.target.value)}
              className={inputClasses}
            />
          </div>

          <div>
            <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-[var(--color-text-primary)]">
              Message
            </label>
            <div className="relative">
              <textarea
                id="message"
                required
                rows={5}
                maxLength={MESSAGE_LIMIT}
                placeholder="Tell me about your project..."
                value={form.message}
                onChange={(event) => handleChange("message", event.target.value)}
                className={`${inputClasses} resize-none pb-6`}
              />
              <span className="pointer-events-none absolute bottom-2.5 right-3 text-xs text-[var(--color-text-muted)]">
                {form.message.length}/{MESSAGE_LIMIT}
              </span>
            </div>
          </div>

          <Button type="submit" variant="primary" className="w-full gap-2">
            <SendIcon className="h-4 w-4" />
            Send Message
          </Button>

          {submitted && (
            <p className="text-center text-sm text-[var(--color-text-secondary)]" role="status">
              Thanks for reaching out — I'll get back to you soon.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
