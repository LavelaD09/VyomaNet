"use client";

import { useState } from "react";

const DEFAULT_FORM = {
  requester_id: "demo_user",
  requester_type: "user",
  title: "Build startup brand",
  description:
    "Create a startup brand kit for an AI productivity app with logo direction, tagline, and homepage launch copy.",
  budget: 10,
  allow_autohire: true,
};

export default function TaskForm({ onSubmit, loading, error }) {
  const [form, setForm] = useState(DEFAULT_FORM);
  const [validationError, setValidationError] = useState("");

  function updateField(key, value) {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setValidationError("");

    if (!form.title.trim()) {
      setValidationError("Title is required.");
      return;
    }

    if (!form.description.trim()) {
      setValidationError("Description is required.");
      return;
    }

    if (Number(form.budget) <= 0) {
      setValidationError("Budget must be greater than 0.");
      return;
    }

    onSubmit({
      ...form,
      budget: Number(form.budget),
    });
  }

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <div className="form-group">
        <label>Task title</label>
        <input
          type="text"
          value={form.title}
          onChange={(e) => updateField("title", e.target.value)}
          placeholder="Build startup brand"
        />
      </div>

      <div className="form-group">
        <label>Task description</label>
        <textarea
          rows={6}
          value={form.description}
          onChange={(e) => updateField("description", e.target.value)}
          placeholder="Describe the business task the founder agent should solve..."
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Budget</label>
          <input
            type="number"
            min="1"
            value={form.budget}
            onChange={(e) => updateField("budget", e.target.value)}
          />
        </div>

        <div className="form-group checkbox-group">
          <label>Autohire specialist agents</label>
          <div className="checkbox-row">
            <input
              id="allow_autohire"
              type="checkbox"
              checked={form.allow_autohire}
              onChange={(e) => updateField("allow_autohire", e.target.checked)}
            />
            <label htmlFor="allow_autohire" className="checkbox-label">
              Let founder agent plan and hire automatically
            </label>
          </div>
        </div>
      </div>

      {validationError ? <div className="error-box">{validationError}</div> : null}
      {error ? <div className="error-box">{error}</div> : null}

      <button type="submit" disabled={loading} className="primary-btn">
        {loading ? "Running agent workflow..." : "Launch task"}
      </button>
    </form>
  );
}