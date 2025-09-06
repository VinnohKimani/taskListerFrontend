import { toast } from "react-toastify";
import { BASE_URL } from "../utils";
import { CheckSquare, Square } from "lucide-react";

const MarkTaskComplete = (task, onUpdatedTask) => {
  const token = localStorage.getItem("token");

  const markComplete = async () => {
    try {
      const res = await fetch(`${BASE_URL}/tasks/${task.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ completed: !task.completed }),
      });
      if (!res.ok) throw new Error("Failed to mark task as completed");
      const updatedData = await res.json();
      if (!res.ok)
        throw new Error(
          updatedData.message || "Failed to mark task as completed"
        );
      onUpdatedTask(updatedData.task);
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div>
      {" "}
      <button
        onClick={markComplete}
        className="text-red-600"
        title="Toggle complete"
      >
        {task.completed ? (
          <CheckSquare size={20} className="text-green-600" />
        ) : (
          <Square size={20} />
        )}
      </button>
    </div>
  );
};

export default MarkTaskComplete;
