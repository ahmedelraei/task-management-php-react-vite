import React from "react";
import { User } from "../types";

interface EmptyStateProps {
  user: User;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ user }) => {
  return (
    <div className="text-center py-5">
      <div className="card border-0 shadow-sm">
        <div className="card-body py-5">
          <div className="mb-4">
            <svg
              width="64"
              height="64"
              viewBox="0 0 24 24"
              fill="none"
              className="mx-auto text-muted"
            >
              <path
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <h4 className="text-muted mb-3">No tasks yet</h4>
          <p className="text-muted mb-4">
            Tasks assigned to <strong>{user.email}</strong> will appear here.
          </p>
          <div className="text-muted small">
            Ready to manage your tasks efficiently! 🚀
          </div>
        </div>
      </div>
    </div>
  );
};
