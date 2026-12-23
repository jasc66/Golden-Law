"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { site, whatsappUrl } from "@/content";
import { t } from "@/i18n";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { AREA_UNSURE, CHANNELS, checkAnswers, inquirySchema, isEmail, URGENCY, type Channel, type Urgency } from "@/lib/inquiry-schema";

type Field = "area" | "urgency" | "answers" | "name" | "contact" | "channel" | "message" | "consent";
type Errors = Partial<Record<Field, string>>;
type Data = {
  area: string;
  urgency: Urgency | "";
  answers: Record<string, string>;
  name: string;
  contact: string;
  channel: Channel | "";
  message: string;
  consent: boolean;
  company: string;
};

/** Milisegundos desde que se abrió el formulario (para frenar envíos instantáneos de bots). */
const elapsedSince = (start: number) => Date.now() - start;

const STEP_FIELDS: Field[][] = [["area", "urgency"], ["answers"], ["name", "contact", "channel", "message", "consent"], []];
const TOTAL = STEP_FIELDS.length;

/**
 * Formulario por pasos (función smartForm). Los datos viven solo en memoria: nunca van a la URL,
 * al almacenamiento del navegador ni a la analítica. Cada paso es un grupo con su leyenda; al cambiar
 * de paso, el foco va al título del paso y el progreso se anuncia.
 */
export function SmartForm({ defaultArea = "" }: { defaultArea?: string }) {
  const id = useId();
  const startedAt = useRef(0);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Errors>({});
  const [answerErrors, setAnswerErrors] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error" | "rate">("idle");
  const [demo, setDemo] = useState(false);
  const [data, setData] = useState<Data>({ area: defaultArea, urgency: "", answers: {}, name: "", contact: "", channel: "", message: "", consent: false, company: "" });

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);
  useEffect(() => {
    if (moved.current) headingRef.current?.focus();
  }, [step]);
  useEffect(() => {
    if (status === "ok") doneRef.current?.focus();
  }, [status]);

  const area = site.areas.find((a) => a.slug === data.area);
  const questions = area?.intake ?? [];
  const set = <K extends keyof Data>(k: K, v: Data[K]) => setData((d) => ({ ...d, [k]: v }));
  const fid = (f: string) => `${id}-${f}`;
  const describedBy = (f: Field, extra?: string) => [errors[f] && `${fid(f)}-err`, extra].filter(Boolean).join(" ") || undefined;
  const input = "mt-2 block w-full min-h-12 border bg-transparent px-4 py-3 text-base text-fg placeholder:text-fg-3 focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
  const choice = "flex min-h-12 cursor-pointer items-center gap-3 border border-line-strong px-4 py-3 has-[:checked]:border-accent has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent";

  function validate(s: number): Errors {
    const next: Errors = {};
    const parsed = inquirySchema.safeParse({ ...data, elapsedMs: 0 });
    const fields = new Set(STEP_FIELDS[s]);
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const f = String(issue.path[0]) as Field;
        if (fields.has(f) && !next[f]) next[f] = f in t.smart.errors ? t.smart.errors[f as keyof typeof t.smart.errors] : t.form.errors[f as keyof typeof t.form.errors];
      }
    }
    if (fields.has("answers")) {
      const bad = checkAnswers(site.areas, data.area, data.answers);
      setAnswerErrors(bad);
      if (bad.length) next.answers = t.smart.errors.answers;
    }
    return next;
  }

  function go(to: number) {
    moved.current = true;
    setErrors({});
    setStep(to);
  }

  function next() {
    const errs = validate(step);
    setErrors(errs);
    if (Object.keys(errs).length) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    go(step + 1);
  }

  async function submit() {
    for (let s = 0; s < TOTAL - 1; s++) {
      const errs = validate(s);
      if (Object.keys(errs).length) {
        go(s);
        setErrors(errs);
        return;
      }
    }
    if (status === "sending") return;
    setStatus("sending");
    try {
      const res = await fetch("/api/consulta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, elapsedMs: elapsedSince(startedAt.current) }),
      });
      if (res.status === 429) return setStatus("rate");
      if (!res.ok) throw new Error(String(res.status));
      const json = (await res.json().catch(() => ({}))) as { demo?: boolean };
      setDemo(json.demo === true);
      setStatus("ok");
      track("submit_contact", { area: data.area || AREA_UNSURE });
    } catch {
      setStatus("error");
    }
  }

  if (status === "ok") {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="border border-success/60 p-8 focus:outline-none">
        <p className="heading text-3xl">{t.smart.sentTitle}</p>
        <p className="mt-3 text-fg-2">{demo ? t.form.demoSuccess : t.form.success}</p>
        {!demo && isEmail(data.contact) && <p className="mt-2 text-fg-2">{t.smart.sentEmail}</p>}
      </div>
    );
  }

  const errorList = (Object.keys(errors) as Field[]).filter((f) => errors[f]);
  const bookingHref = site.contact.bookingUrl ?? whatsappUrl();

  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); if (step < TOTAL - 1) next(); else submit(); }} className="flex flex-col gap-6">
      <div>
        <p className="label-mono text-fg-3" aria-hidden="true">{t.smart.progress(step + 1, TOTAL)}</p>
        <ol className="mt-3 grid grid-cols-4 gap-1" aria-hidden="true">
          {STEP_FIELDS.map((_, i) => <li key={i} className={cn("h-1", i <= step ? "bg-accent" : "bg-line-strong")} />)}
        </ol>
        <h3 ref={headingRef} tabIndex={-1} className="heading mt-5 text-2xl focus:outline-none">
          <span className="sr-only">{t.smart.progress(step + 1, TOTAL)}: </span>
          {t.smart.steps[step]}
        </h3>
      </div>

      {errorList.length > 0 && (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="border border-danger p-4 text-sm">
          <p className="font-medium text-danger">{t.form.errors.summary}</p>
          <ul className="mt-2 list-disc pl-5 text-fg-2">
            {errorList.map((f) => (
              <li key={f}><a href={`#${fid(f)}`} onClick={(ev) => { ev.preventDefault(); document.getElementById(fid(f))?.focus(); }} className="underline">{errors[f]}</a></li>
            ))}
          </ul>
        </div>
      )}

      {step === 0 && (
        <>
          <fieldset aria-describedby={describedBy("area")}>
            <legend className="label-mono text-fg-2">{t.smart.areaLegend} <span aria-hidden="true">*</span></legend>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {[...site.areas.map((a) => ({ value: a.slug, label: a.name })), { value: AREA_UNSURE, label: t.smart.areaUnsure }].map((o, i) => (
                <label key={o.value} className={choice}>
                  <input id={i === 0 ? fid("area") : undefined} type="radio" name="area" value={o.value} checked={data.area === o.value} onChange={() => setData((d) => ({ ...d, area: o.value, answers: {} }))} className="size-5 shrink-0 accent-[var(--accent)]" />
                  <span>{o.label}</span>
                </label>
              ))}
            </div>
            {errors.area && <p id={`${fid("area")}-err`} className="mt-2 text-sm text-danger">{errors.area}</p>}
          </fieldset>

          <fieldset aria-describedby={describedBy("urgency")}>
            <legend className="label-mono text-fg-2">{t.smart.urgencyLegend} <span aria-hidden="true">*</span></legend>
            <div className="mt-3 grid gap-2">
              {URGENCY.map((u, i) => (
                <label key={u} className={choice}>
                  <input id={i === 0 ? fid("urgency") : undefined} type="radio" name="urgency" value={u} checked={data.urgency === u} onChange={() => set("urgency", u)} className="size-5 shrink-0 accent-[var(--accent)]" />
                  <span>{t.smart.urgency[u]}</span>
                </label>
              ))}
            </div>
            {errors.urgency && <p id={`${fid("urgency")}-err`} className="mt-2 text-sm text-danger">{errors.urgency}</p>}
            {data.urgency === "urgente" && (
              <p className="mt-3 text-sm text-fg-2">
                {t.smart.urgentNotice} <a href={`tel:${site.contact.phone}`} className="underline">{site.contact.phoneDisplay}</a>
              </p>
            )}
          </fieldset>
        </>
      )}

      {step === 1 && (
        <div className="flex flex-col gap-6">
          <p className="text-fg-2">{questions.length ? t.smart.detailsIntro : t.smart.noDetails}</p>
          {questions.map((q, qi) => {
            const bad = answerErrors.includes(q.id);
            const qid = qi === 0 ? fid("answers") : fid(`q-${q.id}`);
            const hintId = q.hint ? `${qid}-hint` : undefined;
            const label = <>{q.label} {q.required ? <span aria-hidden="true">*</span> : <span className="normal-case text-fg-3">({t.smart.optional})</span>}</>;
            return q.type === "choice" ? (
              <fieldset key={q.id} aria-describedby={hintId} aria-invalid={bad || undefined}>
                <legend className="label-mono text-fg-2">{label}</legend>
                {q.hint && <p id={hintId} className="mt-1 text-sm text-fg-3">{q.hint}</p>}
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {q.options?.map((o, oi) => (
                    <label key={o} className={cn(choice, bad && "border-danger")}>
                      <input id={oi === 0 ? qid : undefined} type="radio" name={`q-${q.id}`} value={o} checked={data.answers[q.id] === o} required={q.required}
                        onChange={() => set("answers", { ...data.answers, [q.id]: o })} className="size-5 shrink-0 accent-[var(--accent)]" />
                      <span>{o}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ) : (
              <div key={q.id}>
                <label htmlFor={qid} className="label-mono text-fg-2">{label}</label>
                {q.hint && <p id={hintId} className="mt-1 text-sm text-fg-3">{q.hint}</p>}
                <input id={qid} maxLength={200} value={data.answers[q.id] ?? ""} required={q.required} aria-invalid={bad || undefined} aria-describedby={hintId}
                  onChange={(e) => set("answers", { ...data.answers, [q.id]: e.target.value })} className={cn(input, bad ? "border-danger" : "border-line-strong")} />
              </div>
            );
          })}
        </div>
      )}

      {step === 2 && (
        <>
          <p className="border-l-2 border-accent pl-4 text-sm text-fg-2">{t.smart.warning}</p>
          <div>
            <label htmlFor={fid("name")} className="label-mono text-fg-2">{t.form.name} <span aria-hidden="true">*</span></label>
            <input id={fid("name")} autoComplete="name" value={data.name} onChange={(e) => set("name", e.target.value)} required aria-required="true" aria-invalid={!!errors.name} aria-describedby={describedBy("name")} className={cn(input, errors.name ? "border-danger" : "border-line-strong")} />
            {errors.name && <p id={`${fid("name")}-err`} className="mt-2 text-sm text-danger">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor={fid("contact")} className="label-mono text-fg-2">{t.form.contact} <span aria-hidden="true">*</span></label>
            <input id={fid("contact")} value={data.contact} onChange={(e) => set("contact", e.target.value)} required aria-required="true" aria-invalid={!!errors.contact} aria-describedby={describedBy("contact", `${fid("contact")}-hint`)} className={cn(input, errors.contact ? "border-danger" : "border-line-strong")} />
            <p id={`${fid("contact")}-hint`} className="mt-2 text-sm text-fg-3">Ej.: {site.contact.phoneDisplay} o nombre@correo.com</p>
            {errors.contact && <p id={`${fid("contact")}-err`} className="mt-1 text-sm text-danger">{errors.contact}</p>}
          </div>
          <fieldset aria-describedby={describedBy("channel", `${fid("channel")}-hint`)}>
            <legend className="label-mono text-fg-2">{t.smart.channelLegend} <span aria-hidden="true">*</span></legend>
            <p id={`${fid("channel")}-hint`} className="mt-1 text-sm text-fg-3">{t.smart.channelHint}</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {CHANNELS.map((c, i) => (
                <label key={c} className={choice}>
                  <input id={i === 0 ? fid("channel") : undefined} type="radio" name="channel" value={c} checked={data.channel === c} onChange={() => set("channel", c)} className="size-5 shrink-0 accent-[var(--accent)]" />
                  <span>{t.smart.channel[c]}</span>
                </label>
              ))}
            </div>
            {errors.channel && <p id={`${fid("channel")}-err`} className="mt-2 text-sm text-danger">{errors.channel}</p>}
          </fieldset>
          <div>
            <label htmlFor={fid("message")} className="label-mono text-fg-2">{t.smart.messageLabel} <span aria-hidden="true">*</span></label>
            <p id={`${fid("message")}-hint`} className="mt-1 text-sm text-fg-3">{t.smart.messageHint}</p>
            <textarea id={fid("message")} rows={4} maxLength={2000} value={data.message} onChange={(e) => set("message", e.target.value)} required aria-required="true" aria-invalid={!!errors.message} aria-describedby={describedBy("message", `${fid("message")}-hint`)} className={cn(input, "resize-y", errors.message ? "border-danger" : "border-line-strong")} />
            {errors.message && <p id={`${fid("message")}-err`} className="mt-2 text-sm text-danger">{errors.message}</p>}
          </div>
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor={fid("company")}>Empresa</label>
            <input id={fid("company")} tabIndex={-1} autoComplete="off" value={data.company} onChange={(e) => set("company", e.target.value)} />
          </div>
          <div>
            <div className="flex items-start gap-3">
              <input id={fid("consent")} type="checkbox" checked={data.consent} onChange={(e) => set("consent", e.target.checked)} required aria-required="true" aria-invalid={!!errors.consent} aria-describedby={describedBy("consent")} className="mt-0.5 size-6 shrink-0 accent-[var(--accent)]" />
              <label htmlFor={fid("consent")} className="text-sm leading-relaxed text-fg-2">
                {t.form.consent} <Link href="/legal/privacidad" className="underline">Ver política</Link>.
              </label>
            </div>
            {errors.consent && <p id={`${fid("consent")}-err`} className="mt-2 text-sm text-danger">{errors.consent}</p>}
          </div>
        </>
      )}

      {step === 3 && (
        <div className="flex flex-col gap-4">
          <p className="text-fg-2">{t.smart.summaryIntro}</p>
          <dl className="divide-y divide-line border-y border-line">
            {[
              { label: t.smart.steps[0], value: `${data.area === AREA_UNSURE ? t.smart.areaUnsure : area?.name ?? ""} · ${data.urgency ? t.smart.urgency[data.urgency] : ""}`, to: 0 },
              ...(questions.some((q) => data.answers[q.id]) ? [{ label: t.smart.steps[1], value: questions.filter((q) => data.answers[q.id]).map((q) => `${q.label}: ${data.answers[q.id]}`).join(" · "), to: 1 }] : []),
              { label: t.smart.steps[2], value: `${data.name} · ${data.contact} · ${data.channel ? t.smart.channel[data.channel] : ""}`, to: 2 },
              { label: t.smart.messageLabel, value: data.message, to: 2 },
            ].map((row) => (
              <div key={row.label} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-start sm:gap-6">
                <dt className="label-mono shrink-0 text-fg-3 sm:w-40">{row.label}</dt>
                <dd className="min-w-0 flex-1 break-words text-fg">{row.value}</dd>
                <dd><button type="button" onClick={() => go(row.to)} className="text-sm underline">{t.smart.edit}<span className="sr-only">: {row.label}</span></button></dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        {step > 0 && <button type="button" onClick={() => go(step - 1)} className="btn btn-ghost">{t.smart.back}</button>}
        <button type="submit" aria-disabled={status === "sending"} className="btn btn-primary aria-disabled:cursor-wait aria-disabled:opacity-60">
          {step < TOTAL - 1 ? t.smart.next : status === "sending" ? t.form.sending : t.form.submit}
        </button>
        {step === TOTAL - 1 && (
          <a href={bookingHref} target="_blank" rel="noopener" onClick={() => track("click_book")} className="text-sm underline">
            {t.smart.preferBooking}<span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>
        )}
      </div>
      <div role="status" className="sr-only">{status === "sending" && t.form.sending}</div>
      <div aria-live="assertive" className="text-sm text-danger">
        {status === "error" && t.form.error}
        {status === "rate" && t.smart.rateLimited}
      </div>
    </form>
  );
}
