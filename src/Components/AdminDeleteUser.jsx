import { toast } from "react-toastify";
import { BASE_URL } from "../utils";
import { Trash2 } from "lucide-react";

const AdminDeleteUser = ({ user, onDeletedUser }) => {
  const token = localStorage.getItem("token");

  const deleteUser = async () => {
    try {
      const res = await fetch(`${BASE_URL}/users/${user.id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!res.ok) throw new Error("Failed to delete user");
      onDeletedUser(user.id);
      toast.success("User deleted successfully");
    } catch (err) {
      toast.error(err.message);
    }
  };

  const confirmDelete = () => {
    toast(
      ({ closeToast }) => (
        <div>
          <p>Are you sure you want to delete this user?</p>
          <div className="flex justify-end space-x-2 mt-2">
            <button
              onClick={() => {
                deleteUser();
                closeToast();
              }}
              className="bg-red-500 text-white px-2 py-1 rounded"
            >
              Yes
            </button>
            <button
              onClick={closeToast}
              className="bg-gray-300 px-2 py-1 rounded"
            >
              No
            </button>
          </div>
        </div>
      ),
      { autoClose: false }
    );
  };

  return (
    <div>
      <button
        onClick={confirmDelete}
        className="text-red-600 hover:text-red-800"
        title="Delete User"
      >
        <Trash2 size={20} />
      </button>
    </div>
  );
};

export default AdminDeleteUser;
