"use client";

import { useId, useRef, useState, type FormEvent } from "react";

import Section from "./Section";
import Reveal from "./Reveal";
import {
  AlertIcon,
  ArrowUpRight,
  CheckIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  SpinnerIcon,
} from "./Icons";
import {
  CONTACT_LIMITS,
  validateContact,
  type ContactErrors,
  type ContactField,
} from "@/lib/contact";
import { contactChannels, siteConfig } from "@/lib/site";
import styles from "./Contact.module.css";

type Status =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success"; message: string }
  | { state: "error"; message: string };

const EMPTY = { name: "", email: "", subject: "", message: "", website: "" };

export default function Contact() {
  const formId = useId();
  const [values, setValues] = useState({ ...EMPTY });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const honeypotRef = useRef<HTMLInputElement | null>(null);

  const fieldId = (field: ContactField | "website") => `${formId}-${field}`;
  const errorId = (field: ContactField) => `${formId}-${field}-error`;

  const update = (field: ContactField) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const value = event.target.value;
    setValues((current) => ({ ...current, [field]: value }));

    // Clear the error as soon as the field becomes valid again.
    if (errors[field]) {
      const next = validateContact({ ...values, [field]: value });
      setErrors((current) => ({ ...current, [field]: next.errors[field] }));
    }
  };

  const handleBlur = (field: ContactField) => () => {
    const next = validateContact(values);
    setErrors((current) => ({ ...current, [field]: next.errors[field] }));
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const { values: clean, errors: found, isValid } = validateContact(values);
    if (!isValid) {
      setErrors(found);
      setStatus({ state: "idle" });
      // Move focus to the first field with a problem.
      const firstField = (Object.keys(found) as ContactField[])[0];
      if (firstField) document.getElementById(fieldId(firstField))?.focus();
      return;
    }

    setStatus({ state: "submitting" });
    setErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...clean, website: honeypotRef.current?.value ?? "" }),
      });

      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; message?: string; errors?: ContactErrors }
        | null;

      if (response.ok && data?.ok) {
        setStatus({
          state: "success",
          message: data.message ?? "Thanks — your message was sent.",
        });
        setValues({ ...EMPTY });
        return;
      }

      if (data?.errors) setErrors(data.errors);
      setStatus({
        state: "error",
        message:
          data?.message ??
          "Your message could not be sent. Please try again, or reach out on GitHub.",
      });
    } catch {
      setStatus({
        state: "error",
        message:
          "Network error — the message was not sent. Please check your connection and try again.",
      });
    }
  };

  const isSubmitting = status.state === "submitting";

  return (
    <Section
      id="contact"
      eyebrow="05 — Contact"
      title="Let's build something."
      lead="Open to internships, junior developer roles and collaboration on practical projects. Send a message below, or reach me on GitHub."
    >
      <div className={styles.layout}>
        <Reveal className={styles.formWrap}>
          <form className={styles.form} onSubmit={onSubmit} noValidate>
            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor={fieldId("name")} className={styles.label}>
                  Name
                </label>
                <input
                  id={fieldId("name")}
                  name="name"
                  type="text"
                  autoComplete="name"
                  className={styles.input}
                  value={values.name}
                  onChange={update("name")}
                  onBlur={handleBlur("name")}
                  maxLength={CONTACT_LIMITS.name.max}
                  aria-invalid={errors.name ? "true" : "false"}
                  aria-describedby={errors.name ? errorId("name") : undefined}
                  required
                  placeholder="Your name"
                />
                {errors.name ? (
                  <p id={errorId("name")} className={styles.error}>
                    <AlertIcon size={13} />
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div className={styles.field}>
                <label htmlFor={fieldId("email")} className={styles.label}>
                  Email
                </label>
                <input
                  id={fieldId("email")}
                  name="email"
                  type="email"
                  autoComplete="email"
                  className={styles.input}
                  value={values.email}
                  onChange={update("email")}
                  onBlur={handleBlur("email")}
                  maxLength={CONTACT_LIMITS.email.max}
                  aria-invalid={errors.email ? "true" : "false"}
                  aria-describedby={errors.email ? errorId("email") : undefined}
                  required
                  placeholder="you@example.com"
                />
                {errors.email ? (
                  <p id={errorId("email")} className={styles.error}>
                    <AlertIcon size={13} />
                    {errors.email}
                  </p>
                ) : null}
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor={fieldId("subject")} className={styles.label}>
                Subject
              </label>
              <input
                id={fieldId("subject")}
                name="subject"
                type="text"
                className={styles.input}
                value={values.subject}
                onChange={update("subject")}
                onBlur={handleBlur("subject")}
                maxLength={CONTACT_LIMITS.subject.max}
                aria-invalid={errors.subject ? "true" : "false"}
                aria-describedby={errors.subject ? errorId("subject") : undefined}
                required
                placeholder="What is this about?"
              />
              {errors.subject ? (
                <p id={errorId("subject")} className={styles.error}>
                  <AlertIcon size={13} />
                  {errors.subject}
                </p>
              ) : null}
            </div>

            <div className={styles.field}>
              <label htmlFor={fieldId("message")} className={styles.label}>
                Message
              </label>
              <textarea
                id={fieldId("message")}
                name="message"
                rows={6}
                className={`${styles.input} ${styles.textarea}`}
                value={values.message}
                onChange={update("message")}
                onBlur={handleBlur("message")}
                maxLength={CONTACT_LIMITS.message.max}
                aria-invalid={errors.message ? "true" : "false"}
                aria-describedby={errors.message ? errorId("message") : undefined}
                required
                placeholder="Tell me a little about the role, project or idea."
              />
              <div className={styles.fieldFoot}>
                {errors.message ? (
                  <p id={errorId("message")} className={styles.error}>
                    <AlertIcon size={13} />
                    {errors.message}
                  </p>
                ) : (
                  <span />
                )}
                <span className={styles.counter} aria-hidden="true">
                  {values.message.length}/{CONTACT_LIMITS.message.max}
                </span>
              </div>
            </div>

            {/* Honeypot: hidden from people, filled by bots. */}
            <div className={styles.honeypot} aria-hidden="true">
              <label htmlFor={fieldId("website")}>Website</label>
              <input
                id={fieldId("website")}
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                ref={honeypotRef}
                defaultValue=""
              />
            </div>

            <div className={styles.submitRow}>
              <button
                type="submit"
                className={`btn btnPrimary ${styles.submit}`}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <SpinnerIcon size={15} className={styles.spinner} />
                    Sending…
                  </>
                ) : (
                  <>
                    Send message
                    <ArrowUpRight size={16} />
                  </>
                )}
              </button>

              <p className={styles.privacy}>
                Your details are only used to reply to this message.
              </p>
            </div>

            <div
              className={styles.statusSlot}
              role="status"
              aria-live="polite"
              aria-atomic="true"
            >
              {status.state === "success" ? (
                <p className={`${styles.alert} ${styles.alertSuccess}`}>
                  <CheckIcon size={15} />
                  {status.message}
                </p>
              ) : null}
              {status.state === "error" ? (
                <p className={`${styles.alert} ${styles.alertError}`}>
                  <AlertIcon size={15} />
                  {status.message}
                </p>
              ) : null}
            </div>
          </form>
        </Reveal>

        <Reveal delay={90} className={styles.aside}>
          <div className={styles.asideCard}>
            <h3 className={styles.asideTitle}>Direct links</h3>
            <ul className={styles.channels}>
              {contactChannels.map((channel) => {
                const Icon =
                  channel.id === "github"
                    ? GitHubIcon
                    : channel.id === "linkedin"
                      ? LinkedInIcon
                      : MailIcon;

                return (
                  <li key={channel.id} className={styles.channel}>
                    <span className={styles.channelIcon} aria-hidden="true">
                      <Icon size={16} />
                    </span>
                    <span className={styles.channelBody}>
                      <span className={styles.channelLabel}>{channel.label}</span>
                      {channel.href ? (
                        <a
                          href={channel.href}
                          className={styles.channelValue}
                          target={channel.href.startsWith("http") ? "_blank" : undefined}
                          rel={
                            channel.href.startsWith("http")
                              ? "noopener noreferrer"
                              : undefined
                          }
                        >
                          {channel.value}
                        </a>
                      ) : (
                        <span
                          className={styles.channelPlaceholder}
                          title={`${channel.label} link to be added`}
                        >
                          {channel.value}
                        </span>
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className={styles.note}>
              <p>
                The contact form sends a real email through a configured provider.
                If it is not configured on a deployment, the form says so instead
                of faking a success message — email me directly in that case.
              </p>
            </div>
          </div>

          <div className={styles.locationCard}>
            <span className="mono">Based in</span>
            <strong>{siteConfig.location}</strong>
            <span className={styles.locationMeta}>
              Open to remote and on-site opportunities.
            </span>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
