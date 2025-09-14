import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils";
import AddTask from "./addTask";
import UpdateTask from "./updateTask";

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const token = localStorage.getItem("token");
  const navigate = useNavigate;

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await fetch(`${BASE_URL}/tasks`, {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        if (res.status === 401) {
          localStorage.removeItem("token");
          toast.error("Session expired. Please log in again.");
          navigate("/login");
          return;
        }
        const data = await res.json();
        setTasks(data.sort((a, b) => b.id - a.id));
      } catch (error) {
        toast.error(error.message);
      }
    };
    if (token) fetchTasks();
    else {
      toast.error("You must log in first");
    }
  }, [token]);

  const handleAddedTask = (newTask) => {
    setTasks((prev) => [newTask, ...prev]);
  };
  const handleUpdatedTask = (updated) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === updated.id ? updated : task))
    );
  };
  const handleDeletedTaks = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-amber-200 shadow-lg rounded-2xl">
      <h1 className="text-2xl text-black font-bold mb-4 text-center">
        {" "}
        My Tasks
      </h1>
      <AddTask onTaskAdded={handleAddedTask} />
      {tasks.length === 0 ? (
        <p className="text-black text-center">No task found</p>
      ) : (
        <ul className="space-y-3">
          {tasks.map((task) => (
            <UpdateTask
              key={task.id}
              task={task}
              onUpdatedTask={handleUpdatedTask}
              onDeleteTask={handleDeletedTaks}
            />
          ))}
        </ul>
      )}
    </div>
  );
};

export default Tasks;
