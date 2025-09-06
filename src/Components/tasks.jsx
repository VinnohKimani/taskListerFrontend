import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { BASE_URL } from "../utils";
import AddTask from "./addTask";
import UpdateTask from "./updateTask";

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await fetch(`${BASE_URL}/tasks`, {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Beare ${token}`,
          },
        });
        if (!res.ok) throw new Error("Failed to Get tasks");
        const data = await res.json();
        setTasks(data);
      } catch (error) {
        toast.error(error.message);
      } finally {
        setLoading(false);
      }
    };
    if (token) fetchTasks();
    else {
      toast.error("You must log in first");
      setLoading(false);
    }
  }, [token]);

  const handleAddedTask = (newTask) => {
    setTasks((prev) => [newTask, ...prev]);
  };
  const handleUpdatedTask = (updated) => {
    setTasks((prev) =>
      prev.map((task) => (task.id !== updated.id ? updated : task))
    );
  };
  const handleDeletedTaks = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
    if (loading) return <p className="text-center mt-6">Loading tasks...</p>;
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-amber-100 shadow-lg rounded-2xl">
      <h1 className="test-2xl text-black font-bold mb-4 text-center">
        {" "}
        My Tasks
      </h1>
      <AddTask onAddedTask={handleAddedTask} />
      {tasks.length === 0 ? (
        <p className="text-black text-center">No task found</p>
      ) : (
        <ul className="space-y-3">
          {tasks.map((task) => (
            <UpdateTask
              key={task.id}
              task={task}
              onUpdateTask={handleUpdatedTask}
              onDeleteTask={handleDeletedTaks}
            />
          ))}
        </ul>
      )}
    </div>
  );
};

export default Tasks;
