import React, { useState, useEffect } from "react";
import { User, Task, CreateTaskData } from "../types";
import { Navbar } from "./Navbar";
import { TaskCard } from "./TaskCard";
import { TaskForm } from "./TaskForm";
import { apiService } from "../services/api";

interface ManagerDashboardProps {
  user: User;
  onLogout: () => void;
}

export const ManagerDashboard: React.FC<ManagerDashboardProps> = ({
  user,
  onLogout,
}) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<"all" | "pending" | "completed">("all");

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const data = await apiService.getAllTasks();
      setTasks(data.tasks || []);
    } catch (err) {
      console.error("Failed to load tasks:", err);
    }
  };

  const handleCreateTask = async (taskData: CreateTaskData) => {
    setError("");
    setLoading(true);

    try {
      await apiService.createTask(taskData);
      setShowTaskForm(false);
      await loadTasks();
    } catch (err: any) {
      setError(err.message || "Failed to create task");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleTaskComplete = async (taskId: number) => {
    try {
      await apiService.toggleTaskComplete(taskId);
      await loadTasks();
    } catch (err) {
      console.error("Failed to toggle task:", err);
    }
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "pending") return !task.is_completed;
    if (filter === "completed") return task.is_completed;
    return true;
  });

  const taskStats = {
    total: tasks.length,
    pending: tasks.filter((t) => !t.is_completed).length,
    completed: tasks.filter((t) => t.is_completed).length,
    overdue: tasks.filter(
      (t) => !t.is_completed && new Date(t.due_date) < new Date()
    ).length,
  };

  return (
    <div className="min-vh-100 bg-light">
      <Navbar user={user} onLogout={onLogout} />

      <div className="container py-4">
        <div className="row">
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <h1 className="h2 mb-1">Manager Dashboard</h1>
                <p className="text-muted mb-0">
                  Manage and assign tasks to your team
                </p>
              </div>
              <button
                className="btn btn-primary btn-lg shadow-sm"
                onClick={() => setShowTaskForm(true)}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="me-2"
                >
                  <path
                    d="M12 5v14m-7-7h14"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
                Create Task
              </button>
            </div>

            {/* Task Statistics */}
            <div className="row mb-4">
              <div className="col-md-3 col-sm-6 mb-3">
                <div className="card border-0 shadow-sm">
                  <div className="card-body text-center">
                    <div className="h3 mb-1 text-primary">
                      {taskStats.total}
                    </div>
                    <div className="text-muted small">Total Tasks</div>
                  </div>
                </div>
              </div>
              <div className="col-md-3 col-sm-6 mb-3">
                <div className="card border-0 shadow-sm">
                  <div className="card-body text-center">
                    <div className="h3 mb-1 text-warning">
                      {taskStats.pending}
                    </div>
                    <div className="text-muted small">Pending</div>
                  </div>
                </div>
              </div>
              <div className="col-md-3 col-sm-6 mb-3">
                <div className="card border-0 shadow-sm">
                  <div className="card-body text-center">
                    <div className="h3 mb-1 text-success">
                      {taskStats.completed}
                    </div>
                    <div className="text-muted small">Completed</div>
                  </div>
                </div>
              </div>
              <div className="col-md-3 col-sm-6 mb-3">
                <div className="card border-0 shadow-sm">
                  <div className="card-body text-center">
                    <div className="h3 mb-1 text-danger">
                      {taskStats.overdue}
                    </div>
                    <div className="text-muted small">Overdue</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Task Form */}
            {showTaskForm && (
              <div className="mb-4">
                <TaskForm
                  onSubmit={handleCreateTask}
                  onCancel={() => {
                    setShowTaskForm(false);
                    setError("");
                  }}
                  loading={loading}
                  error={error}
                />
              </div>
            )}

            {/* Filter Buttons */}
            <div className="d-flex gap-2 mb-4">
              <button
                className={`btn ${
                  filter === "all" ? "btn-primary" : "btn-outline-primary"
                }`}
                onClick={() => setFilter("all")}
              >
                All Tasks ({taskStats.total})
              </button>
              <button
                className={`btn ${
                  filter === "pending" ? "btn-warning" : "btn-outline-warning"
                }`}
                onClick={() => setFilter("pending")}
              >
                Pending ({taskStats.pending})
              </button>
              <button
                className={`btn ${
                  filter === "completed" ? "btn-success" : "btn-outline-success"
                }`}
                onClick={() => setFilter("completed")}
              >
                Completed ({taskStats.completed})
              </button>
            </div>

            {/* Tasks Grid */}
            {filteredTasks.length === 0 ? (
              <div className="text-center py-5">
                <div className="card border-0 shadow-sm">
                  <div className="card-body py-5">
                    <svg
                      width="64"
                      height="64"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="mx-auto text-muted mb-3"
                    >
                      <path
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                    </svg>
                    <h4 className="text-muted mb-3">
                      {filter === "all"
                        ? "No tasks created yet"
                        : `No ${filter} tasks`}
                    </h4>
                    <p className="text-muted">
                      {filter === "all"
                        ? "Create your first task to get started!"
                        : `Switch to "All Tasks" to see other tasks.`}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="row">
                {filteredTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onToggleComplete={handleToggleTaskComplete}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
