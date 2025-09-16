import React, { useState } from "react";
import { CreateTaskData } from "../types";

interface TaskFormProps {
  onSubmit: (taskData: CreateTaskData) => Promise<void>;
  onCancel: () => void;
  loading: boolean;
  error: string;
}

export const TaskForm: React.FC<TaskFormProps> = ({
  onSubmit,
  onCancel,
  loading,
  error,
}) => {
  const [formData, setFormData] = useState<CreateTaskData>({
    title: "",
    description: "",
    due_date: "",
    priority: "medium",
    assignee_email: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(formData);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="card border-0 shadow-sm">
      <div className="card-header bg-white border-0">
        <h5 className="mb-0">Create New Task</h5>
      </div>
      <div className="card-body">
        {error && (
          <div className="alert alert-danger border-0" role="alert">
            <div className="d-flex align-items-center">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="me-2"
              >
                <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              {error}
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-8">
              <div className="mb-3">
                <label htmlFor="title" className="form-label fw-medium">
                  Task Title *
                </label>
                <input
                  type="text"
                  name="title"
                  id="title"
                  className="form-control"
                  placeholder="Enter task title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="col-md-4">
              <div className="mb-3">
                <label htmlFor="priority" className="form-label fw-medium">
                  Priority
                </label>
                <select
                  name="priority"
                  id="priority"
                  className="form-select"
                  value={formData.priority}
                  onChange={handleChange}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="description" className="form-label fw-medium">
              Description
            </label>
            <textarea
              name="description"
              id="description"
              className="form-control"
              rows={3}
              placeholder="Enter task description (optional)"
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <div className="row">
            <div className="col-md-6">
              <div className="mb-3">
                <label htmlFor="due_date" className="form-label fw-medium">
                  Due Date *
                </label>
                <input
                  type="date"
                  name="due_date"
                  id="due_date"
                  className="form-control"
                  value={formData.due_date}
                  onChange={handleChange}
                  min={new Date().toISOString().split("T")[0]}
                  required
                />
              </div>
            </div>
            <div className="col-md-6">
              <div className="mb-3">
                <label
                  htmlFor="assignee_email"
                  className="form-label fw-medium"
                >
                  Assign to (Email) *
                </label>
                <input
                  type="email"
                  name="assignee_email"
                  id="assignee_email"
                  className="form-control"
                  placeholder="Enter team member's email"
                  value={formData.assignee_email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>

          <div className="d-flex gap-2">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                  ></span>
                  Creating...
                </>
              ) : (
                "Create Task"
              )}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancel}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
