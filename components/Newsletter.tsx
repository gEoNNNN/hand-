"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, Check, Copy, Mail } from "lucide-react";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DISCOUNT_CODE = "CASAMARE10";

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // încercăm metoda alternativă mai jos
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "0";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand("copy");
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const copyTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    };
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = email.trim();

    if (!value) {
      setStatus("error");
      setErrorMessage("Te rugăm să introduci adresa ta de e-mail.");
      inputRef.current?.focus();
      return;
    }

    if (!EMAIL_REGEX.test(value)) {
      setStatus("error");
      setErrorMessage("Adresa de e-mail nu pare completă. Verifică să conțină „@” și domeniul.");
      inputRef.current?.focus();
      return;
    }

    setStatus("success");
    setErrorMessage("");
  };

  const handleCopy = async () => {
    const success = await copyText(DISCOUNT_CODE);
    if (!success) return;
    setCopied(true);
    if (copyTimer.current) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <section id="newsletter" className="newsletter" aria-labelledby="newsletter-title">
      <div className="patternOverlay patternCream newsletterPattern" aria-hidden="true" />
      <div className="container newsletterGrid">
        <div className="newsletterCopy">
          <p className="eyebrow eyebrowLight">Scrisori de acasă</p>
          <h2 id="newsletter-title" className="newsletterTitle">
            Primești <em>10%</em> la prima comandă.
          </h2>
          <p>
            Abonează-te la newsletter și afli primele despre edițiile limitate, meșterițele noastre
            și poveștile din spatele fiecărei piese.
          </p>
        </div>

        <div className="newsletterFormWrap">
          {status === "success" ? (
            <div className="newsletterSuccess" role="status">
              <span className="successIcon" aria-hidden="true">
                <Check size={22} strokeWidth={2} />
              </span>
              <div>
                <h3>Bine ai venit în familie!</h3>
                <p>Codul tău de 10% reducere este:</p>
                <div className="discountCode">
                  <strong>{DISCOUNT_CODE}</strong>
                  <button
                    type="button"
                    className="copyButton"
                    onClick={handleCopy}
                    aria-label={`Copiază codul de reducere ${DISCOUNT_CODE}`}
                  >
                    {copied ? (
                      <Check size={15} strokeWidth={2} aria-hidden="true" />
                    ) : (
                      <Copy size={15} strokeWidth={1.7} aria-hidden="true" />
                    )}
                    {copied ? "Copiat!" : "Copiază codul"}
                  </button>
                </div>
                <p className="formNote">
                  Valabil 30 de zile la prima comandă. Îl poți introduce la finalizarea comenzii.
                </p>
              </div>
            </div>
          ) : (
            <form className="newsletterForm" onSubmit={handleSubmit} noValidate>
              <label htmlFor="newsletter-email" className="formLabel">
                Adresa ta de e-mail
              </label>
              <div className={`inputGroup${status === "error" ? " hasError" : ""}`}>
                <Mail size={18} strokeWidth={1.6} aria-hidden="true" />
                <input
                  ref={inputRef}
                  id="newsletter-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="nume@exemplu.md"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (status === "error") {
                      setStatus("idle");
                      setErrorMessage("");
                    }
                  }}
                  aria-invalid={status === "error"}
                  aria-describedby={
                    status === "error" ? "newsletter-error newsletter-note" : "newsletter-note"
                  }
                  required
                />
                <button type="submit" className="btn btnPrimary newsletterSubmit">
                  Mă abonez
                  <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
                </button>
              </div>
              {status === "error" ? (
                <p id="newsletter-error" className="formError" role="alert">
                  {errorMessage}
                </p>
              ) : null}
              <p id="newsletter-note" className="formNote">
                Nu trimitem spam. Te poți dezabona oricând, cu un singur clic.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
