import { useState, useEffect } from "react";
import { Task } from "../types";
import { apiService } from "../services/api";

export const useTasks = (shouldFetch: boolean = false) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);

  const loadTasks = async () => {
    setLoading(true);
    try {
      const data = await apiService.getTasks();
      setTasks(data.tasks || []);
    } catch (error) {
      console.error("Failed to load tasks:", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleTaskComplete = async (taskId: number) => {
    try {
      await apiService.toggleTaskComplete(taskId);
      await loadTasks();
    } catch (error) {
      console.error("Failed to toggle task:", error);
    }
  };

  useEffect(() => {
    if (shouldFetch) {
      loadTasks();
    }
  }, [shouldFetch]);

  return {
    tasks,
    loading,
    loadTasks,
    toggleTaskComplete,
  };
};
