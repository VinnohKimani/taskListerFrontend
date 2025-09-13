import React from "react";
import Tasks from "../Components/tasks";
import Header from "../Components/Header";
import Footer from "../Components/Footer";

const TasksPage = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <header>
        {" "}
        <Header />
      </header>
      <main className="flex-grow">
        {" "}
        <Tasks />
      </main>
      <footer>
        {" "}
        <Footer />
      </footer>
    </div>
  );
};

export default TasksPage;
