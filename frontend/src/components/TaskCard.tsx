import React from "react";
import { Task } from "../types";

interface TaskCardProps {
  task: Task;
  onToggleComplete: (taskId: number) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onToggleComplete,
}) => {
  const getStatusBadge = (status: string) => {
    const badges = {
      done: "bg-success",
      missed: "bg-danger",
      due_today: "bg-warning text-dark",
      upcoming: "bg-info text-white",
    };
    return badges[status as keyof typeof badges] || "bg-secondary";
  };

  const getPriorityBadge = (priority: string) => {
    const badges = {
      high: "bg-danger",
      medium: "bg-warning text-dark",
      low: "bg-secondary",
    };
    return badges[priority as keyof typeof badges] || "bg-secondary";
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const diffTime = date.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Tomorrow";
    if (diffDays === -1) return "Yesterday";
    if (diffDays < 0) return `${Math.abs(diffDays)} days ago`;
    if (diffDays > 0) return `In ${diffDays} days`;

    return date.toLocaleDateString();
  };

  return (
    <div className="col-md-6 col-xl-4 mb-4">
      <div
        className={`card h-100 shadow-sm border-0 ${
          task.is_completed ? "opacity-75" : ""
        }`}
      >
        <div className="card-header bg-white border-0 pb-0">
          <div className="d-flex justify-content-between align-items-start">
            <div className="d-flex gap-2 flex-wrap">
              <span
                className={`badge ${getStatusBadge(task.status)} px-2 py-1`}
              >
                {task.status.replace("_", " ").toUpperCase()}
              </span>
              <span
                className={`badge ${getPriorityBadge(task.priority)} px-2 py-1`}
              >
                {task.priority.toUpperCase()}
              </span>
            </div>
            {task.is_completed && (
              <div className="text-success">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            )}
          </div>
        </div>

        <div className="card-body pt-2">
          <h6
            className={`card-title mb-2 ${
              task.is_completed ? "text-decoration-line-through text-muted" : ""
            }`}
          >
            {task.title}
          </h6>

          {task.description && (
            <p className="card-text text-muted small mb-3 line-clamp-2">
              {task.description}
            </p>
          )}

          <div className="mt-auto">
            <div className="d-flex align-items-center text-muted small mb-2">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                className="me-1"
              >
                <path
                  d="M8 2v4m8-4v4M3 10h18M5 4h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
              Due: {formatDate(task.due_date)}
            </div>

            <div className="d-flex align-items-center text-muted small mb-3">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                className="me-1"
              >
                <path
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
              {task.assignee_email}
            </div>

            <button
              className={`btn btn-sm w-100 ${
                task.is_completed ? "btn-outline-secondary" : "btn-success"
              }`}
              onClick={() => onToggleComplete(task.id)}
            >
              {task.is_completed ? (
                <>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="me-1"
                  >
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Completed
                </>
              ) : (
                "Mark Complete"
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
