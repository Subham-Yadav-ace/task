const TaskItem = ({ task, onEdit, onDelete }) => {
  const statusColors = {
    pending: "bg-yellow-100 text-yellow-800 border-yellow-300",
    "in-progress": "bg-blue-100 text-blue-800 border-blue-300",
    completed: "bg-green-100 text-green-800 border-green-300",
  };

  const priorityColors = {
    low: "bg-gray-100 text-gray-800",
    medium: "bg-orange-100 text-orange-800",
    high: "bg-red-100 text-red-800",
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      onDelete(task._id);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-xl font-bold text-gray-800">{task.title}</h3>
        <div className="flex space-x-2">
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${priorityColors[task.priority]}`}
          >
            {task.priority}
          </span>
        </div>
      </div>

      {task.description && (
        <p className="text-gray-600 mb-4">{task.description}</p>
      )}

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <span
            className={`px-3 py-1 rounded-md text-sm font-medium border ${statusColors[task.status]}`}
          >
            {task.status.replace("-", " ")}
          </span>
          <span className="text-xs text-gray-500">
            Created: {formatDate(task.createdAt)}
          </span>
        </div>

        <div className="flex space-x-2">
          <button
            onClick={() => onEdit(task)}
            className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition text-sm font-medium"
          >
            Edit
          </button>
          <button
            onClick={handleDelete}
            className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition text-sm font-medium"
          >
            Delete
          </button>
        </div>
      </div>

      {task.userId && (
        <div className="mt-3 pt-3 border-t text-xs text-gray-500">
          Created by: {task.userId.email} ({task.userId.role})
        </div>
      )}
    </div>
  );
};

export default TaskItem;
