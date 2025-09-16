import React from "react";
import { User, Task } from "../types";
import { Navbar } from "./Navbar";
import { TaskCard } from "./TaskCard";
import { EmptyState } from "./EmptyState";

interface DashboardProps {
  user: User;
  tasks: Task[];
  onLogout: () => void;
  onToggleTaskComplete: (taskId: number) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  user,
  tasks,
  onLogout,
  onToggleTaskComplete,
}) => {
  return (
    <div className="min-vh-100 bg-light">
      <Navbar user={user} onLogout={onLogout} />

      <div className="container py-4">
        <div className="row">
          <div className="col-12">
            <div className="mb-4">
              <h1 className="h2 mb-1">My Tasks</h1>
              <p className="text-muted mb-0">
                {tasks.length} {tasks.length === 1 ? "task" : "tasks"} assigned
                to you
              </p>
            </div>

            {tasks.length === 0 ? (
              <EmptyState user={user} />
            ) : (
              <div className="row">
                {tasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onToggleComplete={onToggleTaskComplete}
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
