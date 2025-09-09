import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SignupPage from "./Pages/signupPage";
import LoginPage from "./Pages/loginPage";
import TasksPage from "./Pages/TasksPage";
import ProtectedRoutes from "./Components/protectedRoutes";
import AdminPage from "./Pages/AdminPage";
import LandingPage from "./Pages/LandingPage";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <LandingPage />,
  },
  {
    path: "/signup",
    element: <SignupPage />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/admin",
    element: (
      <ProtectedRoutes>
        <AdminPage />
      </ProtectedRoutes>
    ),
  },
  {
    path: "/tasks",
    element: (
      <ProtectedRoutes allowedRoles={["user", "admin"]}>
        {" "}
        <TasksPage />{" "}
      </ProtectedRoutes>
    ),
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ToastContainer position="top-right" />
    <RouterProvider router={routes} />
  </StrictMode>
);
