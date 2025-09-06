import MarkTaskComplete from "./completeTask";
import DeleteTask from "./deleteTask";
import EditTask from "./editTask";

const UpdateTask = ({ task, onUpdatedTask, onDeleteTask }) => {
  return (
    <div>
      <li className="flex items-center justify-between p-3 border rounded-lg shadow-sm hover:shadow-md transition">
        <div className="flex items-center space-x-3">
          <MarkTaskComplete task={task} onUpdatedTask={onUpdatedTask} />
          <span
            className={`${
              task.completed ? "line-through text-gray-400" : "text-gray-800"
            }`}
          >
            {task.task}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <EditTask task={task} onUpdatedTask={onUpdatedTask} />
          <DeleteTask task={task} onDeletedTask={onDeleteTask} />
        </div>
      </li>
    </div>
  );
};

export default UpdateTask;
