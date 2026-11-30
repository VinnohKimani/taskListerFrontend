# TaskLister Frontend



---

## Related Repositories


---

## Features

- **Authentication & User Management**:
  - User registration and login forms with schema validation powered by Zod and React Hook Form.
  - JWT token storage and authenticated API requests.
  - Role-based route protection (`ProtectedRoutes`) ensuring restricted views for authenticated users and administrators.
- **Task Management**:
  - Create new tasks with ease.
  - View user-specific task lists.
  - Update task descriptions inline or via modal.
  - Mark tasks complete or incomplete.
  - Delete individual tasks.
- **Admin Dashboard**:
  - Overview of registered users for administrators.
  - User deletion and administrative access controls.
- **UI & UX**:
  - Responsive design with Tailwind CSS.
  - Icons via Lucide React.
  - Toast notifications via React Toastify and React Hot Toast.

---

## Tech Stack

---

## Project Structure

```text
taskListerFrontend/
├── index.html            # Main HTML page
├── vite.config.js        # Vite configuration with Tailwind CSS plugin
├── package.json          # Project dependencies and npm scripts
├── public/               # Static assets & redirects
│   ├── cover.png
│   └── _redirects
└── src/
    ├── main.jsx          # Application entry point & route definitions
    ├── utils.js          # Shared utilities (e.g. backend BASE_URL)
    ├── index.css         # Global Tailwind styles
    ├── Pages/            # Page-level components
    │   ├── LandingPage.jsx  # Landing page
    │   ├── loginPage.jsx    # User login page
    │   ├── signupPage.jsx   # User registration page
    │   ├── TasksPage.jsx    # Authenticated task dashboard
    │   └── AdminPage.jsx    # Administrator dashboard
    └── Components/       # Modular UI components
        ├── Header.jsx       # Navigation header
        ├── Footer.jsx       # Page footer
        ├── protectedRoutes.jsx # Route guard based on auth status & roles
        ├── tasks.jsx        # Task item list view
        ├── addTask.jsx      # Task creation form
        ├── editTask.jsx     # Task editing component
        ├── updateTask.jsx   # Task update action
        ├── deleteTask.jsx   # Task deletion dialog/action
        ├── completeTask.jsx # Toggle completion status
        ├── AdminDashboard.jsx
        └── AdminDeleteUser.jsx
```

---

## Getting Started

### Prerequisites

- Node.js (version 18+ recommended)
- `npm` or `yarn` / `pnpm`
- A running instance of the [TaskLister Backend](https://github.com/VinnohKimani/taskListerBackend)

### Installation & Setup

1. Clone the repository and enter the directory:
   ```bash
   git clone git@github.com:VinnohKimani/taskListerFrontend.git
   cd taskListerFrontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   ```env
   VITE_BACKEND_URL=http://127.0.0.1:5000
   ```
   *(Adjust the URL to point to your backend service if hosted elsewhere or running on a different port).*

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to the local development URL shown in the terminal (typically `http://localhost:5173`).

### Building for Production

To create an optimized production build:
```bash
npm run build
```

To preview the production build locally:
```bash
npm run preview
```

---

## Connected Backend

This frontend requires the [TaskLister Backend](https://github.com/VinnohKimani/taskListerBackend) API service for user authentication and task storage. Ensure the backend server is running and configured to allow CORS requests from your frontend's origin.
