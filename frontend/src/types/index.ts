export interface User {
  id: number;
  email: string;
  role: "user" | "manager";
}

export interface Task {
  id: number;
  title: string;
  description: string;
  due_date: string;
  priority: "low" | "medium" | "high";
  is_completed: boolean;
  assignee_email: string;
  creator_id: number;
  assignee_id: number;
  status: "done" | "missed" | "due_today" | "upcoming";
}

export interface CreateTaskData {
  title: string;
  description: string;
  due_date: string;
  priority: "low" | "medium" | "high";
  assignee_email: string;
}

export type ViewType = "login" | "register" | "dashboard";
