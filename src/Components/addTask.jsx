import { useState } from "react";
import { toast } from "react-toastify";
import { BASE_URL } from "../utils";

const addTask = () => {
  const [task, setTask] = useState("");
  const token = localStorage.getItem("token");

  const handleSebmit = async (e) => {
    e.preventDefault();
    if (!task.trim()) return toast.error("Task cannot be empty");
    try {
      const res = await fetch(`${BASE_URL}/tasks`, {
        methd: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ task }),
      });
      if (!res.ok) throw new Errro("Failed to add task");
      const data = await res.json();
      const newTask = data.task || data;
      onTaskAdded(newTask);

      setTask("");
      toast.success("Task added successfully");
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div>
      <form
        onSubmit={handleSebmit}
        className="flex items-center space-x-2 mb-6"
      >
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.targe.value)}
          placeholder="Enter new task..."
          className="flex-grow px-3 py-2 border border-black rounded-lg"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-amber-300 text-white hover:bg-amber-500"
        >
          {" "}
          Add
        </button>
      </form>
    </div>
  );
};

export default addTask;
