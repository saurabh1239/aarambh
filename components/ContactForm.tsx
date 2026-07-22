"use client";

import { Send } from "lucide-react";
import { useState } from "react";

type ContactFormProps = {
  propertyTitle?: string;
};

export function ContactForm({ propertyTitle }: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  return (
    <form
      className="rounded-lg border border-line bg-white p-6 shadow-card"
      onSubmit={async (event) => {
        event.preventDefault();
        setSubmitted(false);
        setError("");
        setIsSubmitting(true);

        const form = event.currentTarget;
        const formData = new FormData(form);

        try {
          const response = await fetch("/api/enquiries", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              name: formData.get("name"),
              phone: formData.get("phone"),
              email: formData.get("email"),
              requirement: formData.get("requirement"),
              message: formData.get("message"),
              propertyTitle,
              source: propertyTitle ? "property-detail" : "contact-page"
            })
          });

          if (!response.ok) {
            throw new Error("Failed to submit enquiry.");
          }

          setSubmitted(true);
          form.reset();
        } catch {
          setError("Something went wrong. Please call or enquire on WhatsApp.");
        } finally {
          setIsSubmitting(false);
        }
      }}
    >
      <div>
        <p className="text-xl font-semibold text-ink">Send an enquiry</p>
        <p className="mt-2 text-sm leading-6 text-muted">
          Share your requirement and the Aarambh Realty team will respond with
          relevant next steps.
        </p>
      </div>

      <div className="mt-6 grid gap-4">
        <input className="field" name="name" placeholder="Full name" required />
        <div className="grid gap-4 sm:grid-cols-2">
          <input className="field" name="phone" placeholder="Phone number" required />
          <input className="field" name="email" type="email" placeholder="Email address" />
        </div>
        <select className="field" name="requirement" defaultValue={propertyTitle ?? ""}>
          <option value="">Select requirement</option>
          <option>Buy property</option>
          <option>Sell property</option>
          <option>Rent property</option>
          <option>Commercial property</option>
          {propertyTitle ? <option>{propertyTitle}</option> : null}
        </select>
        <textarea
          className="field min-h-32 resize-y"
          name="message"
          placeholder="Tell us about preferred location, budget, timeline, and property type"
        />
      </div>

      {submitted ? (
        <p className="mt-5 rounded-lg bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800">
          Thank you. Your enquiry has been submitted to the backend template.
        </p>
      ) : null}

      {error ? (
        <p className="mt-5 rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="focus-ring mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
      >
        <Send size={17} aria-hidden="true" />
        {isSubmitting ? "Submitting..." : "Submit Enquiry"}
      </button>
    </form>
  );
}
