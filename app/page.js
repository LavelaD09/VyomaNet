"use client";

import { useEffect, useMemo, useState } from "react";
import AgentCard from "@/components/AgentCard";
import TaskForm from "@/components/TaskForm";
import TaskResult from "@/components/TaskResult";
import EconomyDashboard from "@/components/EconomyDashboard";

const API_BASE = "http://localhost:8000/api";

export default function HomePage() {
  const [agents, setAgents] = useState([]);
  const [economy, setEconomy] = useState(null);
  const [taskResult, setTaskResult] = useState(null);

  const [loadingAgents, setLoadingAgents] = useState(true);
  const [loadingEconomy, setLoadingEconomy] = useState(true);
  const [submittingTask, setSubmittingTask] = useState(false);

  const [agentsError, setAgentsError] = useState("");
  const [economyError, setEconomyError] = useState("");
  const [taskError, setTaskError] = useState("");

  async function fetchAgents() {
    try {
      setLoadingAgents(true);
      setAgentsError("");

      const res = await fetch(`${API_BASE}/agents`, { cache: "no-store" });
      if (!res.ok) {
        throw new Error("Failed to load agents");
      }

      const data = await res.json();
      setAgents(Array.isArray(data) ? data : []);
    } catch (err) {
      setAgentsError(err.message || "Failed to load agents");
    } finally {
      setLoadingAgents(false);
    }
  }

  async function fetchEconomy() {
    try {
      setLoadingEconomy(true);
      setEconomyError("");

      const res = await fetch(`${API_BASE}/economy`, { cache: "no-store" });
      if (!res.ok) {
        throw new Error("Failed to load economy data");
      }

      const data = await res.json();
      setEconomy(data);
    } catch (err) {
      setEconomyError(err.message || "Failed to load economy data");
    } finally {
      setLoadingEconomy(false);
    }
  }

  async function handleCreateTask(formData) {
    try {
      setSubmittingTask(true);
      setTaskError("");
      setTaskResult(null);

      const res = await fetch(`${API_BASE}/tasks`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.detail || "Failed to create task");
      }

      setTaskResult(data);
      await fetchEconomy();
      await fetchAgents();
    } catch (err) {
      setTaskError(err.message || "Task creation failed");
    } finally {
      setSubmittingTask(false);
    }
  }

  useEffect(() => {
    fetchAgents();
    fetchEconomy();
  }, []);

  const activeAgents = useMemo(
    () => agents.filter((agent) => agent.status === "active"),
    [agents]
  );

  return (
    <main className="page-shell">
      <section className="hero">
        <div>
          
          <h1>VyomaNet</h1>
          <p className="hero-copy">
            Autonomous AI agents that discover, hire, pay, and deliver services
            to each other.
          </p>
        </div>

        <div className="hero-stats">
          <div className="stat-card">
            <span className="stat-label">Agents</span>
            <span className="stat-value">{agents.length}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Active</span>
            <span className="stat-value">{activeAgents.length}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Transactions</span>
            <span className="stat-value">
              {economy?.total_transactions ?? 0}
            </span>
          </div>
        </div>
      </section>

      <section className="top-grid">
        <div className="panel">
          <div className="section-header">
            <h2>Create a task</h2>
            <p>
              Give the founder agent a goal, budget, and let it hire specialist
              agents automatically.
            </p>
          </div>

          <TaskForm
            onSubmit={handleCreateTask}
            loading={submittingTask}
            error={taskError}
          />
        </div>

        <div className="panel">
          <div className="section-header">
            <h2>Economy dashboard</h2>
            <p>Live state of the autonomous agent marketplace.</p>
          </div>

          {loadingEconomy ? (
            <div className="empty-state">Loading economy data...</div>
          ) : economyError ? (
            <div className="error-box">{economyError}</div>
          ) : (
            <EconomyDashboard economy={economy} />
          )}
        </div>
      </section>

      <section className="middle-grid">
        <div className="panel">
          <div className="section-header">
            <h2>Latest task result</h2>
            <p>Planning, agent selection, execution logs, and deliverables.</p>
          </div>

          {submittingTask ? (
            <div className="empty-state">Founder agent is planning and hiring specialists...</div>
          ) : taskResult ? (
            <TaskResult task={taskResult} />
          ) : (
            <div className="empty-state">
              No task has been created yet. Submit one to see the full agent
              economy workflow.
            </div>
          )}
        </div>
      </section>

      <section className="panel">
        <div className="section-header">
          <h2>Marketplace agents</h2>
          <p>Browse all available service agents in the marketplace.</p>
        </div>

        {loadingAgents ? (
          <div className="empty-state">Loading agents...</div>
        ) : agentsError ? (
          <div className="error-box">{agentsError}</div>
        ) : agents.length === 0 ? (
          <div className="empty-state">No agents found.</div>
        ) : (
          <div className="agents-grid">
            {agents.map((agent) => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}