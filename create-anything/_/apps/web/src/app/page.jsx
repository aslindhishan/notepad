"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Trash2, Edit2, Plus, Moon, Sun, X, Check } from "lucide-react";

// ============================================================================
// HEADER COMPONENT - Title and Dark Mode Toggle
// ============================================================================
function Header({ isDark, setIsDark }) {
  return (
    <header
      className={`sticky top-0 z-40 ${isDark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"} border-b transition-colors`}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
        <h1
          className={`text-3xl sm:text-4xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
        >
          My To-Do List 📝
        </h1>
        <button
          onClick={() => setIsDark(!isDark)}
          className={`p-2 rounded-lg transition-colors ${
            isDark
              ? "bg-gray-800 hover:bg-gray-700"
              : "bg-gray-100 hover:bg-gray-200"
          }`}
          aria-label="Toggle dark mode"
        >
          {isDark ? (
            <Sun size={20} className="text-yellow-400" />
          ) : (
            <Moon size={20} className="text-gray-700" />
          )}
        </button>
      </div>
    </header>
  );
}

// ============================================================================
// TASK FORM COMPONENT - Add New Tasks
// ============================================================================
function TaskForm({ onAddTask, isDark }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Task title is required");
      return;
    }
    onAddTask({ title: title.trim(), description: description.trim() });
    setTitle("");
    setDescription("");
    setError("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8"
    >
      <div
        className={`${isDark ? "bg-gray-800" : "bg-white"} rounded-lg shadow-sm p-6 border ${isDark ? "border-gray-700" : "border-gray-200"}`}
      >
        <div className="space-y-4">
          <div>
            <input
              type="text"
              placeholder="Add a new task..."
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setError("");
              }}
              className={`w-full px-4 py-3 rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                isDark
                  ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                  : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
              } ${error ? "ring-2 ring-red-500" : ""}`}
            />
            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
          </div>

          <textarea
            placeholder="Add an optional description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="2"
            className={`w-full px-4 py-3 rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none ${
              isDark
                ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
            }`}
          />

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <Plus size={20} /> Add Task
          </button>
        </div>
      </div>
    </form>
  );
}

// ============================================================================
// FILTER BUTTONS COMPONENT - Filter by Status
// ============================================================================
function FilterButtons({ activeFilter, setActiveFilter, isDark }) {
  const filters = ["All", "Active", "Completed"];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 flex flex-wrap gap-3">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => setActiveFilter(filter)}
          className={`px-6 py-2 rounded-full font-medium transition-all ${
            activeFilter === filter
              ? "bg-blue-600 text-white shadow-md"
              : isDark
                ? "bg-gray-800 text-gray-300 hover:bg-gray-700"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}

// ============================================================================
// TASK ITEM COMPONENT - Individual Task Card
// ============================================================================
function TaskItem({
  task,
  onToggle,
  onDelete,
  onEdit,
  isDark,
  isEditing,
  editTitle,
  editDescription,
  setEditTitle,
  setEditDescription,
  onSaveEdit,
  onCancelEdit,
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.2 }}
    >
      <div
        className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"} border rounded-lg p-5 transition-all hover:shadow-md`}
      >
        {isEditing ? (
          // EDIT MODE
          <div className="space-y-4">
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className={`w-full px-4 py-2 rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                isDark
                  ? "bg-gray-700 border-gray-600 text-white"
                  : "bg-white border-gray-300 text-gray-900"
              }`}
            />
            <textarea
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              rows="2"
              className={`w-full px-4 py-2 rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none ${
                isDark
                  ? "bg-gray-700 border-gray-600 text-white"
                  : "bg-white border-gray-300 text-gray-900"
              }`}
            />
            <div className="flex gap-2">
              <button
                onClick={onSaveEdit}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white font-medium py-2 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <Check size={18} /> Save
              </button>
              <button
                onClick={onCancelEdit}
                className={`flex-1 ${isDark ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-200 hover:bg-gray-300"} font-medium py-2 rounded-lg transition-colors flex items-center justify-center gap-2`}
              >
                <X size={18} /> Cancel
              </button>
            </div>
          </div>
        ) : (
          // VIEW MODE
          <div>
            <div className="flex items-start gap-4">
              <button
                onClick={() => onToggle(task.id)}
                className={`flex-shrink-0 mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                  task.completed
                    ? "bg-green-500 border-green-500"
                    : isDark
                      ? "border-gray-600 hover:border-blue-500"
                      : "border-gray-300 hover:border-blue-500"
                }`}
              >
                {task.completed && <Check size={16} className="text-white" />}
              </button>

              <div className="flex-1 min-w-0">
                <h3
                  className={`font-semibold text-lg transition-all ${
                    task.completed
                      ? isDark
                        ? "text-gray-500 line-through"
                        : "text-gray-400 line-through"
                      : isDark
                        ? "text-white"
                        : "text-gray-900"
                  }`}
                >
                  {task.title}
                </h3>
                {task.description && (
                  <p
                    className={`text-sm mt-2 transition-all ${
                      task.completed
                        ? isDark
                          ? "text-gray-600"
                          : "text-gray-400"
                        : isDark
                          ? "text-gray-400"
                          : "text-gray-600"
                    }`}
                  >
                    {task.description}
                  </p>
                )}
              </div>

              <div className="flex gap-2 flex-shrink-0">
                <button
                  onClick={() => onEdit(task)}
                  className={`p-2 rounded-lg transition-colors ${
                    isDark ? "hover:bg-gray-700" : "hover:bg-gray-100"
                  }`}
                  aria-label="Edit task"
                >
                  <Edit2
                    size={18}
                    className={isDark ? "text-gray-400" : "text-gray-600"}
                  />
                </button>
                <button
                  onClick={() => onDelete(task.id)}
                  className={`p-2 rounded-lg transition-colors ${
                    isDark ? "hover:bg-red-900/30" : "hover:bg-red-50"
                  }`}
                  aria-label="Delete task"
                >
                  <Trash2 size={18} className="text-red-500" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

// ============================================================================
// TASK LIST COMPONENT - Displays Filtered Tasks
// ============================================================================
function TaskList({
  tasks,
  onToggle,
  onDelete,
  onEdit,
  isDark,
  filterTasks,
  editingId,
  editTitle,
  editDescription,
  setEditTitle,
  setEditDescription,
  onSaveEdit,
  onCancelEdit,
}) {
  const filteredTasks = filterTasks(tasks);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
      {filteredTasks.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`text-center py-12 rounded-lg ${isDark ? "bg-gray-800" : "bg-gray-50"}`}
        >
          <p
            className={`text-lg ${isDark ? "text-gray-400" : "text-gray-500"}`}
          >
            {tasks.length === 0
              ? "✨ No tasks yet. Add one to get started!"
              : "📭 No tasks found for this filter."}
          </p>
        </motion.div>
      ) : (
        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {filteredTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={onToggle}
                onDelete={onDelete}
                onEdit={onEdit}
                isDark={isDark}
                isEditing={editingId === task.id}
                editTitle={editTitle}
                editDescription={editDescription}
                setEditTitle={setEditTitle}
                setEditDescription={setEditDescription}
                onSaveEdit={() => onSaveEdit(task.id)}
                onCancelEdit={onCancelEdit}
              />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// FOOTER COMPONENT - Stats and Delete All Completed
// ============================================================================
function Footer({ tasks, onDeleteAllCompleted, isDark }) {
  const completedCount = tasks.filter((task) => task.completed).length;
  const totalCount = tasks.length;

  return (
    <footer className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pb-8`}>
      <div
        className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"} border rounded-lg p-6 flex flex-col sm:flex-row items-center justify-between gap-4`}
      >
        <div
          className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}
        >
          <p className="font-semibold">
            {totalCount === 0
              ? "0 tasks"
              : `${completedCount} of ${totalCount} tasks completed`}
          </p>
          {totalCount > 0 && (
            <div className="mt-2 w-full bg-gray-300 h-2 rounded-full overflow-hidden">
              <div
                className="bg-green-500 h-full transition-all duration-500"
                style={{ width: `${(completedCount / totalCount) * 100}%` }}
              />
            </div>
          )}
        </div>

        {completedCount > 0 && (
          <button
            onClick={onDeleteAllCompleted}
            className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <Trash2 size={18} /> Delete Completed
          </button>
        )}
      </div>
    </footer>
  );
}

// ============================================================================
// MAIN APP COMPONENT
// ============================================================================
export default function TodoApp() {
  const [tasks, setTasks] = useState([]);
  const [isDark, setIsDark] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  // Initialize from localStorage on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem("todoAppTasks");
    const savedDarkMode = localStorage.getItem("todoDarkMode");

    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch (error) {
        console.error("Failed to parse tasks from localStorage:", error);
      }
    }

    if (savedDarkMode) {
      setIsDark(JSON.parse(savedDarkMode));
    }
  }, []);

  // Sync tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("todoAppTasks", JSON.stringify(tasks));
  }, [tasks]);

  // Sync dark mode to localStorage
  useEffect(() => {
    localStorage.setItem("todoDarkMode", JSON.stringify(isDark));
  }, [isDark]);

  // Add new task
  const handleAddTask = (taskData) => {
    const newTask = {
      id: Date.now(),
      title: taskData.title,
      description: taskData.description,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks([newTask, ...tasks]);
  };

  // Toggle task completion status
  const handleToggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  // Delete a task
  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
    if (editingId === id) {
      setEditingId(null);
    }
  };

  // Start editing a task
  const handleEditTask = (task) => {
    setEditingId(task.id);
    setEditTitle(task.title);
    setEditDescription(task.description);
  };

  // Save edited task
  const handleSaveEdit = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, title: editTitle, description: editDescription }
          : task,
      ),
    );
    setEditingId(null);
    setEditTitle("");
    setEditDescription("");
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditingId(null);
    setEditTitle("");
    setEditDescription("");
  };

  // Delete all completed tasks
  const handleDeleteAllCompleted = () => {
    setTasks(tasks.filter((task) => !task.completed));
  };

  // Filter tasks based on active filter
  const filterTasks = (tasksToFilter) => {
    switch (activeFilter) {
      case "Active":
        return tasksToFilter.filter((task) => !task.completed);
      case "Completed":
        return tasksToFilter.filter((task) => task.completed);
      default:
        return tasksToFilter;
    }
  };

  return (
    <div
      className={`min-h-screen transition-colors ${isDark ? "bg-gray-950" : "bg-gray-50"}`}
    >
      <Header isDark={isDark} setIsDark={setIsDark} />
      <TaskForm onAddTask={handleAddTask} isDark={isDark} />
      <FilterButtons
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
        isDark={isDark}
      />
      <TaskList
        tasks={tasks}
        onToggle={handleToggleTask}
        onDelete={handleDeleteTask}
        onEdit={handleEditTask}
        isDark={isDark}
        filterTasks={filterTasks}
        editingId={editingId}
        editTitle={editTitle}
        editDescription={editDescription}
        setEditTitle={setEditTitle}
        setEditDescription={setEditDescription}
        onSaveEdit={handleSaveEdit}
        onCancelEdit={handleCancelEdit}
      />
      <Footer
        tasks={tasks}
        onDeleteAllCompleted={handleDeleteAllCompleted}
        isDark={isDark}
      />
    </div>
  );
}
