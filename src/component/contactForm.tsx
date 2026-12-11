import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";

const fieldBase =
  "w-full rounded-none border-0 border-b-2 border-line bg-transparent px-1 text-lg text-ink outline-none transition-colors placeholder:text-ink-soft/50 focus:border-kumkum";
const inputClass = `${fieldBase} h-12`;
const textareaClass = `${fieldBase} resize-none py-2`;

const labelClass = "block font-serif text-lg italic text-ink-soft";

export default function ContactForm() {
  const form = useRef<HTMLFormElement | null>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<null | "success" | "error">(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.current) return;

    setLoading(true);
    setStatus(null);
    setErrorMessage(null);

    emailjs
      .sendForm("service_lz2t0d8", "template_rs1y17a", form.current, {
        publicKey: "nedFjalZ23r9TMb6Z",
      })
      .then(
        () => {
          setLoading(false);
          setStatus("success");
          form.current?.reset();
        },
        (error) => {
          setLoading(false);
          setStatus("error");
          setErrorMessage(error?.text ?? "Something went wrong. Please try again.");
        }
      ).finally(() => {
        setTimeout(() => {
          setStatus(null);
          setErrorMessage(null);
        }, 5000);
      });
  };

  return (
    <form ref={form} onSubmit={sendEmail} aria-live="polite" className="flex flex-col gap-7">
      <div>
        <label className={labelClass}>
          Your name
        </label>
        <input
          type="text"
          name="user_name"
          required
          placeholder="Arjun Sharma"
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass}>
          Your email
        </label>
        <input
          type="email"
          name="user_email"
          required
          placeholder="you@example.com"
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass}>
          Your message
        </label>
        <textarea
          name="user_message"
          required
          rows={5}
          placeholder="Tell me about your project..."
          className={textareaClass}
        />
      </div>

      <div className="flex items-center justify-between gap-4 flex-wrap">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-full bg-kumkum px-7 py-3 font-semibold text-[#fff6e5] shadow-[0_12px_30px_-12px_var(--kumkum)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 size={15} className="animate-spin" />
              Sending…
            </>
          ) : (
            <>
              <Send size={15} />
              Send message
            </>
          )}
        </button>

        <div className="min-h-[20px]">
          {status === "success" && (
            <div className="flex items-center gap-2 text-sm font-semibold text-peacock">
              <CheckCircle2 size={15} />
              Message sent, thank you!
            </div>
          )}
          {status === "error" && (
            <div className="flex items-center gap-2 text-sm font-semibold text-kumkum">
              <AlertCircle size={15} />
              {errorMessage}
            </div>
          )}
        </div>
      </div>
    </form>
  );
}
