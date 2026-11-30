"use client";

import { useState } from "react";

export default function QuoteForm() {
  const [fileName, setFileName] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const file = formData.get("plans");
    const projectDetails = [
      `Name: ${formData.get("name")}`,
      `Email: ${formData.get("email")}`,
      `Phone: ${formData.get("phone") || "Not provided"}`,
      `Project type: ${formData.get("projectType")}`,
      `Project details: ${formData.get("details")}`,
      file && file.size > 0 ? `Selected file: ${file.name} (please attach it to this email)` : "",
    ].filter(Boolean).join("\n");
    const subject = encodeURIComponent(`Estimating quote request — ${formData.get("projectType")}`);
    const body = encodeURIComponent(projectDetails);
    window.location.href = `mailto:quotes@premiumestimating.com?subject=${subject}&body=${body}`;
    setMessage("Your email app should open with the request details. Attach your selected plans before sending.");
  }

  return (
    <form className="quote-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          Full name <span aria-hidden="true">*</span>
          <input autoComplete="name" name="name" placeholder="Your name" required />
        </label>
        <label>
          Email address <span aria-hidden="true">*</span>
          <input autoComplete="email" name="email" type="email" placeholder="you@company.com" required />
        </label>
        <label>
          Phone number
          <input autoComplete="tel" name="phone" type="tel" placeholder="(555) 000-0000" />
        </label>
        <label>
          Project type <span aria-hidden="true">*</span>
          <select name="projectType" defaultValue="" required>
            <option value="" disabled>Select a project type</option>
            <option>Residential</option>
            <option>Commercial</option>
            <option>Industrial</option>
            <option>Other / not sure yet</option>
          </select>
        </label>
        <label className="form-wide">
          Project details <span aria-hidden="true">*</span>
          <textarea name="details" placeholder="Tell us about the scope, location, timeline, and the estimate you need." rows="5" required />
        </label>
        <label className="form-wide file-field">
          Plans or project documents
          <span className="file-control">
            <input
              accept=".pdf,.dwg,.dxf,.xlsx,.xls,.csv,.doc,.docx,.jpg,.jpeg,.png"
              name="plans"
              type="file"
              onChange={(event) => setFileName(event.target.files?.[0]?.name || "")}
            />
            <span className="file-button">Choose a file</span>
            <span className="file-name">{fileName || "PDF, DWG, XLSX, or images"}</span>
          </span>
          <span className="field-note">Your email app cannot attach files automatically. Add your selected file to the draft before sending.</span>
        </label>
      </div>
      <button className="button button-dark form-submit" type="submit">Prepare quote request <span aria-hidden="true">↗</span></button>
      <p className="form-status" role="status">{message}</p>
      <p className="form-privacy">Your details are used only to respond to this project inquiry.</p>
    </form>
  );
}
