"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { submitProjectEnquiry } from "@/app/actions/projectEnquiry";
import { projectEnquiry } from "@/lib/content/contact";

import {
  Container,
  Heading,
  Section,
} from "@/components/layout";

import { Button } from "@/components/ui";

const inputStyles =
  "w-full rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4 text-white placeholder:text-white/30 outline-none transition-all duration-300 focus:border-[var(--vs-accent)] focus:bg-white/[0.04] focus:ring-1 focus:ring-[var(--vs-accent)]/20";

const labelStyles =
  "mb-2 block text-sm tracking-wide text-muted";

export default function ProjectEnquiry() {
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    const form = event.currentTarget;
    setPending(true);
    setStatus("");

    try {
      const result = await submitProjectEnquiry(new FormData(form));
      if (result.success) {
        form.reset();
        setStatus("Thank you. We’ve received your project enquiry.");
      } else {
        setStatus(result.error);
      }
    } catch {
      setStatus("We couldn’t confirm receipt of your enquiry. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <Section id="project-enquiry" spacing="editorial">
      <Container size="narrow">
        <Heading
          title={projectEnquiry.heading}
          description={projectEnquiry.description}
          align="left"
        />

        <form method="post" onSubmit={handleSubmit} className="mt-20 space-y-10">
          <input name="website" type="text" autoComplete="off" tabIndex={-1} hidden />
          <div className="grid gap-x-8 gap-y-10 md:grid-cols-2">
            <div>
              <label htmlFor="name" className={labelStyles}>
                Full Name
              </label>

              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                minLength={2}
                maxLength={100}
                required
                className={inputStyles}
              />
            </div>

            <div>
              <label htmlFor="email" className={labelStyles}>
                Email Address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={254}
                required
                className={inputStyles}
              />
            </div>

            <div>
              <label htmlFor="phone" className={labelStyles}>
                Phone Number
              </label>

              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                maxLength={30}
                className={inputStyles}
              />
            </div>

            <div>
              <label htmlFor="project-type" className={labelStyles}>
                Project Type
              </label>

              <select
                id="project-type"
                name="projectType"
                defaultValue=""
                className={inputStyles}
              >
                <option value="" disabled>
                  Select project type
                </option>
                <option value="Luxury Residence">
                  Luxury Residence
                </option>
                <option value="Commercial">
                  Commercial
                </option>
                <option value="Boardroom">
                  Boardroom
                </option>
                <option value="Hospitality">
                  Hospitality
                </option>
                <option value="Private Cinema">
                  Private Cinema
                </option>
                <option value="Other">
                  Other
                </option>
              </select>
            </div>

            <div>
              <label htmlFor="location" className={labelStyles}>
                Project Location
              </label>

              <input
                id="location"
                name="location"
                type="text"
                maxLength={150}
                className={inputStyles}
              />
            </div>

            <div>
              <label htmlFor="timeline" className={labelStyles}>
                Project Timeline
              </label>

              <input
                id="timeline"
                name="timeline"
                type="text"
                maxLength={100}
                placeholder="e.g. Q1 2027"
                className={inputStyles}
              />
            </div>
          </div>

          <div className="pt-4">
            <label htmlFor="message" className={labelStyles}>
              Share Your Vision
            </label>

            <textarea
              id="message"
              name="message"
              rows={8}
              required
              minLength={10}
              maxLength={2000}
              placeholder="Tell us about your project, goals, timeline, and any requirements you would like us to understand."
              className={`${inputStyles} min-h-[220px] resize-y`}
            />
          </div>

          <div className="mt-12 border-t border-white/10 pt-10 pb-24">
            <div className="mb-8 flex items-start gap-3">
              <input
                id="privacy-consent"
                name="privacyConsent"
                type="checkbox"
                required
                className="mt-1 size-4 shrink-0 accent-[var(--vs-accent)] focus-visible:outline-offset-4"
              />
              <label htmlFor="privacy-consent" className="max-w-2xl text-sm leading-relaxed text-muted">
                I have read the <Link href="/privacy" className="text-white underline decoration-white/40 underline-offset-4 transition-colors hover:text-[var(--vs-accent)]">Privacy Notice</Link> and understand that Visio Sonics will use the information I provide to respond to this project enquiry.
              </label>
            </div>

            <Button
              type="submit"
              disabled={pending}
              variant="primary"
              size="lg"
              className="min-w-[260px]"
            >
              {pending ? "Submitting…" : projectEnquiry.submitLabel}
            </Button>

            <p role="status" className={status ? "mt-4 text-sm text-white" : "sr-only"}>
              {status}
            </p>

            <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted">
              Once we receive your enquiry, our team will review your project
              requirements and contact you to discuss the next steps.
            </p>
          </div>
        </form>
      </Container>
    </Section>
  );
}
