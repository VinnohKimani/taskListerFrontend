import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { BASE_URL } from "../utils";
import AdminDeleteUser from "./AdminDeleteUser";
import Tasks from "./tasks";
import Footer from "./Footer";
import Header from "./Header";

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch(`${BASE_URL}/users`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (!res.ok) throw new Error("Failed to fetch users");
        const data = await res.json();
        setUsers(data);
      } catch (err) {
        toast.error(err.message);
      }
    };
    fetchUsers();
  }, [token]);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <div className="max-w-4xl mx-auto  p-6 bg-amber-100 rounded-xl shadow-lg">
          <h1 className="text-2xl font-bold text-center mb-6">
            Admin Dashboard
          </h1>

          <div className="mb-8">
            <Tasks />
          </div>

          <h2 className="text-xl font-semibold mb-4">Manage Users</h2>
          <ul className="space-y-2">
            {users.map((user) => (
              <li
                key={user.id}
                className="flex justify-between items-center bg-white p-3 rounded shadow"
              >
                <span>
                  {user.first_name} {user.last_name} ({user.email})
                </span>
                {/* <button
                  onClick={() => deleteUser(user.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-700"
                >
                  Delete
                </button> */}
                <AdminDeleteUser
                  user={user}
                  onDeletedUser={(id) =>
                    setUsers((prev) => prev.filter((u) => u.id !== id))
                  }
                />
              </li>
            ))}
          </ul>
        </div>
      </main>
      <footer>
        <Footer />
      </footer>
    </div>
  );
};

export default AdminDashboard;
