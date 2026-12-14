"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  contactSchema,
  feedbackSchema,
  projectSchema,
  waitlistSchema,
} from "@/lib/validators";

type ContactInput = z.infer<typeof contactSchema>;
type ProjectInput = z.infer<typeof projectSchema>;
type FeedbackInput = z.infer<typeof feedbackSchema>;
type WaitlistInput = z.infer<typeof waitlistSchema>;

function FormMessage({ msg }: { msg: { ok: boolean; text: string } }) {
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [msg]);
  return (
    <div ref={ref} role={msg.ok ? "status" : "alert"} className={`tt-alert tt-alert--pop ${msg.ok ? "tt-alert--ok" : "tt-alert--err"}`}>
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        {msg.ok ? <path d="M20 6 9 17l-5-5" /> : <path d="M12 8v5M12 17h.01M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />}
      </svg>
      <span>{msg.text}</span>
    </div>
  );
}

export function ContactForm({ sourcePage = "/contact/" }: { sourcePage?: string }) {
  const [serverMsg, setServerMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      full_name: "",
      business: "",
      service: sourcePage.includes("web-development") ? "Website development" : "",
      message: "",
      phone: "",
      email: "",
      website_hp: "",
    },
  });

  async function onSubmit(values: ContactInput) {
    setServerMsg(null);
    const res = await fetch("/api/proxy/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, source_page: sourcePage }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setServerMsg({ ok: false, text: data.detail || "Unable to send your message." });
      return;
    }
    setServerMsg({ ok: true, text: data.message || "Thank you! Your message has been sent." });
    reset();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="tt-fgrid" noValidate>
      <input type="text" tabIndex={-1} autoComplete="off" style={{ position: "absolute", left: -9999 }} {...register("website_hp")} />
      <div className="tt-field">
        <label htmlFor="c-name">Your name *</label>
        <input id="c-name" type="text" placeholder="Your full name" {...register("full_name")} />
        {errors.full_name && <span className="tt-err">{errors.full_name.message}</span>}
      </div>
      <div className="tt-field">
        <label htmlFor="c-biz">Business or organization</label>
        <input id="c-biz" type="text" placeholder="Optional" {...register("business")} />
      </div>
      <div className="tt-field">
        <label htmlFor="c-svc">Service of interest *</label>
        <select id="c-svc" {...register("service")}>
          <option value="">Choose one</option>
          <option value="Website development">Website development</option>
          <option value="WhatsApp automation">WhatsApp automation</option>
          <option value="AI chatbots and voicebots">AI chatbots and voicebots</option>
          <option value="Language AI and NLP">Language AI and NLP</option>
          <option value="Custom software">Custom software</option>
          <option value="Existing product enquiry">Existing product enquiry</option>
          <option value="Other">Other</option>
        </select>
        {errors.service && <span className="tt-err">{errors.service.message}</span>}
      </div>
      <div className="tt-field">
        <label htmlFor="c-msg">Briefly describe the problem *</label>
        <textarea id="c-msg" rows={4} placeholder="What do you want to improve or build?" {...register("message")} />
        {errors.message && <span className="tt-err">{errors.message.message}</span>}
      </div>
      <div className="tt-fgrid tt-fgrid--2">
        <div className="tt-field">
          <label htmlFor="c-phone">WhatsApp or phone number *</label>
          <input id="c-phone" type="text" placeholder="+92 3XX XXXXXXX" {...register("phone")} />
          {errors.phone && <span className="tt-err">{errors.phone.message}</span>}
        </div>
        <div className="tt-field">
          <label htmlFor="c-email">Email</label>
          <input id="c-email" type="email" placeholder="Optional" {...register("email")} />
          {errors.email && <span className="tt-err">{errors.email.message}</span>}
        </div>
      </div>
      <button type="submit" className="tt-btn" disabled={isSubmitting}>
        {isSubmitting ? "Sending..." : "Send message"}
      </button>
      {serverMsg && (
        <FormMessage msg={serverMsg} />
      )}
    </form>
  );
}

const ENQUIRY_TYPES = [
  "Start a new project",
  "Share details about an order or ongoing project",
  "Ask about a product (PetroOS, Twinly, Extracto)",
  "Request a language dataset or AI evaluation",
  "Ask a general question",
];

const SERVICE_CHOICES = [
  "Website or landing page",
  "WhatsApp automation",
  "AI chatbot or voicebot",
  "Language AI or datasets",
  "Custom software or dashboard",
  "Not sure yet",
];

export function ProjectForm() {
  const [serverMsg, setServerMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProjectInput>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      enquiry_type: "Start a new project",
      services: [],
      order_ref: "",
      project_details: "",
      budget: "",
      timeline: "",
      files_link: "",
      full_name: "",
      business: "",
      phone: "",
      email: "",
      city: "",
      contact_pref: "WhatsApp",
      consent_accepted: true,
      website_hp: "",
    },
  });

  const selectedServices = watch("services") || [];
  const enquiryType = watch("enquiry_type");

  function toggleService(label: string) {
    const exists = selectedServices.includes(label);
    setValue(
      "services",
      exists ? selectedServices.filter((s) => s !== label) : [...selectedServices, label]
    );
  }

  async function onSubmit(values: ProjectInput) {
    setServerMsg(null);
    const res = await fetch("/api/proxy/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setServerMsg({ ok: false, text: data.detail || "Unable to submit project request." });
      return;
    }
    setServerMsg({ ok: true, text: data.message || "Project request received." });
    reset();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="tt-fgrid" noValidate>
      <input type="text" tabIndex={-1} autoComplete="off" style={{ position: "absolute", left: -9999 }} {...register("website_hp")} />
      <div className="tt-ff-step"><span>1</span> What brings you here?</div>
      <div className="tt-fgrid">
        {ENQUIRY_TYPES.map((opt) => (
          <label key={opt} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14.5, cursor: "pointer" }}>
            <input type="radio" value={opt} {...register("enquiry_type")} style={{ width: "auto" }} />
            <span>{opt}</span>
          </label>
        ))}
      </div>

      {enquiryType.includes("order") && (
        <div className="tt-field">
          <label htmlFor="p-ref">Order or project reference</label>
          <input id="p-ref" type="text" placeholder="Invoice number or project name" {...register("order_ref")} />
        </div>
      )}

      <div className="tt-ff-step"><span>2</span> Scope and requirements</div>
      <div className="tt-field">
        <label>Services you are interested in</label>
        <div className="tt-fgrid tt-fgrid--2">
          {SERVICE_CHOICES.map((svc) => (
            <label key={svc} style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 400, cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={selectedServices.includes(svc)}
                onChange={() => toggleService(svc)}
                style={{ width: "auto" }}
              />
              <span>{svc}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="tt-field">
        <label htmlFor="p-details">Project details *</label>
        <textarea
          id="p-details"
          rows={5}
          placeholder="Tell us about your business, what problem you want solved, or key features you need."
          {...register("project_details")}
        />
        {errors.project_details && <span className="tt-err">{errors.project_details.message}</span>}
      </div>

      <div className="tt-fgrid tt-fgrid--2">
        <div className="tt-field">
          <label htmlFor="p-budget">Estimated budget</label>
          <select id="p-budget" {...register("budget")}>
            <option value="">Optional</option>
            <option value="Under PKR 50,000">Under PKR 50,000</option>
            <option value="PKR 50,000 to 150,000">PKR 50,000 to 150,000</option>
            <option value="PKR 150,000 to 500,000">PKR 150,000 to 500,000</option>
            <option value="Above PKR 500,000">Above PKR 500,000</option>
            <option value="International project (USD)">International project (USD)</option>
            <option value="Not sure yet">Not sure yet</option>
          </select>
        </div>
        <div className="tt-field">
          <label htmlFor="p-timeline">Preferred timeline</label>
          <select id="p-timeline" {...register("timeline")}>
            <option value="">Optional</option>
            <option value="As soon as possible">As soon as possible</option>
            <option value="Within 1 month">Within 1 month</option>
            <option value="1 to 3 months">1 to 3 months</option>
            <option value="Flexible">Flexible</option>
          </select>
        </div>
      </div>

      <div className="tt-field">
        <label htmlFor="p-files">Link to files or references</label>
        <input id="p-files" type="url" placeholder="Google Drive, Notion, or example link (optional)" {...register("files_link")} />
      </div>

      <div className="tt-ff-step"><span>3</span> Your contact details</div>
      <div className="tt-fgrid tt-fgrid--2">
        <div className="tt-field">
          <label htmlFor="p-name">Your name *</label>
          <input id="p-name" type="text" placeholder="Your full name" {...register("full_name")} />
          {errors.full_name && <span className="tt-err">{errors.full_name.message}</span>}
        </div>
        <div className="tt-field">
          <label htmlFor="p-biz">Business or organization</label>
          <input id="p-biz" type="text" placeholder="Optional" {...register("business")} />
        </div>
      </div>

      <div className="tt-fgrid tt-fgrid--2">
        <div className="tt-field">
          <label htmlFor="p-phone">WhatsApp or phone number *</label>
          <input id="p-phone" type="text" placeholder="+92 3XX XXXXXXX" {...register("phone")} />
          {errors.phone && <span className="tt-err">{errors.phone.message}</span>}
        </div>
        <div className="tt-field">
          <label htmlFor="p-email">Email</label>
          <input id="p-email" type="email" placeholder="Optional" {...register("email")} />
          {errors.email && <span className="tt-err">{errors.email.message}</span>}
        </div>
      </div>

      <div className="tt-fgrid tt-fgrid--2">
        <div className="tt-field">
          <label htmlFor="p-city">City and country</label>
          <input id="p-city" type="text" placeholder="e.g. Karachi, Pakistan" {...register("city")} />
        </div>
        <div className="tt-field">
          <label htmlFor="p-pref">Best way to reply</label>
          <select id="p-pref" {...register("contact_pref")}>
            <option value="WhatsApp">WhatsApp</option>
            <option value="Email">Email</option>
            <option value="Phone call">Phone call</option>
          </select>
        </div>
      </div>

      <label style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 14, color: "#334155", cursor: "pointer" }}>
        <input type="checkbox" {...register("consent_accepted")} style={{ width: "auto", marginTop: 4 }} />
        <span>I agree that Text Tech Ai innovations may contact me about this enquiry.</span>
      </label>
      {errors.consent_accepted && <span className="tt-err">{errors.consent_accepted.message}</span>}

      <button type="submit" className="tt-btn" disabled={isSubmitting}>
        {isSubmitting ? "Submitting..." : "Send project request"}
      </button>
      {serverMsg && (
        <FormMessage msg={serverMsg} />
      )}
    </form>
  );
}

export function FeedbackForm() {
  const [serverMsg, setServerMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FeedbackInput>({
    resolver: zodResolver(feedbackSchema),
  });

  async function onSubmit(values: FeedbackInput) {
    setServerMsg(null);
    const res = await fetch("/api/proxy/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setServerMsg({ ok: false, text: data.detail || "Unable to submit feedback." });
      return;
    }
    setServerMsg({ ok: true, text: data.message || "Thank you for your feedback!" });
    reset();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="tt-fgrid" noValidate>
      <input type="text" tabIndex={-1} autoComplete="off" style={{ position: "absolute", left: -9999 }} {...register("website_hp")} />
      <div className="tt-fgrid tt-fgrid--2">
        <div className="tt-field">
          <label htmlFor="f-name">Your name *</label>
          <input id="f-name" type="text" {...register("full_name")} />
          {errors.full_name && <span className="tt-err">{errors.full_name.message}</span>}
        </div>
        <div className="tt-field">
          <label htmlFor="f-biz">Company and your role</label>
          <input id="f-biz" type="text" placeholder="Optional" {...register("business")} />
        </div>
      </div>
      <div className="tt-field">
        <label htmlFor="f-web">Your website or project link (optional)</label>
        <input id="f-web" type="url" placeholder="https://..." {...register("website")} />
      </div>
      <div className="tt-fgrid tt-fgrid--2">
        <div className="tt-field">
          <label htmlFor="f-svc">What did we work on? *</label>
          <select id="f-svc" {...register("service")}>
            <option value="">Choose one</option>
            <option value="Website">Website</option>
            <option value="E-commerce store">E-commerce store</option>
            <option value="Web app or software">Web app or software</option>
            <option value="WhatsApp automation">WhatsApp automation</option>
            <option value="AI chatbot or voicebot">AI chatbot or voicebot</option>
            <option value="Language AI and NLP">Language AI and NLP</option>
            <option value="Other">Other</option>
          </select>
          {errors.service && <span className="tt-err">{errors.service.message}</span>}
        </div>
        <div className="tt-field">
          <label htmlFor="f-rate">Overall rating *</label>
          <select id="f-rate" {...register("rating")}>
            <option value="">Choose a rating</option>
            <option value="5: Excellent">5: Excellent</option>
            <option value="4: Very good">4: Very good</option>
            <option value="3: Good">3: Good</option>
            <option value="2: Fair">2: Fair</option>
            <option value="1: Poor">1: Poor</option>
          </select>
          {errors.rating && <span className="tt-err">{errors.rating.message}</span>}
        </div>
      </div>
      <div className="tt-field">
        <label htmlFor="f-msg">Your feedback *</label>
        <textarea id="f-msg" rows={4} {...register("feedback")} />
        {errors.feedback && <span className="tt-err">{errors.feedback.message}</span>}
      </div>
      <div className="tt-fgrid tt-fgrid--2">
        <div className="tt-field">
          <label htmlFor="f-pub">May we publish your feedback on our website? *</label>
          <select id="f-pub" {...register("publish_ok")}>
            <option value="">Choose one</option>
            <option value="Yes, you may publish my name, company and feedback">Yes, you may publish my name, company and feedback</option>
            <option value="Yes, but show my first name only">Yes, but show my first name only</option>
            <option value="No, please keep it private">No, please keep it private</option>
          </select>
          {errors.publish_ok && <span className="tt-err">{errors.publish_ok.message}</span>}
        </div>
        <div className="tt-field">
          <label htmlFor="f-email">Email *</label>
          <input id="f-email" type="email" {...register("email")} />
          {errors.email && <span className="tt-err">{errors.email.message}</span>}
        </div>
      </div>
      <button type="submit" className="tt-btn" disabled={isSubmitting}>
        {isSubmitting ? "Sending..." : "Submit feedback"}
      </button>
      {serverMsg && (
        <FormMessage msg={serverMsg} />
      )}
    </form>
  );
}

export function ProductWaitlistForm({ productSlug }: { productSlug: "an1-crm" | "twinly" }) {
  const [serverMsg, setServerMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<WaitlistInput>({
    resolver: zodResolver(waitlistSchema),
  });

  async function onSubmit(values: WaitlistInput) {
    setServerMsg(null);
    const res = await fetch("/api/proxy/projects/waitlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, product_slug: productSlug }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setServerMsg({ ok: false, text: data.detail || "Unable to submit request." });
      return;
    }
    setServerMsg({ ok: true, text: data.message || "Request received!" });
    reset();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="tt-fgrid" noValidate>
      <input type="text" tabIndex={-1} autoComplete="off" style={{ position: "absolute", left: -9999 }} {...register("website_hp")} />
      <div className="tt-field">
        <label htmlFor="w-name">Your name *</label>
        <input id="w-name" type="text" {...register("full_name")} />
        {errors.full_name && <span className="tt-err">{errors.full_name.message}</span>}
      </div>

      {productSlug === "an1-crm" ? (
        <>
          <div className="tt-field">
            <label htmlFor="w-biz">Business or organization</label>
            <input id="w-biz" type="text" {...register("business")} />
          </div>
          <div className="tt-fgrid tt-fgrid--2">
            <div className="tt-field">
              <label htmlFor="w-lead">How do you manage leads today?</label>
              <select id="w-lead" {...register("lead_tracking")}>
                <option value="">Choose one</option>
                <option value="Spreadsheets (Excel or Google Sheets)">Spreadsheets (Excel or Google Sheets)</option>
                <option value="WhatsApp chats and notes">WhatsApp chats and notes</option>
                <option value="Paper registers or diaries">Paper registers or diaries</option>
                <option value="Another CRM">Another CRM</option>
                <option value="Not organized yet">Not organized yet</option>
              </select>
            </div>
            <div className="tt-field">
              <label htmlFor="w-team">How many people handle sales or customers?</label>
              <select id="w-team" {...register("team_size")}>
                <option value="">Choose one</option>
                <option value="Just me">Just me</option>
                <option value="2 to 5">2 to 5</option>
                <option value="6 to 20">6 to 20</option>
                <option value="More than 20">More than 20</option>
              </select>
            </div>
          </div>
          <div className="tt-field">
            <label htmlFor="w-notes">What should AN1 CRM help your business with? (optional)</label>
            <textarea id="w-notes" rows={3} {...register("notes")} />
          </div>
          <div className="tt-field">
            <label htmlFor="w-phone">WhatsApp or phone number</label>
            <input id="w-phone" type="text" {...register("phone")} />
          </div>
        </>
      ) : (
        <div className="tt-field">
          <label htmlFor="w-use">What would you mainly use Twinly for?</label>
          <select id="w-use" {...register("use_case")}>
            <option value="">Choose one</option>
            <option value="Job applications">Job applications</option>
            <option value="PhD or graduate programme applications">PhD or graduate programme applications</option>
            <option value="Scholarships and fellowships">Scholarships and fellowships</option>
            <option value="Other applications">Other applications</option>
          </select>
        </div>
      )}

      <div className="tt-field">
        <label htmlFor="w-email">Email *</label>
        <input id="w-email" type="email" {...register("email")} />
        {errors.email && <span className="tt-err">{errors.email.message}</span>}
      </div>

      <button type="submit" className="tt-btn" disabled={isSubmitting}>
        {isSubmitting ? "Submitting..." : productSlug === "an1-crm" ? "Request early access" : "Request beta invite"}
      </button>
      {serverMsg && (
        <FormMessage msg={serverMsg} />
      )}
    </form>
  );
}
