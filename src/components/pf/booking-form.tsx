"use client";

import { useState, type FormEvent } from "react";
import { ChevronDown } from "lucide-react";
import { projectOptions } from "@/lib/content";
import { site } from "@/lib/site";

export function BookingForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [project, setProject] = useState(projectOptions[0]);
  const [brief, setBrief] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `Project inquiry — ${name.trim() === "" ? "Hello Sezan" : name.trim()}`
    );
    const body = encodeURIComponent(
      [
        "Hi Sezan,",
        "",
        brief.trim() || "I'd like to talk about a project.",
        "",
        "—",
        `Name: ${name.trim()}`,
        `Email: ${email.trim()}`,
        `Project: ${project}`,
      ].join("\n")
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <form className="pf-book-form" onSubmit={onSubmit}>
      <div className="pf-field">
        <label htmlFor="pf-name">
          <b>01</b> Name
        </label>
        <input
          id="pf-name"
          name="name"
          className="pf-input"
          placeholder="Your name"
          autoComplete="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="pf-field">
        <label htmlFor="pf-email">
          <b>02</b> Email
        </label>
        <input
          id="pf-email"
          name="email"
          type="email"
          className="pf-input"
          placeholder="you@studio.com"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="pf-field">
        <label htmlFor="pf-project">
          <b>03</b> Project
        </label>
        <div className="pf-select-wrap">
          <select
            id="pf-project"
            name="project"
            className="pf-input"
            value={project}
            onChange={(e) => setProject(e.target.value)}
          >
            {projectOptions.map((option) => (
              <option key={option} value={option} className="bg-ink">
                {option}
              </option>
            ))}
          </select>
          <ChevronDown size={16} aria-hidden="true" />
        </div>
      </div>

      <div className="pf-field">
        <label htmlFor="pf-brief">
          <b>04</b> The brief
        </label>
        <textarea
          id="pf-brief"
          name="brief"
          className="pf-input"
          placeholder="Goals, references, deadline — and the one metric that matters."
          required
          value={brief}
          onChange={(e) => setBrief(e.target.value)}
        />
      </div>

      <div className="pf-form-submit">
        <button type="submit" className="pf-submit-btn">
          Send the brief
        </button>
        <p className="pf-form-or">
          or write:{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </div>

      {sent ? (
        <p className="pf-form-note" role="status">
          Your email draft is ready — send it from your mail app.
        </p>
      ) : null}
    </form>
  );
}
