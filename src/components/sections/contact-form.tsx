"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CircleAlert, CheckCircle2, LoaderCircle, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { profile } from "@/data/portfolio";
import { buttonVariants } from "@/components/ui/button";
import {
  CONTACT_LIMITS,
  buildMailto,
  validateContact,
  type ContactErrors,
  type ContactPayload,
} from "@/lib/contact";
import { cn } from "@/lib/utils";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "mailto" }
  | { kind: "error"; message: string };

const fieldClass =
  "w-full rounded-xl border border-border bg-background/70 px-3.5 py-3 text-[15px] text-foreground placeholder:text-muted-foreground/60 transition-[border-color,box-shadow] focus:border-rose focus:shadow-[0_0_0_4px_var(--glow)] focus:outline-none aria-[invalid=true]:border-rose";

export function ContactForm() {
  const [values, setValues] = useState<ContactPayload>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const update = (key: keyof ContactPayload) => (value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { data, errors: found } = validateContact(values);
    setErrors(found);
    if (!data) return;

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus({ kind: "sent" });
        setValues({ name: "", email: "", message: "" });
        return;
      }
      if (res.status === 422) {
        const json = (await res.json()) as { errors?: ContactErrors };
        setErrors(json.errors ?? {});
        setStatus({ kind: "idle" });
        return;
      }
    } catch {
      /* network failure → mailto fallback below */
    }
    // Delivery not configured or failed: hand off to the visitor's mail client.
    window.location.href = buildMailto(profile.email, data);
    setStatus({ kind: "mailto" });
  };

  const fields: {
    key: keyof ContactPayload;
    label: string;
    type: "text" | "email" | "textarea";
    autoComplete: string;
    placeholder: string;
  }[] = [
    { key: "name", label: "Name", type: "text", autoComplete: "name", placeholder: "Ada Lovelace" },
    { key: "email", label: "Email", type: "email", autoComplete: "email", placeholder: "ada@company.com" },
    { key: "message", label: "Message", type: "textarea", autoComplete: "off", placeholder: "Tell me about the thing you want to build…" },
  ];

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-4" aria-label="Contact form">
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((f) => {
          const id = `contact-${f.key}`;
          const errId = `${id}-error`;
          const err = errors[f.key];
          const common = {
            id,
            name: f.key,
            value: values[f.key],
            placeholder: f.placeholder,
            autoComplete: f.autoComplete,
            maxLength: CONTACT_LIMITS[f.key],
            "aria-invalid": err ? true : undefined,
            "aria-describedby": err ? errId : undefined,
            className: fieldClass,
          } as const;
          return (
            <div key={f.key} className={cn("flex flex-col gap-1.5", f.type === "textarea" && "sm:col-span-2")}>
              <label htmlFor={id} className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                {f.label}
              </label>
              {f.type === "textarea" ? (
                <textarea {...common} rows={5} onChange={(e) => update(f.key)(e.target.value)} className={cn(fieldClass, "resize-y")} />
              ) : (
                <input {...common} type={f.type} onChange={(e) => update(f.key)(e.target.value)} />
              )}
              <AnimatePresence initial={false}>
                {err ? (
                  <motion.p
                    id={errId}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex items-center gap-1.5 text-[13px] text-rose"
                  >
                    <CircleAlert className="size-3.5" aria-hidden />
                    {err}
                  </motion.p>
                ) : null}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={status.kind === "sending"} className={buttonVariants()}>
          {status.kind === "sending" ? (
            <LoaderCircle className="animate-spin" aria-hidden />
          ) : (
            <Send aria-hidden />
          )}
          {status.kind === "sending" ? "Sending…" : "Send message"}
        </button>
        <p role="status" aria-live="polite" className="text-sm text-muted-foreground">
          {status.kind === "sent" ? (
            <span className="inline-flex items-center gap-1.5 font-hand text-xl text-foreground">
              <CheckCircle2 className="size-4" aria-hidden /> Thanks — I&apos;ll get back to you soon.
            </span>
          ) : null}
          {status.kind === "mailto" ? "Opening your email app with the message pre-filled ✉️" : null}
          {status.kind === "error" ? status.message : null}
        </p>
      </div>
    </form>
  );
}
