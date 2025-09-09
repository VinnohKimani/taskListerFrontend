import React from "react";
import Tasks from "../Components/tasks";
import Header from "../Components/Header";
import Footer from "../Components/Footer";

const TasksPage = () => {
  return (
    <div>
      <Header/>
      <Tasks />
      <Footer/>
    </div>
  );
};

export default TasksPage;
